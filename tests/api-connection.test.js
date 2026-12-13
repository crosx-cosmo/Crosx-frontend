import { afterEach, describe, expect, mock, test } from "bun:test";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

/** Every source file under a directory, used to catch stale API host references. */
function scanSourceFiles(dir) {
  const files = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) files.push(...scanSourceFiles(full));
    else if (/\.(ts|tsx|js|jsx|css)$/.test(entry)) files.push(full);
  }
  return files;
}

let publisherToken = null;
mock.module("../src/lib/crosx-supabase", () => ({ crosxSupabase: { auth: { getSession: async () => ({ data: { session: publisherToken ? { access_token: publisherToken } : null }, error: null }) } } }));
mock.module("../src/lib/supabase-admin", () => ({ crosxAdminSupabase: { auth: { getSession: async () => ({ data: { session: { access_token: "admin-tok" } }, error: null }) } } }));

const { apiRequest, resolveApiUrl, ApiError, API_BASE_URL } = await import("../src/lib/api-client");
const { toCsv } = await import("../src/lib/csv-export");
const { EMPTY_DRAFT, draftToCampaignPayload } = await import("../src/lib/admin-campaign-draft");
const { saveAdminProfile, saveAdminPreferences } = await import("../src/lib/admin-account-api");
const { availabilityQuery, bookingPayload, meetingFromApi } = await import("../src/lib/meeting-api-contract");
const { getApiKey, rotateApiKey, revokeApiKey, getPayoutPolicy, updatePayoutPolicy, listEmailTemplates, saveEmailTemplate, sendTestEmail, listEmailLogs, getWebhookControls, setWebhooksEnabled, setWebhookEventEnabled, listWebhookDeliveries } = await import("../src/lib/panel-api");
const { validateAmount } = await import("../src/lib/withdrawals");

const realFetch = globalThis.fetch;
afterEach(() => { globalThis.fetch = realFetch; publisherToken = null; });

describe("CrosX API client", () => {
  test("builds URLs under the configured base and drops empty query values", () => {
    const url = resolveApiUrl("/reports/clicks", { page: 1, q: "", x: undefined }, "https://api.example.com/api/v1/");
    expect(url.toString()).toBe("https://api.example.com/api/v1/reports/clicks?page=1");
  });
  test("rejects paths that could escape the API base", () => {
    expect(() => resolveApiUrl("//evil.com/x")).toThrow();
    expect(() => resolveApiUrl("https://evil.com")).toThrow();
  });
  test("defaults to the crosx-api.crosx.in backend, never the CrosX RCA host", () => {
    expect(API_BASE_URL).toBe("https://crosx-api.crosx.in/api/v1");
  });
  test("no source file references the api.crosx.in host owned by another project", () => {
    const stale = /(?<![-\w.])api\.crosx\.in/;
    const offenders = [];
    for (const file of scanSourceFiles("src")) {
      if (stale.test(readFileSync(file, "utf8"))) offenders.push(file);
    }
    expect(offenders).toEqual([]);
  });
  test("sends the admin login token as a bearer header", async () => {
    let auth = null;
    globalThis.fetch = async (_url, init) => { auth = new Headers(init.headers).get("Authorization"); return new Response('{"ok":true}', { status: 200 }); };
    expect(await apiRequest("/admin/dashboard", { scope: "admin" })).toEqual({ ok: true });
    expect(auth).toBe("Bearer admin-tok");
  });
  test("publisher calls without a session fail with 401 before any request", async () => {
    let called = false;
    globalThis.fetch = async () => { called = true; return new Response("{}"); };
    await expect(apiRequest("/publishers/me")).rejects.toMatchObject({ status: 401 });
    expect(called).toBe(false);
  });
  test("surfaces the backend error message and status", async () => {
    globalThis.fetch = async () => new Response('{"error":"Forbidden"}', { status: 403 });
    const error = await apiRequest("/admin/dashboard", { scope: "admin" }).catch((e) => e);
    expect(error).toBeInstanceOf(ApiError);
    expect(error).toMatchObject({ message: "Forbidden", status: 403 });
  });
  test("network failure becomes a connection error with status 0", async () => {
    globalThis.fetch = async () => { throw new TypeError("fetch failed"); };
    await expect(apiRequest("/campaigns", { scope: "public" })).rejects.toMatchObject({ status: 0 });
  });
  test("server failures never expose provider or deployment instructions", async () => {
    globalThis.fetch = async () => new Response('{"error":"Supabase backend CORS failure: set VITE_CROSX_API_URL"}', { status: 500 });
    await expect(apiRequest("/campaigns", { scope: "public" })).rejects.toMatchObject({ message: "This service is temporarily unavailable. Please try again shortly.", status: 500 });
  });
  test("technical failures are sanitized even on client-error responses", async () => {
    globalThis.fetch = async () => new Response('{"error":"Supabase SQL error"}', { status: 400 });
    await expect(apiRequest("/campaigns", { scope: "public" })).rejects.toMatchObject({ message: "This service is temporarily unavailable. Please try again shortly.", status: 400 });
  });
});

