import { apiRequest } from "./api-client";

/** Admin write actions mapped 1:1 to existing Express routes under /api/v1/admin. */
const admin = <T = unknown>(path: string, method: "POST" | "PATCH", body?: unknown) =>
  apiRequest<T>(path, { scope: "admin", method, ...(body === undefined ? {} : { body }) });

export const decideApproval = (id: string, status: "approved" | "rejected") =>
  admin(`/admin/approvals/${encodeURIComponent(id)}`, "PATCH", { status });

export const createCampaign = (body: unknown) => admin<{ id?: string }>("/admin/campaigns", "POST", body);

export const createWebhook = (body: { name: string; url: string; events: string[]; is_active: boolean }) =>
  admin("/admin/webhooks", "POST", body);
