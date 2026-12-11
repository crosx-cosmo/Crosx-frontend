import { getRequestHeader } from "@tanstack/react-start/server";

/** Only used inside meeting server handlers. Express owns persistence and authorization. */
export async function meetingApi<T>(path: string, options: {
  method?: "GET" | "POST" | "PATCH"; body?: unknown; email?: string;
  query?: Record<string, string | number>; withAuth?: boolean;
} = {}): Promise<T> {
  const base = (process.env["CROSX_API_URL"] || import.meta.env.VITE_CROSX_API_URL || "https://crosx-api.crosx.in/api/v1").replace(/\/+$/, "");
  const url = new URL(`${base}${path}`);
  if (options.email) url.searchParams.set("email", options.email);
  for (const [key, value] of Object.entries(options.query ?? {})) url.searchParams.set(key, String(value));
  const headers = new Headers({ Accept: "application/json" });
  const bearer = options.withAuth ? getRequestHeader("authorization") : undefined;
  if (bearer?.startsWith("Bearer ")) headers.set("Authorization", bearer);
  if (options.body !== undefined) headers.set("Content-Type", "application/json");
  const response = await fetch(url, {
    method: options.method ?? "GET", headers, redirect: "manual",
    ...(options.body !== undefined ? { body: JSON.stringify(options.body) } : {}),
    signal: AbortSignal.timeout(15000),
  });
  if (!response.ok) {
    if (response.status === 409) throw new Error("Meeting slot is already booked. Choose another available time.");
    throw new Error(`Meeting API request failed (${response.status}).`);
  }
  return response.json() as Promise<T>;
}