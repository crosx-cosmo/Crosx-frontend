import { apiRequest } from "./api-client";
import { groupRows } from "./panel-performance";
import { loadAllPages, loadAllRows, measured, monthKey, monthLabel, PAGE_SIZE, sumByMonth } from "./panel-derive";
import { toRequest, type WithdrawalRow } from "./withdrawals";
import type {
  AccountTotals,
  Campaign,
  CampaignCategory,
  ClickRecord,
  ConversionRecord,
  PublisherDataSnapshot,
  PublisherProfile,
  RangeKey,
  SeriesPoint,
} from "./publisher-data";

/* eslint-disable @typescript-eslint/no-explicit-any */
type Row = Record<string, any>;
type Report = { totals: Row; rows: Row[] };
type CampaignResult = { items: Row[]; total: number };

const str = (value: unknown, fallback = "") => (value === null || value === undefined ? fallback : String(value));
const money = (value: unknown) => Number(value ?? 0) || 0;
const dateText = (value: unknown) => {
  const date = new Date(str(value));
  return Number.isFinite(date.getTime()) ? date.toLocaleString("en-IN") : "—";
};
const dayText = (value: unknown) => {
  const date = new Date(str(value));
  return Number.isFinite(date.getTime()) ? date.toLocaleDateString("en-IN") : "—";
};
const timeText = (value: unknown) => {
  const date = new Date(str(value));
  return Number.isFinite(date.getTime()) ? date.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" }) : "—";
};

export function dateRange(range: RangeKey) {
  const now = new Date();
  const to = new Date(now);
  let from: Date;
  if (range === "today") from = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  else if (range === "7d") from = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 6);
  else if (range === "month") from = new Date(now.getFullYear(), now.getMonth(), 1);
  else {
    from = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    to.setTime(new Date(now.getFullYear(), now.getMonth(), 0, 23, 59, 59, 999).getTime());
  }
  return { from: from.toISOString(), to: to.toISOString() };
}

function report(range: RangeKey, groupBy = "day") {
  return apiRequest<Report>("/reports/summary", { query: { ...dateRange(range), group_by: groupBy, limit: 200, page: 1 } });
}

function series(report: Report): SeriesPoint[] {
  return report.rows.map((row) => ({
    day: str(row.key, "—"),
    date: str(row.key, "—"),
    clicks: money(row.clicks),
    conversions: money(row.conversions),
    earnings: money(row.revenue),
  }));
}

function subIds(row: Row) {
  return Object.fromEntries(Array.from({ length: 10 }, (_, index) => [`x${index + 1}`, row[`sub${index + 1}`] ? str(row[`sub${index + 1}`]) : undefined]));
}

function agentDetails(row: Row): { device: ClickRecord["device"]; os: string; browser: string } {
  const agent = str(row.user_agent);
  if (!agent) return { device: "Unknown", os: "—", browser: "—" };
  const os = /Windows/i.test(agent) ? "Windows" : /Android/i.test(agent) ? "Android" : /iPhone|iPad|iOS/i.test(agent) ? "iOS" : /Mac OS/i.test(agent) ? "macOS" : /Linux/i.test(agent) ? "Linux" : "—";
  const browser = /Edg\//i.test(agent) ? "Edge" : /Chrome\//i.test(agent) ? "Chrome" : /Firefox\//i.test(agent) ? "Firefox" : /Safari\//i.test(agent) ? "Safari" : "—";
  return { device: /Android|iPhone|iPad|Mobile/i.test(agent) ? "Mobile" : "Desktop", os, browser };
}

function campaignCategory(value: unknown): CampaignCategory { return str(value, "—"); }

