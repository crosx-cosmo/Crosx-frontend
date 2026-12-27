import { apiRequest } from "./api-client";
import { isCampaignLogoUrl, validateCampaignLogo } from "./campaign-contract";

/** Admin write actions mapped 1:1 to existing Express routes under /api/v1/admin. */
const admin = <T = unknown>(path: string, method: "POST" | "PATCH" | "DELETE", body?: unknown) =>
  apiRequest<T>(path, { scope: "admin", method, ...(body === undefined ? {} : { body }) });

export const decideApproval = (id: string, status: "approved" | "rejected") =>
  admin(`/admin/approvals/${encodeURIComponent(id)}`, "PATCH", { status });

export const createCampaign = (body: unknown) => admin<{ id: string; offer_number?: number }>("/admin/campaigns", "POST", body);

export const createWebhook = (body: { name: string; url: string; events: string[]; is_active: boolean }) =>
  admin("/admin/webhooks", "POST", body);

export const updateCampaign = (id: string, body: unknown) =>
  admin(`/admin/campaigns/${encodeURIComponent(id)}`, "PATCH", body);
export const deleteCampaign = (id: string) =>
  admin(`/admin/campaigns/${encodeURIComponent(id)}`, "DELETE");

export const setCampaignPaused = (id: string, paused: boolean) =>
  admin(`/admin/campaigns/${encodeURIComponent(id)}/${paused ? "pause" : "resume"}`, "POST");
/** Uploads through the campaign endpoint and accepts the result only when it is stored in Supabase X. */
export async function uploadCampaignLogo(id: string, file: File) {
  validateCampaignLogo(file);
  const body = new FormData();
  body.set("logo", file);
  const result = await admin<{ logo_url: string; campaign: { id: string } }>(`/admin/campaigns/${encodeURIComponent(id)}/logo`, "POST", body);
  if (!isCampaignLogoUrl(result?.logo_url)) throw new Error("The logo was not saved to the approved image storage. Please try again later.");
  return result;
}
