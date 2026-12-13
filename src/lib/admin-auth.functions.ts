import { createMiddleware, createServerFn } from "@tanstack/react-start";
import { getRequestHeader, useSession } from "@tanstack/react-start/server";
import { attachAdminAuth } from "./admin-auth-attacher";

/**
 * The cookie records a successful Turnstile login, not an administrator role.
 * Every authorization uses the current Supabase token and Express role check.
 */

type AdminSession = { userId?: string; at?: number };

const SESSION_NAME = "crosx-admin";
const MAX_AGE = 60 * 60 * 8; // 8 hours

function sessionConfig() {
  const password = process.env["ADMIN_SESSION_SECRET"];
  if (!password) throw new Error("Admin console is not configured.");
  return {
    password,
    name: SESSION_NAME,
    maxAge: MAX_AGE,
    cookie: { httpOnly: true, secure: true, sameSite: "lax" as const, path: "/" },
  };
}

/** Verifies the Cloudflare Turnstile token using the shared project widget. */
async function verifyTurnstile(token: string) {
  const { verifyTurnstile: verify } = await import("./admin-auth.server");
  return verify(token, process.env["TURNSTILE_SECRET_KEY"]);
}

async function verifiedSession() {
  const session = await useSession<AdminSession>(sessionConfig());
  const bearer = getRequestHeader("authorization") ?? "";
  if (!session.data.userId || !bearer.startsWith("Bearer ")) throw new Error("Unauthorized");
  const { verifyAdminIdentity, adminApiBase, requireMatchingAdminSession } = await import("./admin-auth.server");
  const identity = await verifyAdminIdentity(bearer.slice(7), adminApiBase());
  return requireMatchingAdminSession(session.data.userId, identity);
}

export type AdminSessionState = { admin: boolean; email: string | null };

export const getAdminSession = createServerFn({ method: "GET" }).middleware([attachAdminAuth]).handler(
  async (): Promise<AdminSessionState> => {
    try {
      const identity = await verifiedSession();
      return { admin: true, email: identity.email };
    } catch (error) {
      if (error instanceof Error && error.message === "Unauthorized") return { admin: false, email: null };
      throw error;
    }
  },
);

export type AdminSignInResult = { ok: true; email: string; session: { access_token: string; refresh_token: string } } | { ok: false; error: string };

export const adminSignIn = createServerFn({ method: "POST" })
  .inputValidator((data: { email: string; password: string; token: string }) => ({
    email: String(data?.email ?? "")
      .trim()
      .toLowerCase()
      .slice(0, 200),
    password: String(data?.password ?? "").slice(0, 200),
    token: String(data?.token ?? "").slice(0, 4000),
  }))
  .handler(async ({ data }): Promise<AdminSignInResult> => {
    const human = await verifyTurnstile(data.token);
    if (!human) {
      return { ok: false, error: "Security check failed. Please verify again." };
    }

    if (!data.email || !data.password) {
      return { ok: false, error: "Enter your admin email and password." };
    }

    try {
      const session = await useSession<AdminSession>(sessionConfig());
      const { signInAdminAccount } = await import("./admin-auth.server");
      const login = await signInAdminAccount(data.email, data.password);
      await session.update({ userId: login.identity.id, at: Date.now() });
      return { ok: true, email: login.identity.email, session: {
        access_token: login.session.access_token, refresh_token: login.session.refresh_token,
      } };
    } catch (error) {
      const message = error instanceof Error ? error.message : "Administrator sign-in failed.";
      return { ok: false, error: message === "Unauthorized" ? "This account does not have administrator access." : message };
    }
  });

export const adminSignOut = createServerFn({ method: "POST" }).handler(async () => {
  const session = await useSession<AdminSession>(sessionConfig());
  await session.clear();
  return { ok: true as const };
});

/** A legacy admin cookie or publisher token can never grant administrator access. */
export const requireAdmin = createMiddleware({ type: "function" }).middleware([attachAdminAuth]).server(async ({ next }) => {
  const identity = await verifiedSession();
  return next({ context: { adminEmail: identity.email, adminUserId: identity.id } });
});
