import { describe, expect, mock, test } from "bun:test";
import { averageMeasured, loadAllPages, loadAllRows, measured, monthKey, restoreChoice, restoreToggles, sumByMonth } from "../src/lib/panel-derive";

mock.module("../src/lib/crosx-supabase", () => ({ crosxSupabase: { auth: { getSession: async () => ({ data: { session: { access_token: "publisher-tok" } }, error: null }) } } }));
mock.module("../src/lib/supabase-admin", () => ({ crosxAdminSupabase: { auth: { getSession: async () => ({ data: { session: { access_token: "admin-tok" } }, error: null }) } } }));
const adminApi = await import("../src/lib/admin-api");
const { adminSectionFor, buildAdminSnapshot } = adminApi;

describe("lists beyond the first page", () => {
  test("every campaign page is loaded and duplicates are dropped", async () => {
    const pages = [];
    const all = Array.from({ length: 450 }, (_, index) => ({ id: `c${index}` }));
    const result = await loadAllPages(async (page) => { pages.push(page); return { items: all.slice((page - 1) * 200, page * 200).concat(page === 2 ? [{ id: "c0" }] : []), total: 450 }; }, (row) => row.id);
    expect(pages.sort()).toEqual([1, 2, 3]);
    expect(result.items).toHaveLength(450);
    expect(result.items.at(-1).id).toBe("c449");
    expect(result.total).toBe(450);
  });
  test("a single page makes one request", async () => {
    let calls = 0;
    await loadAllPages(async () => { calls += 1; return { items: [{ id: "a" }], total: 1 }; }, (row) => row.id);
    expect(calls).toBe(1);
  });
  test("array lists stop at the first short page", async () => {
    const pages = [];
    const rows = await loadAllRows(async (page) => { pages.push(page); return Array.from({ length: page === 1 ? 200 : 7 }, () => ({})); });
    expect(pages).toEqual([1, 2]);
    expect(rows).toHaveLength(207);
  });
});

describe("monthly buckets", () => {
  test("day keys keep their written month and timestamps use the local calendar month", () => {
    expect(monthKey("2026-11-30")).toBe("2026-11");
    expect(monthKey("2026-12-01")).toBe("2026-12");
    expect(monthKey(new Date(2026, 10, 30, 23, 59).toISOString())).toBe("2026-11");
    expect(monthKey("not a date")).toBeNull();
    expect(monthKey(null)).toBeNull();
  });
  test("paid withdrawals are summed into the month they were settled", () => {
    const rows = [{ at: new Date(2026, 10, 3).toISOString(), amount: 500 }, { at: new Date(2026, 10, 28).toISOString(), amount: 250 }, { at: new Date(2026, 11, 2).toISOString(), amount: 900 }, { at: "", amount: 40 }];
    expect([...sumByMonth(rows, (row) => row.at, (row) => row.amount)]).toEqual([["2026-11", 750], ["2026-12", 900]]);
  });
});

describe("unavailable measurements", () => {
  test("a missing latency stays missing while a measured zero is kept", () => {
    expect(measured(null)).toBeNull();
    expect(measured(undefined)).toBeNull();
    expect(measured("")).toBeNull();
    expect(measured(0)).toBe(0);
    expect(measured("42")).toBe(42);
  });
  test("averages use measured values only", () => {
    expect(averageMeasured([null, null])).toBeNull();
    expect(averageMeasured([100, null, 200])).toBe(150);
  });
});

describe("saved settings restoration", () => {
  test("saved toggles replace defaults for known keys only", () => {
    expect(restoreToggles({ weeklyReport: true, newCampaigns: true }, { weeklyReport: false, newCampaigns: "no", other: false })).toEqual({ weeklyReport: false, newCampaigns: true });
    expect(restoreToggles({ weeklyReport: true }, null)).toEqual({ weeklyReport: true });
  });
  test("a saved choice is restored only when it is an allowed value", () => {
    expect(restoreChoice(["inr", "usd"], "usd", "inr")).toBe("usd");
    expect(restoreChoice(["inr", "usd"], "eur", "inr")).toBe("inr");
  });
});

