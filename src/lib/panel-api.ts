import { apiRequest, type ApiScope } from "./api-client";
import type { InboundTestResult, PublisherTestResult } from "./postback-test";

export type ApiKeyInfo = { id: string; prefix: string; created_at: string };
export type ApiKeyResult = { api_key: ApiKeyInfo | null };
export type RotatedApiKey = ApiKeyInfo & { api_key: string };
export type PayoutPolicy = {
  minimum_withdrawal: number;
  maximum_withdrawal: number | null;
  withdrawals_enabled: boolean;
  invoice_required: boolean;
  allowed_payment_methods: string[];
};
export type EmailTemplate = {
  key: string;
  name: string;
  audience: "publisher" | "advertiser" | "admin" | "all";
  subject: string;
  html: string;
  text_body: string;
  is_active: boolean;
  updated_at: string;
};
export type EmailLog = {
  id: string;
  template_key: string;
  recipient: string;
  subject: string;
  status: "queued" | "accepted" | "failed";
  message_id: string | null;
  error: string | null;
  created_at: string;
};
export type WebhookEventControl = { key: string; enabled: boolean; updated_at: string };
export type WebhookControls = { enabled: boolean; updated_at: string; events: WebhookEventControl[] };
export type WebhookDelivery = {
  id: string;
  endpoint_id: string;
  event: string;
  status: "pending" | "processing" | "completed" | "failed";
  attempts: number;
  response_status: number | null;
  duration_ms: number | null;
  error: string | null;
  created_at: string;
};

const keyPath = (scope: "admin" | "publisher") => scope === "admin" ? "/admin/api-keys" : "/publishers/me/api-key";
export const getApiKey = (scope: "admin" | "publisher") => apiRequest<ApiKeyResult>(keyPath(scope), { scope });
export const rotateApiKey = (scope: "admin" | "publisher") => apiRequest<RotatedApiKey>(`${keyPath(scope)}/rotate`, { scope, method: "POST" });
export const revokeApiKey = (scope: "admin" | "publisher") => apiRequest<void>(keyPath(scope), { scope, method: "DELETE" });

export const getPayoutPolicy = (scope: "admin" | "publisher") =>
  apiRequest<PayoutPolicy>(scope === "admin" ? "/admin/payout-policy" : "/publishers/me/payout-policy", { scope });
export const updatePayoutPolicy = (body: Partial<PayoutPolicy>) =>
  apiRequest<PayoutPolicy>("/admin/payout-policy", { scope: "admin", method: "PATCH", body });

export const listEmailTemplates = () => apiRequest<EmailTemplate[]>("/admin/email/templates", { scope: "admin" });
export const getEmailTemplate = (key: string) => apiRequest<EmailTemplate>(`/admin/email/templates/${encodeURIComponent(key)}`, { scope: "admin" });
export const saveEmailTemplate = (key: string, body: Omit<EmailTemplate, "key" | "updated_at">) =>
  apiRequest<EmailTemplate>(`/admin/email/templates/${encodeURIComponent(key)}`, { scope: "admin", method: "PUT", body });
export const sendTestEmail = (body: { template_key: string; to: string; variables: Record<string, string> }) =>
  apiRequest<{ id: string; status: "accepted"; message_id?: string }>("/admin/email/test", { scope: "admin", method: "POST", body });
export const listEmailLogs = () => apiRequest<EmailLog[]>("/admin/email/logs", { scope: "admin", query: { page: 1, limit: 200 } });

export const getWebhookControls = () => apiRequest<WebhookControls>("/admin/webhooks/settings", { scope: "admin" });
export const setWebhooksEnabled = (enabled: boolean) =>
  apiRequest<WebhookControls>("/admin/webhooks/settings", { scope: "admin", method: "PATCH", body: { enabled } });
export const setWebhookEventEnabled = (key: string, enabled: boolean) =>
  apiRequest<WebhookEventControl>(`/admin/webhooks/events/${encodeURIComponent(key)}`, { scope: "admin", method: "PATCH", body: { enabled } });
export const listWebhookDeliveries = () => apiRequest<WebhookDelivery[]>("/admin/webhooks/deliveries", { scope: "admin", query: { page: 1, limit: 200 } });

export type PanelScope = Extract<ApiScope, "admin" | "publisher">;

export const runPublisherPostbackTest = (body: Record<string, string | number>) =>
  apiRequest<PublisherTestResult>("/admin/postback-tests/publisher", { scope: "admin", method: "POST", body });
export const runInboundPostbackTest = (body: Record<string, string | number>) =>
  apiRequest<InboundTestResult>("/admin/postback-tests/inbound", { scope: "admin", method: "POST", body });

export type PostbackIpWhitelistItem = {
  ip: string;
  label: string | null;
  source: "panel" | "env";
  removable: boolean;
  added_at: string | null;
  added_by: string | null;
};
export type PostbackIpWhitelist = {
  items: PostbackIpWhitelistItem[];
  total: number;
  panel_count: number;
  env_count: number;
  max_panel_ips: number;
  secret_configured: boolean;
};
export type PostbackIpCreated = PostbackIpWhitelist & { created: boolean };
export type PostbackIpRemoved = PostbackIpWhitelist & { removed: boolean };

export const getPostbackIpWhitelist = () =>
  apiRequest<PostbackIpWhitelist>("/admin/postback-ip-whitelist", { scope: "admin" });

export async function addPostbackIp(ip: string, label: string): Promise<PostbackIpCreated> {
  const cleanIp = ip.trim();
  const cleanLabel = label.trim();
  if (!cleanIp) throw new Error("Enter an advertiser server IP address.");
  if (cleanLabel.length > 80) throw new Error("Label must be 80 characters or fewer.");
  return apiRequest<PostbackIpCreated>("/admin/postback-ip-whitelist", {
    scope: "admin",
    method: "POST",
    body: { ip: cleanIp, ...(cleanLabel ? { label: cleanLabel } : {}) },
  });
}

export const removePostbackIp = (ip: string) =>
  apiRequest<PostbackIpRemoved>(`/admin/postback-ip-whitelist/${encodeURIComponent(ip)}`, {
    scope: "admin",
    method: "DELETE",
  });
