import { apiRequest } from "./api-client";

/** The existing self-account routes explicitly allow both publisher and admin roles. */
export const saveAdminProfile = (profile: { full_name: string; mobile: string; company_name: string }) =>
  apiRequest("/publishers/me", { scope: "admin", method: "PATCH", body: profile });

export const saveAdminPreferences = (settings: Record<string, unknown>) =>
  apiRequest("/publishers/me/settings", { scope: "admin", method: "PUT", body: { settings } });