describe("admin data groups", () => {
  const core = () => ({ auth: {}, dashboard: {}, campaigns: { items: [{ id: "camp-1", title: "Alpha", slug: "alpha" }], total: 1 }, publishers: [{ id: "pub-1", full_name: "Asha" }],
    approvals: [{ id: "a1", publisher_id: "pub-1", campaign_id: "camp-1", status: "approved" }, { id: "a2", publisher_id: "pub-1", campaign_id: "camp-1", status: "pending" }],
    withdrawals: [{ id: "w1", user_id: "pub-1", amount: 700, status: "paid", created_at: new Date(2020, 0, 5).toISOString(), updated_at: new Date(2020, 0, 9).toISOString() }],
    offerReport: { totals: {}, rows: [] }, publisherReport: { totals: {}, rows: [] },
    reports: { today: { totals: {}, rows: [] }, "7d": { totals: {}, rows: [] }, month: { totals: {}, rows: [] }, "last-month": { totals: {}, rows: [] } } });
  test("each screen maps to its own data group", () => {
    expect(adminSectionFor("/admin/dashboard")).toBeNull();
    expect(adminSectionFor("/admin/dashboard/campaigns/all")).toBeNull();
    expect(adminSectionFor("/admin/dashboard/postback/test")).toBeNull();
    expect(adminSectionFor("/admin/dashboard/reports/clicks")).toBe("reports");
    expect(adminSectionFor("/admin/dashboard/postback/logs")).toBe("postbacks");
    expect(adminSectionFor("/admin/dashboard/management/meetings")).toBe("meetings");
    expect(adminSectionFor("/admin/dashboard/webhook/endpoints")).toBe("webhooks");
  });
  test("the core alone builds a usable snapshot and reports which groups are loaded", () => {
    const snapshot = buildAdminSnapshot({ core: core() });
    expect(snapshot.loadedSections).toEqual([]);
    expect(snapshot.postbackLogs).toEqual([]);
    expect(snapshot.postbackTotals.avgLatency).toBeNull();
    expect(snapshot.publishers[0].campaigns).toBe(1);
    expect(snapshot.campaigns[0].publishers).toBe(1);
  });
  test("a campaign shows its short offer number, and its own id only until one is assigned", () => {
    const base = core();
    base.campaigns = { items: [{ id: "camp-1", title: "Alpha", slug: "alpha", offer_number: "12" }, { id: "camp-2", title: "Beta", slug: "beta" }], total: 2 };
    const snapshot = buildAdminSnapshot({ core: base });
    expect(snapshot.campaigns.map((row) => row.offerNumber)).toEqual(["12", null]);
  });
  test("earnings are listed per campaign name, even when two campaigns share an advertiser", () => {
    const base = core();
    base.campaigns = { items: [{ id: "camp-1", title: "Alpha", advertiser_id: "adv" }, { id: "camp-2", title: "Beta", advertiser_id: "adv" }], total: 2 };
    base.offerReport = { totals: {}, rows: [{ key: "camp-1", revenue: 300, conversions: 3 }, { key: "camp-2", revenue: 100, conversions: 1 }] };
    base.reports.month = { totals: { revenue: 400 }, rows: [] };
    const snapshot = buildAdminSnapshot({ core: base });
    expect(snapshot.revenueByAdvertiser.map((row) => [row.campaign, row.revenue, row.share])).toEqual([["Alpha", 300, 75], ["Beta", 100, 25]]);
  });
  test("an old paid withdrawal is not counted in the current month", () => {
    const snapshot = buildAdminSnapshot({ core: core() });
    expect(snapshot.monthlyFinance.map((row) => row.paid)).toEqual([0, 0]);
    expect(snapshot.paymentTotals.paidAmount).toBe(700);
  });
  test("postback logs name their campaign and keep an unmeasured latency empty", () => {
    const snapshot = buildAdminSnapshot({ core: core(), postbacks: { speed: { overall: { total: 2, success: 1, avg_ms: null } },
      logs: [{ id: "l1", publisher_id: "pub-1", offer_id: "camp-1", event: "lead", response_status: 200, status: "success", duration_ms: 0 }, { id: "l2", publisher_id: "pub-1", offer_id: null, event: "lead", status: "failed", duration_ms: null }] } });
    expect(snapshot.loadedSections).toEqual(["postbacks"]);
    expect(snapshot.postbackLogs.map((row) => [row.campaign, row.latencyMs])).toEqual([["Alpha", 0], ["Not available", null]]);
    expect(snapshot.postbackTotals.avgLatency).toBeNull();
  });
});

