import { afterEach, describe, expect, test, spyOn } from "bun:test";
import { verifyTurnstile, verifyAdminIdentity, signInAdminAccount, requireMatchingAdminSession } from "../src/lib/admin-auth.server";

const originalFetch = globalThis.fetch;
const warnings = spyOn(console, "warn").mockImplementation(() => {});
afterEach(() => { globalThis.fetch = originalFetch; warnings.mockClear(); });
const challenge = "synthetic-challenge-for-regression-test";
const token = "eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJhZG1pbi1pZCIsImV4cCI6NDEwMjQ0NDgwMH0.synthetic";
const base = "https://crosx-api.crosx.in/api/v1";
const identity = { id: "admin-id", email: "admin@example.test", role: "admin", accountStatus: "active" };
const json = (data, status = 200) => new Response(JSON.stringify(data), { status });

describe("admin Turnstile fails closed", () => {
  test("missing TURNSTILE_SECRET_KEY denies login without contacting the provider", async () => {
    let calls = 0;
    const fetcher = async () => { calls++; return json({ success: true }); };
    expect(await verifyTurnstile(challenge, undefined, fetcher)).toBe(false);
    expect(calls).toBe(0);
  });
  test("absent challenge denies login", async () => {
    expect(await verifyTurnstile("", "synthetic-test-secret", async () => json({ success: true }))).toBe(false);
  });
  test("a short challenge is rejected without a provider request", async () => {
    let calls = 0;
    expect(await verifyTurnstile("short", "synthetic-test-secret", async () => { calls++; return json({ success: true }); })).toBe(false);
    expect(calls).toBe(0);
  });
  test("provider rejection logs only known siteverify error codes", async () => {
    const result = await verifyTurnstile(challenge, "synthetic-test-secret", async () => json({
      success: false, "error-codes": ["timeout-or-duplicate", "invalid-input-secret", "untrusted-provider-content"],
      response: challenge, secret: "synthetic-test-secret",
    }));
    expect(result).toBe(false);
    expect(warnings.mock.calls).toEqual([["[Admin Turnstile] Verification failed", {
      reason: "provider-rejected", errorCodes: ["timeout-or-duplicate", "invalid-input-secret", "unknown-error-code"],
    }]]);
  });
  test("missing configuration is distinguishable from an unfinished challenge", async () => {
    await verifyTurnstile(challenge, undefined);
    await verifyTurnstile("", "synthetic-test-secret");
    expect(warnings.mock.calls.map((call) => call[1].reason)).toEqual(["secret-not-configured", "challenge-not-ready"]);
  });
  test("provider exceptions are never included in diagnostic logs", async () => {
    expect(await verifyTurnstile(challenge, "synthetic-test-secret", async () => { throw new Error("untrusted-provider-content"); })).toBe(false);
    expect(warnings.mock.calls).toEqual([["[Admin Turnstile] Verification failed", {
      reason: "provider-unavailable-or-invalid-response", errorCodes: [],
    }]]);
  });
  test("only a successful Cloudflare response passes verification", async () => {
    expect(await verifyTurnstile(challenge, "synthetic-test-secret", async () => json({ success: true }))).toBe(true);
    expect(await verifyTurnstile(challenge, "synthetic-test-secret", async () => json({ success: false }))).toBe(false);
    expect(await verifyTurnstile(challenge, "synthetic-test-secret", async () => json({ success: "true" }))).toBe(false);
  });
  test("provider HTTP errors, invalid JSON and network errors deny login", async () => {
    expect(await verifyTurnstile(challenge, "synthetic-test-secret", async () => json({ success: true }, 500))).toBe(false);
    expect(await verifyTurnstile(challenge, "synthetic-test-secret", async () => new Response("invalid"))).toBe(false);
    expect(await verifyTurnstile(challenge, "synthetic-test-secret", async () => { throw new Error("offline"); })).toBe(false);
  });
});

describe("admin authorization uses existing Supabase tokens and backend roles", () => {
  test("legacy cookies and a different user's token cannot reuse the Turnstile session", () => {
    expect(() => requireMatchingAdminSession(undefined, identity)).toThrow("Unauthorized");
    expect(() => requireMatchingAdminSession("different-admin", identity)).toThrow("Unauthorized");
    expect(requireMatchingAdminSession(identity.id, identity)).toBe(identity);
  });
  test("forwards the exact login bearer to the existing backend role verifier", async () => {
    let url;
    let authorization;
    const result = await verifyAdminIdentity(token, base, async (input, init) => {
      url = String(input);
      authorization = new Headers(init.headers).get("Authorization");
      return json({ valid: true, user: identity });
    });
    expect(url).toBe("https://crosx-api.crosx.in/api/v1/auth/verify");
    expect(authorization).toBe(`Bearer ${token}`);
    expect(result).toEqual({ id: identity.id, email: identity.email, role: "admin" });
  });
  test("publisher role cannot become admin even with a valid login token", async () => {
    await expect(verifyAdminIdentity(token, base, async () => json({ valid: true, user: { ...identity, role: "publisher" } }))).rejects.toThrow("Unauthorized");
  });
  test("expired or rejected tokens never grant admin access", async () => {
    for (const status of [401, 403]) {
      await expect(verifyAdminIdentity(token, base, async () => json({ valid: true, user: identity }, status))).rejects.toThrow("Unauthorized");
    }
  });
  test("suspended and terminated accounts cannot access admin functions", async () => {
    for (const accountStatus of ["suspended", "terminated"]) {
      await expect(verifyAdminIdentity(token, base, async () => json({ valid: true, user: { ...identity, accountStatus } }))).rejects.toThrow("Unauthorized");
    }
  });
  test("missing bearer and missing validated identity fail closed", async () => {
    await expect(verifyAdminIdentity("", base, async () => json({ valid: true, user: identity }))).rejects.toThrow("Unauthorized");
    await expect(verifyAdminIdentity(token, base, async () => json({ valid: false, user: identity }))).rejects.toThrow("Unauthorized");
    await expect(verifyAdminIdentity(token, base, async () => json({ valid: true }))).rejects.toThrow("Unauthorized");
  });
  test("backend outage does not fall back to the old admin cookie", async () => {
    await expect(verifyAdminIdentity(token, base, async () => { throw new Error("offline"); })).rejects.toThrow("Cannot reach the CrosX API");
  });
  test("password is exchanged once with Supabase X and the same session reaches the backend", async () => {
    const requests = [];
    globalThis.fetch = async (input, init) => {
      const url = String(input);
      requests.push(url);
      if (url.includes("/auth/v1/token")) {
        expect(JSON.parse(init.body)).toMatchObject({ email: "admin@example.test", password: "synthetic-password" });
        return json({ access_token: token, refresh_token: "synthetic-refresh", token_type: "bearer", expires_in: 3600, user: { id: identity.id, email: identity.email, aud: "authenticated" } });
      }
      if (url.endsWith("/auth/verify")) {
        expect(new Headers(init.headers).get("Authorization")).toBe(`Bearer ${token}`);
        return json({ valid: true, user: identity });
      }
      throw new Error("Unexpected request");
    };
    const result = await signInAdminAccount("admin@example.test", "synthetic-password");
    expect(result.identity.id).toBe(identity.id);
    expect(result.session.access_token).toBe(token);
    expect(requests.filter((url) => url.includes("/auth/v1/token"))).toHaveLength(1);
    expect(requests[0]).toStartWith("https://xtprixndtsnctglngxwl.supabase.co/auth/v1/token");
  });
});