describe("CSV export", () => {
  test("quotes commas/quotes and neutralises spreadsheet formulas", () => {
    expect(toCsv([{ a: 'x,"y"', b: "=SUM(A1)" }])).toBe('a,b\r\n"x,""y""",\'=SUM(A1)');
  });
});

describe("existing admin self-account endpoints", () => {
  test("profile saves use PATCH with the admin bearer token and only supported fields", async () => {
    let request;
    globalThis.fetch = async (url, init) => { request = { path: new URL(url).pathname, method: init.method, auth: new Headers(init.headers).get("Authorization"), body: JSON.parse(init.body) }; return new Response("{}"); };
    await saveAdminProfile({ full_name: "Account owner", mobile: "1234567890", company_name: "Test company" });
    expect(request).toEqual({ path: "/api/v1/publishers/me", method: "PATCH", auth: "Bearer admin-tok", body: { full_name: "Account owner", mobile: "1234567890", company_name: "Test company" } });
  });
  test("console preferences persist as account settings, not global platform rules", async () => {
    let request;
    globalThis.fetch = async (url, init) => { request = { path: new URL(url).pathname, method: init.method, body: JSON.parse(init.body) }; return new Response("{}"); };
    await saveAdminPreferences({ reportRange: "This month", pageSize: 20 });
    expect(request).toEqual({ path: "/api/v1/publishers/me/settings", method: "PUT", body: { settings: { reportRange: "This month", pageSize: 20 } } });
  });
  test("a rejected profile save is not reported as success", async () => {
    globalThis.fetch = async () => new Response('{"error":"Forbidden"}', { status: 403 });
    await expect(saveAdminProfile({ full_name: "Account owner", mobile: "", company_name: "" })).rejects.toMatchObject({ status: 403 });
  });
});

describe("new panel route contracts", () => {
  test("admin and publisher API keys use their scoped issue, rotate and revoke routes", async () => {
    publisherToken = "publisher-tok";
    const requests = [];
    globalThis.fetch = async (url, init) => { requests.push({ path: new URL(url).pathname, method: init.method, auth: new Headers(init.headers).get("Authorization") }); return new Response('{"api_key":null}', { status: 200 }); };
    await getApiKey("publisher");
    await rotateApiKey("publisher");
    await getApiKey("admin");
    expect(requests.map(({ path, method }) => ({ path, method }))).toEqual([
      { path: "/api/v1/publishers/me/api-key", method: "GET" },
      { path: "/api/v1/publishers/me/api-key/rotate", method: "POST" },
      { path: "/api/v1/admin/api-keys", method: "GET" },
    ]);
    expect(requests[0].auth).toBe("Bearer publisher-tok");
    expect(requests[2].auth).toBe("Bearer admin-tok");
    globalThis.fetch = async (_url, _init) => new Response(null, { status: 204 });
    await revokeApiKey("publisher");
  });
  test("payout policy reads use the caller scope and updates send backend field names", async () => {
    publisherToken = "publisher-tok";
    const requests = [];
    globalThis.fetch = async (url, init) => { requests.push({ path: new URL(url).pathname, method: init.method, body: init.body ? JSON.parse(init.body) : undefined }); return new Response('{"minimum_withdrawal":500,"maximum_withdrawal":null,"withdrawals_enabled":true,"invoice_required":false,"allowed_payment_methods":["upi"]}', { status: 200 }); };
    await getPayoutPolicy("publisher");
    await updatePayoutPolicy({ minimum_withdrawal: 750, maximum_withdrawal: 1500, invoice_required: true });
    expect(requests[0]).toMatchObject({ path: "/api/v1/publishers/me/payout-policy", method: "GET" });
    expect(requests[1]).toEqual({ path: "/api/v1/admin/payout-policy", method: "PATCH", body: { minimum_withdrawal: 750, maximum_withdrawal: 1500, invoice_required: true } });
  });
  test("withdrawal validation uses the live minimum and maximum", () => {
    expect(validateAmount(500, 2000, 750, 1500)).toBe("Minimum withdrawal is ₹750.");
    expect(validateAmount(1600, 2000, 750, 1500)).toBe("Maximum withdrawal is ₹1,500.");
    expect(validateAmount(1000, 2000, 750, 1500)).toBeNull();
  });
  test("email management uses template, test and log routes without synthetic metrics", async () => {
    const requests = [];
    globalThis.fetch = async (url, init) => { requests.push({ path: new URL(url).pathname, method: init.method, body: init.body ? JSON.parse(init.body) : undefined }); return new Response('[]', { status: 200 }); };
    await listEmailTemplates();
    await saveEmailTemplate("meeting.confirmation", { name: "Meeting", audience: "all", subject: "Confirmed", html: "<p>Hello</p>", text_body: "Hello", is_active: true });
    await sendTestEmail({ template_key: "meeting.confirmation", to: "recipient@example.com", variables: { name: "Amal" } });
    await listEmailLogs();
    expect(requests.map(({ path, method }) => ({ path, method }))).toEqual([
      { path: "/api/v1/admin/email/templates", method: "GET" },
      { path: "/api/v1/admin/email/templates/meeting.confirmation", method: "PUT" },
      { path: "/api/v1/admin/email/test", method: "POST" },
      { path: "/api/v1/admin/email/logs", method: "GET" },
    ]);
  });
  test("webhook controls and deliveries use the global, per-event and log routes", async () => {
    const requests = [];
    globalThis.fetch = async (url, init) => { requests.push({ path: new URL(url).pathname, method: init.method, body: init.body ? JSON.parse(init.body) : undefined }); return new Response('{"enabled":true,"events":[]}', { status: 200 }); };
    await getWebhookControls();
    await setWebhooksEnabled(false);
    await setWebhookEventEnabled("meeting.created", false);
    await listWebhookDeliveries();
    expect(requests.map(({ path, method }) => ({ path, method }))).toEqual([
      { path: "/api/v1/admin/webhooks/settings", method: "GET" },
      { path: "/api/v1/admin/webhooks/settings", method: "PATCH" },
      { path: "/api/v1/admin/webhooks/events/meeting.created", method: "PATCH" },
      { path: "/api/v1/admin/webhooks/deliveries", method: "GET" },
    ]);
    expect(requests[2].body).toEqual({ enabled: false });
  });
});

