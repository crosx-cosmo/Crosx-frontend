import { createClient } from "@supabase/supabase-js";
import { CROSX_SUPABASE_PUBLISHABLE_KEY, CROSX_SUPABASE_URL } from "./crosx-config";

export async function verifyTurnstile(token: string, secret: string | undefined, fetcher: typeof fetch = fetch) {
  if (!secret?.trim() || !token || token.length < 20) return false;
  try {
    const response = await fetcher("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body: new URLSearchParams({ secret, response: token }),
      redirect: "manual",
      signal: AbortSignal.timeout(10000),
    });
    if (!response.ok) return false;
    const data = (await response.json()) as { success?: boolean };
    return data.success === true;
  } catch {
    return false;
  }
}

export type AdminIdentity = { id: string; email: string; role: "admin" };

export function requireMatchingAdminSession(userId: string | undefined, identity: AdminIdentity) {
  if (!userId || userId !== identity.id) throw new Error("Unauthorized");
  return identity;
}

/** Express verifies Supabase X's token and reads crosx_user_roles and account status. */
export async function verifyAdminIdentity(token: string, baseUrl: string, fetcher: typeof fetch = fetch): Promise<AdminIdentity> {
  if (!token || token.split(".").length !== 3) throw new Error("Unauthorized");
  let response: Response;
  try {
    response = await fetcher(`${baseUrl.replace(/\/+$/, "")}/auth/verify`, {
      headers: { Accept: "application/json", Authorization: `Bearer ${token}` },
      cache: "no-store",
      redirect: "manual",
      signal: AbortSignal.timeout(15000),
    });
  } catch {
    throw new Error("Cannot reach the CrosX API to verify administrator access.");
  }
  if (response.status === 401 || response.status === 403) throw new Error("Unauthorized");
  if (!response.ok) throw new Error("The CrosX API could not verify administrator access.");
  const payload = (await response.json()) as {
    valid?: boolean;
    user?: { id?: string; email?: string; role?: string; accountStatus?: string };
  };
  const user = payload.user;
  if (payload.valid !== true || user?.role !== "admin" || !user.id ||
      ["suspended", "terminated"].includes(user.accountStatus ?? "")) throw new Error("Unauthorized");
  return { id: user.id, email: user.email ?? "", role: "admin" };
}

export function adminApiBase() {
  return process.env["CROSX_API_URL"] || import.meta.env.VITE_CROSX_API_URL || "https://crosx-api.crosx.in/api/v1";
}

/** Single password exchange; do not consume the same Turnstile token twice. */
export async function signInAdminAccount(email: string, password: string) {
  const key = CROSX_SUPABASE_PUBLISHABLE_KEY;
  const client = createClient(CROSX_SUPABASE_URL, key, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
    global: { fetch: (input, init) => {
      const headers = new Headers(init?.headers);
      if (headers.get("Authorization") === `Bearer ${key}`) headers.delete("Authorization");
      headers.set("apikey", key);
      return fetch(input, { ...init, headers, signal: AbortSignal.timeout(15000) });
    } },
  });
  const { data, error } = await client.auth.signInWithPassword({ email, password });
  if (error || !data.session) throw new Error("Invalid administrator credentials.");
  try {
    const identity = await verifyAdminIdentity(data.session.access_token, adminApiBase());
    if (identity.id !== data.session.user.id) throw new Error("Unauthorized");
    return { identity, session: data.session };
  } catch (error) {
    await client.auth.signOut().catch(() => undefined);
    throw error;
  }
}