describe("publisher data groups", () => {
  const core = () => ({ profile: { id: "p1", full_name: "Asha", settings: {} }, campaigns: { items: [{ id: "c1", title: "Alpha", slug: "alpha", approval_status: "approved", status: "Active" }], total: 1 },
    wallet: { wallet: { balance: 900, on_hold: 100, total_paid: 50, total_earned: 1050 } }, offerReport: { totals: {}, rows: [{ key: "c1", clicks: 10, conversions: 2, approved: 1, revenue: 40 }] },
    month: { totals: { clicks: 10, conversions: 2, revenue: 40 }, rows: [{ key: "2020-01-02", clicks: 10, unique_clicks: 7, conversions: 2, revenue: 40 }] }, week: { totals: { clicks: 4, conversions: 1, revenue: 20 }, rows: [] } });
  test("the dashboard, campaign lists, profile and settings need nothing beyond the core", async () => {
    const { publisherResourcesFor } = await import("../src/lib/publisher-api");
    for (const path of ["/publisher/dashboard", "/publisher/dashboard/", "/publisher/dashboard/campaigns/all", "/publisher/dashboard/campaigns/active", "/publisher/dashboard/profile", "/publisher/dashboard/settings", "/publisher/dashboard/api"])
      expect(publisherResourcesFor(path)).toEqual([]);
  });
  test("each screen names only its own data groups", async () => {
    const { publisherResourcesFor } = await import("../src/lib/publisher-api");
    expect(publisherResourcesFor("/publisher/dashboard/reports/clicks")).toEqual(["clicks"]);
    expect(publisherResourcesFor("/publisher/dashboard/reports/conversions")).toEqual(["conversions", "clicks"]);
    expect(publisherResourcesFor("/publisher/dashboard/reports/leads")).toEqual(["leads"]);
    expect(publisherResourcesFor("/publisher/dashboard/postback/logs")).toEqual(["postbacks", "postbackLogs", "clicks"]);
    expect(publisherResourcesFor("/publisher/dashboard/campaigns/alpha")).toEqual(["postbacks", "postbackLogs", "clicks"]);
    expect(publisherResourcesFor("/publisher/dashboard/payment/invoice")).toEqual(["withdrawals", "payoutPolicy"]);
    expect(publisherResourcesFor("/publisher/dashboard/payment/total-payout")).toEqual(["withdrawals", "payoutPolicy", "lastMonth"]);
  });
  test("the core alone builds the dashboard totals and lists nothing else as loaded", async () => {
    const { buildPublisherSnapshot } = await import("../src/lib/publisher-api");
    const snapshot = buildPublisherSnapshot({ core: core() });
    expect(snapshot.loaded).toEqual([]);
    expect(snapshot.totals.availableBalance).toBe(900);
    expect(snapshot.totals.monthlyClicks).toBe(10);
    expect(snapshot.totals.weeklyClicks).toBe(4);
    expect(snapshot.totals.uniqueClicks).toBe(7);
    expect(snapshot.campaigns[0].clicks).toBe(10);
    expect(snapshot.payoutPolicy).toBeNull();
    expect(snapshot.conversions).toEqual([]);
    expect(snapshot.withdrawals).toEqual([]);
  });
  test("the short offer number is read whether the server sends it as a number or as text", async () => {
    const { buildPublisherSnapshot } = await import("../src/lib/publisher-api");
    const withNumber = (value) => { const base = core(); base.campaigns.items[0].offer_number = value; return buildPublisherSnapshot({ core: base }).campaigns[0].offerNumber; };
    expect(withNumber(12)).toBe(12);
    expect(withNumber("12")).toBe(12);
    expect(withNumber(null)).toBeUndefined();
    expect(withNumber("abc")).toBeUndefined();
  });
  test("a part that has not arrived is reported as missing, and the parts that have are already usable", async () => {
    const { buildPublisherSnapshot } = await import("../src/lib/publisher-api");
    expect(buildPublisherSnapshot({ core: {} }).loadedCore).toEqual([]);
    const { wallet, month } = core();
    const snapshot = buildPublisherSnapshot({ core: { wallet, month } });
    expect(snapshot.loadedCore).toEqual(["wallet", "month"]);
    expect(snapshot.totals.availableBalance).toBe(900);
    expect(snapshot.totals.monthlyClicks).toBe(10);
    expect(snapshot.campaigns).toEqual([]);
    expect(buildPublisherSnapshot({ core: core() }).loadedCore).toEqual(["profile", "campaigns", "wallet", "offerReport", "month", "week"]);
  });
  test("the dashboard waits for no opening request as a whole; other screens wait only for the parts they read", async () => {
    const { publisherCoreNeeds } = await import("../src/lib/publisher-api");
    expect(publisherCoreNeeds("/publisher/dashboard")).toEqual([]);
    expect(publisherCoreNeeds("/publisher/dashboard/")).toEqual([]);
    expect(publisherCoreNeeds("/publisher/dashboard/profile")).toEqual(["profile"]);
    expect(publisherCoreNeeds("/publisher/dashboard/campaigns/all")).toEqual(["campaigns", "offerReport"]);
    expect(publisherCoreNeeds("/publisher/dashboard/campaigns/alpha")).toEqual(["campaigns", "offerReport"]);
    expect(publisherCoreNeeds("/publisher/dashboard/reports/clicks")).toEqual(["campaigns", "month"]);
    expect(publisherCoreNeeds("/publisher/dashboard/postback/logs")).toEqual(["campaigns"]);
    expect(publisherCoreNeeds("/publisher/dashboard/payment/pending-payout")).toEqual(["wallet"]);
    expect(publisherCoreNeeds("/publisher/dashboard/payment/total-payout")).toEqual(["wallet", "month"]);
  });
  test("a group that arrives later is merged and reported as loaded", async () => {
    const { buildPublisherSnapshot } = await import("../src/lib/publisher-api");
    const snapshot = buildPublisherSnapshot({ core: core(), conversions: [{ id: "v1", click_id: "k1", offer_id: "c1", event_name: "lead", payout: 20, status: "approved", created_at: new Date(2020, 0, 2).toISOString() }], withdrawals: [] });
    expect(snapshot.loaded).toEqual(["conversions", "withdrawals"]);
    expect(snapshot.activity.map((row) => row.campaign)).toEqual(["Alpha"]);
  });
});