export type PublisherResource = "today" | "lastMonth" | "clicks" | "conversions" | "leads" | "postbacks" | "postbackLogs" | "withdrawals" | "payoutPolicy";
type PolicyData = import("./panel-api").PayoutPolicy;
type PublisherCore = { profile: Row; campaigns: CampaignResult; wallet: Row; offerReport: Report; month: Report; week: Report };
type PublisherParts = { today?: Report; lastMonth?: Report; clicks?: Row[]; conversions?: Row[]; leads?: Report; postbacks?: Row[]; postbackLogs?: Row[]; withdrawals?: Row[]; payoutPolicy?: PolicyData };
/** The always-needed requests, each shown the moment it lands. */
export type PublisherCorePart = keyof PublisherCore;
export const PUBLISHER_CORE_PARTS: readonly PublisherCorePart[] = ["profile", "campaigns", "wallet", "offerReport", "month", "week"];
export type PublisherRaw = { core: Partial<PublisherCore> } & PublisherParts;
const EMPTY_CAMPAIGNS: CampaignResult = { items: [], total: 0 };
const RESOURCES: readonly PublisherResource[] = ["today", "lastMonth", "clicks", "conversions", "leads", "postbacks", "postbackLogs", "withdrawals", "payoutPolicy"];
const EMPTY_REPORT: Report = { totals: {}, rows: [] };

/** The data a screen needs beyond the always-loaded core; everything else stays unrequested until its screen opens. */
export function publisherResourcesFor(pathname: string): readonly PublisherResource[] {
  const tail = pathname.replace(/^\/publisher\/dashboard\/?/, "").replace(/\/+$/, "");
  if (tail === "reports/clicks") return ["clicks"];
  if (tail === "reports/conversions") return ["conversions", "clicks"];
  if (tail === "reports/leads") return ["leads"];
  if (/^postback(\/|$)/.test(tail)) return ["postbacks", "postbackLogs", "clicks"];
  if (/^campaigns\/(?!all$|active$)[^/]+$/.test(tail)) return ["postbacks", "postbackLogs", "clicks"];
  if (tail === "payment/total-payout") return ["withdrawals", "payoutPolicy", "lastMonth"];
  if (/^payment(\/|$)/.test(tail)) return ["withdrawals", "payoutPolicy"];
  return [];
}

/**
 * The core parts a screen reads before it can be drawn. The dashboard names none: each of its blocks waits
 * for its own parts, so one slow request holds back only the block that shows it.
 */
