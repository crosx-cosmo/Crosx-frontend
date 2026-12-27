import { crosxSupabase } from "./crosx-supabase";
import { crosxAdminSupabase } from "./supabase-admin";

/** Existing Express API from the CrosX Affiliate Network backend. */
export const API_BASE_URL = (
  (import.meta.env.VITE_CROSX_API_URL as string | undefined)?.trim() ||
  "https://crosx-api.crosx.in/api/v1"
).replace(/\/+$/, "");

export type ApiScope = "public" | "publisher" | "admin";
export type ApiQuery = Record<string, string | number | boolean | null | undefined>;

export class ApiError extends Error {
  constructor(
    message: string,
    readonly status: number,
    readonly details?: unknown,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

export function resolveApiUrl(path: string, query?: ApiQuery, baseUrl = API_BASE_URL) {
  // Encoded IPv6 colons are valid path parameters; other escapes stay rejected.
  const validationPath = path.replace(/%3a/gi, ":");
  if (!/^\/[a-z0-9][a-z0-9/_:.-]*$/i.test(validationPath)) throw new Error("Invalid CrosX API path.");
  const url = new URL(`${baseUrl.replace(/\/+$/, "")}${path}`);
  for (const [key, value] of Object.entries(query ?? {})) {
    if (value !== undefined && value !== null && value !== "") url.searchParams.set(key, String(value));
  }
  return url;
}

async function accessToken(scope: ApiScope, supplied?: string) {
  if (supplied) return supplied;
  if (scope === "public") return null;
  const client = scope === "admin" ? crosxAdminSupabase : crosxSupabase;
  const { data, error } = await client.auth.getSession();
  if (error) throw new ApiError("Could not read your login session.", 401);
  const token = data.session?.access_token;
  if (!token) {
    throw new ApiError(
      "Your session has expired. Please sign in again.",
      401,
    );
  }
  return token;
}

export async function apiRequest<T>(
  path: string,
  options: {
    scope?: ApiScope;
    method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
    query?: ApiQuery;
    body?: unknown;
    token?: string;
    signal?: AbortSignal;
    baseUrl?: string;
  } = {},
): Promise<T> {
  const scope = options.scope ?? "publisher";
  const token = await accessToken(scope, options.token);
  const headers = new Headers({ Accept: "application/json" });
  if (token) headers.set("Authorization", `Bearer ${token}`);
  let body: BodyInit | undefined;
  if (options.body instanceof FormData) body = options.body;
  else if (options.body !== undefined) {
    headers.set("Content-Type", "application/json");
    body = JSON.stringify(options.body);
  }

  let response: Response;
  try {
    response = await fetch(resolveApiUrl(path, options.query, options.baseUrl), {
      method: options.method ?? "GET",
      headers,
      body,
      signal: options.signal,
      redirect: "manual",
    });
  } catch (error) {
    if (error instanceof DOMException && error.name === "AbortError") throw error;
    throw new ApiError("We couldn’t complete your request. Check your connection and try again.", 0);
  }

  if (response.status === 204) return undefined as T;
  const text = await response.text();
  let payload: unknown = null;
  if (text) {
    try {
      payload = JSON.parse(text);
    } catch {
      payload = text;
    }
  }
  if (!response.ok || response.status >= 300) {
    const record = payload && typeof payload === "object" ? (payload as Record<string, unknown>) : null;
    const message = typeof record?.error === "string" ? record.error : "";
    const safeMessage = response.status >= 500 || /supabase|backend|cors|vite_|crosx api|sql|stack trace/i.test(message)
      ? "This service is temporarily unavailable. Please try again shortly."
      : message || "We couldn’t complete your request. Please try again.";
    throw new ApiError(
      safeMessage,
      response.status,
      record?.details,
    );
  }
  return payload as T;
}