describe("AI preferences session", () => {
  test("the preferences cookie is sent to every address, so a save survives a reload", async () => {
    const { aiSession } = await import("../src/lib/ai-config");
    const config = aiSession("x".repeat(40));
    expect(config.cookie.path).toBe("/");
    expect(config.cookie.httpOnly).toBe(true);
    expect(config.cookie.secure).toBe(true);
  });
});

describe("admin data arrives in parts", () => {
  const { adminCoreNeeds } = adminApi;
  test("a snapshot built before the lists arrive reports only the parts that are real", () => {
    const early = buildAdminSnapshot({ core: { auth: { profile: { full_name: "Amal" } } } });
    expect(early.loadedCore).toEqual(["account"]);
    expect(early.profile.name).toBe("Amal");
    expect(early.campaigns).toEqual([]);
    const later = buildAdminSnapshot({ core: { auth: {}, withdrawals: [{ id: "w1", user_id: "p", amount: 700, status: "paid" }] } });
    expect(later.loadedCore).toEqual(["account", "withdrawals"]);
    expect(later.totals.totalPaid).toBe(700);
  });
  test("the dashboard home waits for nothing, and each screen only for the data it shows", () => {
    expect(adminCoreNeeds("/admin/dashboard")).toEqual([]);
    expect(adminCoreNeeds("/admin/dashboard/")).toEqual([]);
    expect(adminCoreNeeds("/admin/dashboard/postback/ip-whitelist")).toEqual([]);
    expect(adminCoreNeeds("/admin/dashboard/campaigns/approvals")).toEqual(["approvals"]);
    expect(adminCoreNeeds("/admin/dashboard/payment/pending")).toEqual(["withdrawals", "publishers"]);
    expect(adminCoreNeeds("/admin/dashboard/earning/net")).toEqual(["summary", "campaigns", "publishers", "approvals", "withdrawals"]);
    expect(adminCoreNeeds("/admin/dashboard/some/new/page")).toEqual(["summary", "campaigns", "publishers", "approvals", "withdrawals"]);
  });
});