export function publisherCoreNeeds(pathname: string): readonly PublisherCorePart[] {
  const tail = pathname.replace(/^\/publisher\/dashboard\/?/, "").replace(/\/+$/, "");
  if (tail === "" || tail === "api") return [];
  if (tail === "profile" || tail === "settings") return ["profile"];
  if (/^campaigns\//.test(tail)) return ["campaigns", "offerReport"];
  if (tail === "reports/leads") return [];
  if (/^reports\//.test(tail)) return ["campaigns", "month"];
  if (/^postback(\/|$)/.test(tail)) return ["campaigns"];
  if (tail === "payment/invoice") return ["profile"];
  if (tail === "payment/pending-payout") return ["wallet"];
  if (tail === "payment/total-payout") return ["wallet", "month"];
  return PUBLISHER_CORE_PARTS;
}

/** One core request; the panel runs all six side by side and shows each as it lands. */
export async function fetchPublisherCorePart(part: PublisherCorePart): Promise<Partial<PublisherCore>> {
  switch (part) {
    case "profile": return { profile: await apiRequest<Row>("/publishers/me") };
    case "campaigns": return { campaigns: await loadAllPages((page) => apiRequest<CampaignResult>("/publishers/me/campaigns", { query: { limit: PAGE_SIZE, page } }), (row) => str(row.id)) };
    case "wallet": return { wallet: await apiRequest<Row>("/publishers/me/wallet") };
    case "offerReport": return { offerReport: await report("month", "offer") };
    case "month": return { month: await report("month") };
    case "week": return { week: await report("7d") };
  }
}

/** What every publisher screen and the header share: six requests. Used by a refresh, which swaps them in together. */
export async function fetchPublisherCore(): Promise<PublisherCore> {
  const parts = await Promise.all(PUBLISHER_CORE_PARTS.map(fetchPublisherCorePart));
  return Object.assign({}, ...parts) as PublisherCore;
}

export async function fetchPublisherResource(resource: PublisherResource): Promise<PublisherParts> {
  switch (resource) {
    case "today": return { today: await report("today") };
    case "lastMonth": return { lastMonth: await report("last-month") };
    case "clicks": return { clicks: await apiRequest<Row[]>("/reports/clicks", { query: { limit: 200, page: 1 } }) };
    case "conversions": return { conversions: await apiRequest<Row[]>("/reports/conversions", { query: { limit: 200, page: 1 } }) };
    case "leads": return { leads: await apiRequest<Report>("/reports/leads", { query: { limit: 200, page: 1, group_by: "event" } }) };
    case "postbacks": return { postbacks: await apiRequest<Row[]>("/publishers/me/postbacks") };
    case "postbackLogs": return { postbackLogs: await apiRequest<Row[]>("/publishers/me/postback-logs") };
    case "withdrawals": return { withdrawals: await loadAllRows((page) => apiRequest<Row[]>("/withdrawals", { query: { limit: PAGE_SIZE, page } })) };
    case "payoutPolicy": return { payoutPolicy: await apiRequest<PolicyData>("/publishers/me/payout-policy") };
  }
}

/** Pure: turns whatever has been loaded so far into the panel's data. A group that is not loaded stays empty and is listed as not loaded. */
export function buildPublisherSnapshot(raw: PublisherRaw): PublisherDataSnapshot {
  const loadedCore = PUBLISHER_CORE_PARTS.filter((part) => raw.core[part] !== undefined);
  const profile = raw.core.profile ?? {};
  const campaignResult = raw.core.campaigns ?? EMPTY_CAMPAIGNS;
  const walletResult = raw.core.wallet ?? {};
  const offerReport = raw.core.offerReport ?? EMPTY_REPORT;
  const loaded = RESOURCES.filter((resource) => raw[resource] !== undefined);
  const withdrawals = raw.withdrawals ?? [];
  const postbacks = raw.postbacks ?? [];
  const postbackLogs = raw.postbackLogs ?? [];
  const clicks = raw.clicks ?? [];
  const conversions = raw.conversions ?? [];
  const leads = raw.leads ?? EMPTY_REPORT;
  const reportByRange: Record<RangeKey, Report> = { today: raw.today ?? EMPTY_REPORT, "7d": raw.core.week ?? EMPTY_REPORT, month: raw.core.month ?? EMPTY_REPORT, "last-month": raw.lastMonth ?? EMPTY_REPORT };
  const offerRows = new Map(offerReport.rows.map((row) => [str(row.key), row]));
  const postbackById = new Map(postbacks.map((row) => [str(row.id), row]));
  const rawCampaigns = new Map(campaignResult.items.map((row) => [str(row.id), row]));

  const campaigns: Campaign[] = campaignResult.items.map((row) => {
    const stats = offerRows.get(str(row.id));
    const countries = Array.isArray(row.allowed_countries) ? row.allowed_countries.map(String) : [];
    return {
      id: str(row.id),
      slug: str(row.slug),
      name: str(row.title),
      tagline: str(row.description),
      // The server sends this number as text or as a number; accept both.
      ...(row.offer_number != null && Number.isSafeInteger(Number(row.offer_number)) && Number(row.offer_number) > 0 ? { offerNumber: Number(row.offer_number) } : {}),
      deductionRatio: row.expected_deduction_ratio == null ? null : money(row.expected_deduction_ratio),
      logoUrl: str(row.logo_url),
      category: campaignCategory(row.category),
      payout: money(row.payout),
      epc: money(stats?.epc),
      cr: money(stats?.cr),
      geo: countries.length ? countries.join(", ") : "Global",
      devices: "Not specified",
      status: row.status === "Active" ? "Active" : "Paused",
      approvalRate: money(stats?.conversions) ? Math.round(money(stats?.approved) / money(stats?.conversions) * 1000) / 10 : 0,
      avgConversionDays: "—",
      description: str(row.description),
      allowed: [],
      disallowed: [],
      clicks: money(stats?.clicks),
      conversions: money(stats?.conversions),
      revenue: money(stats?.revenue),
      share: 0,
      joined: row.approval_status === "approved",
      landingPages: row.preview_url ? [str(row.preview_url)] : [],
      linkCode: str(row.slug),
      events: Array.isArray(row.events)
        ? row.events.map((event: Row) => ({
            id: str(event.id ?? `${row.id}-${event.slug}`),
            name: str(event.name),
            slug: str(event.slug),
            payout: money(event.payout),
            status: event.status === "active" || event.status === "Active" ? "Active" : "Paused",
            description: str(event.description),
          }))
        : [],
    };
  });
  const totalRevenue = campaigns.reduce((sum, campaign) => sum + campaign.revenue, 0);
  for (const campaign of campaigns) campaign.share = totalRevenue ? Math.round((campaign.revenue / totalRevenue) * 100) : 0;
  const campaignById = new Map(campaigns.map((campaign) => [campaign.id, campaign]));

  const clickById = new Map(clicks.map((row) => [str(row.id), row]));
  const clickRecords: ClickRecord[] = clicks.map((row) => ({
    id: str(row.id),
    time: timeText(row.created_at),
    timestamp: dateText(row.created_at),
    date: dayText(row.created_at),
    campaign: str(rawCampaigns.get(str(row.offer_id))?.title, str(row.offer_id)),
    offerId: str(row.offer_id),
    ...agentDetails(row),
    geo: str(row.country, "—"),
    ip: str(row.ip, "—"),
    sub1: str(row.sub1),
    ...subIds(row),
  }));

  const conversionRecords: ConversionRecord[] = conversions.map((row) => ({
    id: str(row.id),
    clickId: str(row.click_id),
    campaign: str(row.offer_title, campaignById.get(str(row.offer_id))?.name ?? str(row.offer_id)),
    offerId: str(row.offer_id),
    event: str(row.event_name),
    payout: money(row.payout),
    status: row.status === "approved" ? "Approved" : row.status === "rejected" ? "Rejected" : "Pending",
    date: dayText(row.created_at),
    time: timeText(row.created_at),
    timestamp: dateText(row.created_at),
    ...(clickById.has(str(row.click_id)) ? agentDetails(clickById.get(str(row.click_id))!) : { device: "Unknown" as const, os: "—", browser: "—" }),
    geo: str(row.country, "—"),
    ip: str(clickById.get(str(row.click_id))?.ip, "—"),
    sub1: str(row.sub1),
    ...subIds(row),
  }));

  // A log is attributed through its own click; without that click in the loaded rows the campaign stays unknown.
  const campaignIdOfLog = (row: Row) => str(row.offer_id) || str(clickById.get(str(row.click_id))?.offer_id) || str(postbackById.get(str(row.postback_id))?.campaign_id);
  const mappedLogs = postbackLogs.map((row) => {
    const campaign = campaignById.get(campaignIdOfLog(row));
    return {
      id: str(row.id),
      requestId: str(row.id),
      time: dateText(row.created_at),
      campaign: campaign?.name ?? "Not available",
      event: str(row.event, "conversion") as "conversion" | "approved" | "rejected" | "reversal",
      status: money(row.response_status),
      ok: row.status === "success",
      response: str(row.response_body ?? row.status),
      latencyMs: measured(row.duration_ms),
      url: str(row.request_url),
    };
  });
  const logsByCampaign = groupRows(postbackLogs, campaignIdOfLog);
  for (const campaign of campaigns) {
    campaign.postbackLogs = (logsByCampaign.get(campaign.id) ?? [])
      .map((row) => ({ id: str(row.id), event: str(row.event), clickId: str(row.click_id), ok: row.status === "success", status: money(row.response_status), time: dateText(row.created_at) }));
  }

  const wallet = walletResult.wallet ?? {};
  const monthTotals = reportByRange.month.totals;
  const weekTotals = reportByRange["7d"].totals;
  const lastMonthTotals = reportByRange["last-month"].totals;
  const totals: AccountTotals = {
    totalCampaigns: campaignResult.total,
    activeCampaigns: campaigns.filter((campaign) => campaign.joined).length,
    monthlyClicks: money(monthTotals.clicks),
    weeklyClicks: money(weekTotals.clicks),
    conversions: money(monthTotals.conversions),
    weeklyConversions: money(weekTotals.conversions),
    earnings: money(monthTotals.revenue),
    weeklyEarnings: money(weekTotals.revenue),
    pendingPayout: money(wallet.on_hold),
    paidPayout: money(wallet.total_paid),
    lastMonthEarnings: money(lastMonthTotals.revenue),
    availableBalance: money(wallet.balance),
    totalEarnings: money(wallet.total_earned),
    uniqueClicks: reportByRange.month.rows.reduce((sum, row) => sum + money(row.unique_clicks), 0),
    mobileShare: clickRecords.length ? Math.round(clickRecords.filter((row) => row.device === "Mobile").length / clickRecords.length * 1000) / 10 : 0,
    desktopShare: clickRecords.length ? Math.round(clickRecords.filter((row) => row.device === "Desktop").length / clickRecords.length * 1000) / 10 : 0,
  };

  const mappedProfile: PublisherProfile = {
    fullName: str(profile.full_name),
    publisherId: str(profile.id),
    email: str(profile.email),
    phone: str(profile.mobile),
    country: str(profile.country),
    website: str(profile.website),
    trafficSources: Array.isArray(profile.traffic_sources) ? profile.traffic_sources.map(String) : [],
    joined: dayText(profile.created_at),
  };

  const successCount = mappedLogs.filter((log) => log.ok).length;
  const monthlyMap = sumByMonth([...series(reportByRange["last-month"]), ...series(reportByRange.month)], (point) => point.date, (point) => point.earnings);

  return {
    campaigns,
    postbacks: postbacks.map((row) => ({ id: str(row.id), campaignId: row.campaign_id ? str(row.campaign_id) : null, url: str(row.url), events: Array.isArray(row.events) ? row.events.map(String) : [], active: Boolean(row.is_active) })),
    totalCampaigns: campaignResult.total,
    series: {
      today: series(reportByRange.today),
      "7d": series(reportByRange["7d"]),
      month: series(reportByRange.month),
      "last-month": series(reportByRange["last-month"]),
    },
    totals,
    activity: [
      ...conversionRecords.slice(0, 4).map((row) => ({ id: row.id, type: "conversion" as const, title: `Conversion ${row.status.toLowerCase()}`, campaign: row.campaign, meta: `₹${row.payout}`, time: row.timestamp })),
      ...withdrawals.slice(0, 3).map((row) => ({ id: str(row.id), type: "payout" as const, title: `Withdrawal ${str(row.status).replaceAll("_", " ")}`, campaign: str(row.request_ref), meta: `₹${money(row.amount)}`, time: dateText(row.created_at) })),
    ],
    clicks: clickRecords,
    conversions: conversionRecords,
    conversionTotals: { total: money(monthTotals.conversions), approved: money(monthTotals.approved), pending: reportByRange.month.rows.reduce((sum, row) => sum + money(row.pending), 0), rejected: reportByRange.month.rows.reduce((sum, row) => sum + money(row.rejected), 0) },
    leadBreakdown: leads.rows.filter((row) => money(row.leads) > 0).map((row) => ({ event: str(row.key, "conversion"), leads: money(row.leads), conversions: money(row.conversions), earnings: money(row.revenue) })),
    leadTotals: { total: money(leads.totals.leads) },
    postbackLogs: mappedLogs,
    postbackTotals: { total: mappedLogs.length, success: successCount, failed: mappedLogs.length - successCount, successRate: mappedLogs.length ? Math.round((successCount / mappedLogs.length) * 1000) / 10 : 0 },
    monthlyEarnings: [...monthlyMap].sort(([a], [b]) => a.localeCompare(b)).map(([month, earnings]) => ({ month: monthLabel(month), earnings })),
    pendingBreakdown: withdrawals.filter((row) => ["pending", "under_review", "approved", "processing"].includes(str(row.status))).map((row) => ({ reference: str(row.request_ref, row.id), amount: money(row.amount), status: str(row.status).replaceAll("_", " ") })),
    payoutPolicy: raw.payoutPolicy ?? null,
    loaded,
    loadedCore,
    invoices: withdrawals.map((row) => ({ id: str(row.request_ref), period: monthLabel(monthKey(row.created_at) ?? "—"), amount: money(row.amount), status: str(row.status).replaceAll("_", " ") })),
    profile: mappedProfile,
    profileRow: profile,
    notifications: [],
    settings: profile.settings && typeof profile.settings === "object" ? profile.settings : {},
    withdrawals: (withdrawals as WithdrawalRow[]).map(toRequest),
  };
}
