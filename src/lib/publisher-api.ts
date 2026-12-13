import { apiRequest } from "./api-client";
import { groupRows } from "./panel-performance";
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

function device(row: Row): ClickRecord["device"] {
  const agent = str(row.user_agent);
  if (!agent) return "Desktop";
  return /Android|iPhone|iPad|Mobile/i.test(agent) ? "Mobile" : "Desktop";
}

function campaignCategory(value: unknown): CampaignCategory {
  const category = str(value);
  return ["Trading", "Investment", "Finance", "Insurance", "Crypto"].includes(category)
    ? (category as CampaignCategory)
    : "Finance";
}

export async function loadPublisherData(): Promise<PublisherDataSnapshot> {
  const ranges: RangeKey[] = ["today", "7d", "month", "last-month"];
  const [
    profile,
    campaignResult,
    walletResult,
    withdrawals,
    postbacks,
    postbackLogs,
    whitelist,
    clicks,
    conversions,
    leads,
    offerReport,
    ...reports
  ] = await Promise.all([
    apiRequest<Row>("/publishers/me"),
    apiRequest<CampaignResult>("/publishers/me/campaigns", { query: { limit: 200, page: 1 } }),
    apiRequest<Row>("/publishers/me/wallet"),
    apiRequest<Row[]>("/withdrawals", { query: { limit: 200, page: 1 } }),
    apiRequest<Row[]>("/publishers/me/postbacks"),
    apiRequest<Row[]>("/publishers/me/postback-logs"),
    apiRequest<Row>("/publishers/me/ip-whitelist"),
    apiRequest<Row[]>("/reports/clicks", { query: { limit: 200, page: 1 } }),
    apiRequest<Row[]>("/reports/conversions", { query: { limit: 200, page: 1 } }),
    apiRequest<Report>("/reports/leads", { query: { limit: 200, page: 1, group_by: "event" } }),
    report("month", "offer"),
    ...ranges.map((range) => report(range)),
  ]);

  const reportByRange = Object.fromEntries(ranges.map((range, index) => {
    const result = reports[index];
    if (!result) throw new Error("Could not load your reports. Please try again.");
    return [range, result];
  })) as Record<RangeKey, Report>;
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
      category: campaignCategory(row.category),
      payout: money(row.payout),
      epc: money(stats?.epc),
      cr: money(row.conversion_rate),
      geo: countries.length ? countries.join(", ") : "Global",
      devices: "All devices",
      status: row.status === "Active" ? "Active" : "Paused",
      approvalRate: money(row.approval_rate),
      avgConversionDays: 0,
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

  const clickRecords: ClickRecord[] = clicks.map((row) => ({
    id: str(row.id),
    time: timeText(row.created_at),
    timestamp: dateText(row.created_at),
    date: dayText(row.created_at),
    campaign: str(rawCampaigns.get(str(row.offer_id))?.title, str(row.offer_id)),
    offerId: str(row.offer_id),
    device: device(row),
    os: "—",
    browser: "—",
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
    device: "Desktop",
    os: "—",
    browser: "—",
    geo: str(row.country, "—"),
    ip: "—",
    sub1: str(row.sub1),
    ...subIds(row),
  }));

  const mappedLogs = postbackLogs.map((row) => {
    const postback = postbackById.get(str(row.postback_id));
    const campaign = campaignById.get(str(postback?.campaign_id));
    return {
      id: str(row.id),
      requestId: str(row.id),
      time: dateText(row.created_at),
      campaign: campaign?.name ?? "All campaigns",
      event: str(row.event, "conversion") as "conversion" | "approved" | "rejected" | "reversal",
      status: money(row.response_status),
      ok: row.status === "success",
      response: str(row.response_body ?? row.status),
      latencyMs: money(row.duration_ms),
      url: str(row.request_url),
    };
  });
  const logsByCampaign = groupRows(postbackLogs, (row) => str(postbackById.get(str(row.postback_id))?.campaign_id));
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
    nextPayoutDate: "—",
    uniqueClicks: reportByRange.month.rows.reduce((sum, row) => sum + money(row.unique_clicks), 0),
    mobileShare: 0,
    desktopShare: 0,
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
  const monthlyMap = new Map<string, number>();
  for (const point of [...series(reportByRange["last-month"]), ...series(reportByRange.month)]) {
    const date = new Date(point.date);
    if (!Number.isFinite(date.getTime())) continue;
    const key = date.toLocaleDateString("en-IN", { month: "short", year: "numeric" });
    monthlyMap.set(key, (monthlyMap.get(key) ?? 0) + point.earnings);
  }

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
    leads: [],
    leadTotals: { total: money(leads.totals.leads), qualified: 0, pending: 0, rejected: 0 },
    postbackLogs: mappedLogs,
    postbackTotals: { total: mappedLogs.length, success: successCount, failed: mappedLogs.length - successCount, successRate: mappedLogs.length ? Math.round((successCount / mappedLogs.length) * 1000) / 10 : 0 },
    ips: (Array.isArray(whitelist.ip_whitelist) ? whitelist.ip_whitelist : []).map((ip: unknown, index: number) => ({ id: `IP-${index + 1}`, ip: str(ip), label: "Whitelisted IP", active: true })),
    monthlyEarnings: [...monthlyMap].map(([month, earnings]) => ({ month, earnings })),
    pendingBreakdown: campaigns.filter((campaign) => campaign.revenue > 0).map((campaign) => ({ campaign: campaign.name, amount: campaign.revenue })),
    invoices: withdrawals.map((row) => ({ id: str(row.request_ref), period: dayText(row.created_at), amount: money(row.amount), status: row.status === "paid" ? "Paid" : "Pending" })),
    profile: mappedProfile,
    notifications: [],
  };
}