describe("Express meeting contract", () => {
  test("availability sends date, timezone and duration to the real slot service", () => {
    expect(availabilityQuery("2027-01-05", "Asia/Kolkata", 45)).toEqual({ date: "2027-01-05", timezone: "Asia/Kolkata", duration: 45 });
  });
  test("booking sends the chosen date, time and timezone without fabricated slot selection", () => {
    expect(bookingPayload({ fullName: "Test visitor", email: "visitor@example.com", company: "Test company", phone: "1234567890", purpose: "Review growth plans", meetingType: "audit", date: "2027-01-05", time: "13:15", timezone: "Asia/Kolkata" })).toEqual({ full_name: "Test visitor", email: "visitor@example.com", company: "Test company", phone: "1234567890", purpose: "Review growth plans", meeting_type: "audit", meeting_date: "2027-01-05", meeting_time: "13:15", timezone: "Asia/Kolkata", duration: 45 });
  });
  test("the displayed confirmation uses the backend's meeting reference and status", () => {
    const record = meetingFromApi({ meeting_ref: "MTG-REAL-123", full_name: "Test visitor", email: "visitor@example.com", meeting_type: "audit", meeting_date: "2027-01-05", meeting_time: "13:15:00", timezone: "Asia/Kolkata", duration: 45, status: "rescheduled", created_at: "2026-12-03T00:00:00Z" });
    expect(record).toMatchObject({ ticketId: "MTG-REAL-123", time: "13:15", date: "2027-01-05", status: "rescheduled", company: "", phone: "" });
  });
});

describe("admin campaign payload", () => {
  test("maps the draft to the backend campaign body", () => {
    const body = draftToCampaignPayload({ ...EMPTY_DRAFT, name: "Test campaign", payout: "360", geo: "in, ae", trackingUrl: "https://t.example.com/c" }, "Active");
    expect(body).toMatchObject({ status: "Active", payout: 360, allowed_countries: ["IN", "AE"], target_url: "https://t.example.com/c" });
    expect(body.events.every((event) => /^[a-z0-9_]+$/.test(event.slug))).toBe(true);
  });
  test("refuses to publish without a valid tracking URL", () => {
    expect(() => draftToCampaignPayload({ ...EMPTY_DRAFT, trackingUrl: "not a url" }, "Active")).toThrow();
  });
});
