import { apiRequest } from "./api-client";
import { groupRows } from "./panel-performance";
import { dateRange } from "./publisher-api";
import type { AdminCampaign, AdminDataSnapshot, AdminPublisher, MeetingRow, PayoutRow, RangeKey, SeriesPoint } from "./admin-data";

/* eslint-disable @typescript-eslint/no-explicit-any */
type Row = Record<string, any>;
type Report = { totals: Row; rows: Row[] };
type CampaignResult = { items: Row[]; total: number };

const str = (value: unknown, fallback = "") => (value === null || value === undefined ? fallback : String(value));
const money = (value: unknown) => Number(value ?? 0) || 0;
const dayText = (value: unknown) => {
  const date = new Date(str(value));
  return Number.isFinite(date.getTime()) ? date.toLocaleDateString("en-IN") : "—";
};
const dateText = (value: unknown) => {
  const date = new Date(str(value));
  return Number.isFinite(date.getTime()) ? date.toLocaleString("en-IN") : "—";
};
const title = (value: unknown) => str(value).replaceAll("_", " ").replace(/\b\w/g, (letter) => letter.toUpperCase());
const adminGet = <T,>(path: string, query?: Record<string, string | number | boolean | null | undefined>) => apiRequest<T>(path, { scope: "admin", query });
const report = (range: RangeKey, groupBy = "day") => adminGet<Report>("/reports/summary", { ...dateRange(range), group_by: groupBy, limit: 200, page: 1 });
const series = (result: Report): SeriesPoint[] => result.rows.map((row) => ({ date: str(row.key, "—"), clicks: money(row.clicks), conversions: money(row.conversions), revenue: money(row.revenue), payout: money(row.revenue) }));
const category = (value: unknown): AdminCampaign["category"] => {
  const current = str(value);
  return ["Trading", "Investment", "Finance", "Insurance", "Crypto"].includes(current) ? (current as AdminCampaign["category"]) : "Finance";
};
const publisherStatus = (value: unknown): AdminPublisher["status"] => {
  if (value === "active") return "Active";
  if (value === "suspended") return "Suspended";
  if (value === "terminated") return "Terminated";
  return "Pending";
};
const payoutStatus = (value: unknown): PayoutRow["status"] => {
  if (value === "under_review") return "In Review";
  if (value === "approved") return "Approved";
  if (value === "processing") return "Processing";
  if (value === "paid") return "Paid";
  if (value === "rejected") return "Rejected";
  return "Pending";
};

export async function loadAdminData(): Promise<AdminDataSnapshot> {
  const ranges: RangeKey[] = ["today", "7d", "month", "last-month"];
  const [
    auth,
    dashboard,
    campaignResult,
    publisherRows,
    approvalRows,
    withdrawalRows,
    postbackRows,
    speed,
    meetingRows,
    webhookRows,
    webhookControlRows,
    webhookDeliveryRows,
    clickRows,
    conversionRows,
    leadReport,
    offerReport,
    publisherReport,
    ...reports
  ] = await Promise.all([
    adminGet<Row>("/auth/me"),
    adminGet<Row>("/admin/dashboard"),
    adminGet<CampaignResult>("/campaigns", { limit: 200, page: 1 }),
    adminGet<Row[]>("/admin/publishers", { limit: 200, page: 1 }),
    adminGet<Row[]>("/admin/approvals"),
    adminGet<Row[]>("/admin/withdrawals", { limit: 200, page: 1 }),
    adminGet<Row[]>("/admin/postback-logs", { limit: 200, page: 1 }),
    adminGet<Row>("/admin/postback-speed", { hours: 24 * 30 }),
    adminGet<Row[]>("/admin/meetings", { limit: 200, page: 1 }),
    adminGet<Row[]>("/admin/webhooks"),
    adminGet<Row>("/admin/webhooks/settings"),
    adminGet<Row[]>("/admin/webhooks/deliveries", { limit: 200, page: 1 }),
    adminGet<Row[]>("/reports/clicks", { limit: 200, page: 1 }),
    adminGet<Row[]>("/reports/conversions", { limit: 200, page: 1 }),
    adminGet<Report>("/reports/leads", { limit: 200, page: 1, group_by: "event" }),
    report("month", "offer"),
    report("month", "publisher"),
    ...ranges.map((range) => report(range)),
  ]);

  const reportByRange = Object.fromEntries(ranges.map((range, index) => [range, reports[index] ?? { totals: {}, rows: [] }])) as Record<RangeKey, Report>;
  const offerStats = new Map(offerReport.rows.map((row) => [str(row.key), row]));
  const publisherStats = new Map(publisherReport.rows.map((row) => [str(row.key), row]));
  const rawCampaignById = new Map(campaignResult.items.map((row) => [str(row.id), row]));

  const publishers: AdminPublisher[] = publisherRows.map((row) => {
    const stats = publisherStats.get(str(row.id));
    return {
      id: str(row.id),
      name: str(row.full_name, row.email ?? "—"),
      company: str(row.company_name, "—"),
      email: str(row.email),
      status: publisherStatus(row.account_status),
      tier: "Not assigned",
      geo: str(row.country, "—"),
      traffic: Array.isArray(row.traffic_sources) ? row.traffic_sources.join(", ") || "—" : "—",
      joined: dayText(row.created_at),
      campaigns: 0,
      clicks: money(stats?.clicks),
      conversions: money(stats?.conversions),
      revenue: money(stats?.revenue),
      payoutDue: money(row.wallet?.balance) + money(row.wallet?.on_hold),
      approvalRate: 0,
      kyc: "Not provided",
      lastActive: dateText(row.updated_at),
    };
  });
  const publisherById = new Map(publishers.map((publisher) => [publisher.id, publisher]));

  const campaigns: AdminCampaign[] = campaignResult.items.map((row) => {
    const stats = offerStats.get(str(row.id));
    return {
      id: str(row.id),
      slug: str(row.slug),
      name: str(row.title),
      advertiser: str(row.advertiser_id, "—"),
      category: category(row.category),
      model: ["CPL", "CPA", "CPI", "CPC"].includes(str(row.payout_type)) ? row.payout_type : "CPA",
      revenuePerConv: 0,
      publisherPayout: money(row.payout),
      status: str(row.status) === "Active" ? "Active" : str(row.status) === "Paused" ? "Paused" : "Pending",
      geo: Array.isArray(row.allowed_countries) && row.allowed_countries.length ? row.allowed_countries.join(", ") : "Global",
      dailyCap: money(row.daily_cap),
      publishers: 0,
      clicks: money(stats?.clicks),
      conversions: money(stats?.conversions),
      revenue: money(stats?.revenue),
      createdAt: dayText(row.created_at),
    };
  });
  const campaignById = new Map(campaigns.map((campaign) => [campaign.id, campaign]));

  const payouts: PayoutRow[] = withdrawalRows.map((row) => ({
    id: str(row.id),
    publisher: publisherById.get(str(row.user_id))?.name ?? str(row.user_id),
    publisherId: str(row.user_id),
    amount: money(row.amount),
    method: str(row.payment_method),
    requestedAt: dayText(row.created_at),
    ...(row.status === "paid" ? { paidAt: dayText(row.updated_at) } : {}),
    status: payoutStatus(row.status),
    reference: str(row.request_ref),
    period: dayText(row.created_at),
  }));
  const pendingPayouts = payouts.filter((row) => !["Paid", "Failed", "Rejected"].includes(row.status));
  const paidPayouts = payouts.filter((row) => row.status === "Paid");

  const meetings: MeetingRow[] = meetingRows.map((row) => ({
    id: str(row.meeting_ref),
    apiId: str(row.id),
    name: str(row.full_name),
    email: str(row.email),
    company: str(row.company, "—"),
    date: str(row.meeting_date),
    time: str(row.meeting_time),
    timezone: str(row.timezone),
    duration: money(row.duration) || 30,
    topic: str(row.purpose ?? row.meeting_type, "—"),
    status: row.status === "completed" ? "Completed" : row.status === "cancelled" ? "Cancelled" : row.status === "rescheduled" ? "Rescheduled" : "Confirmed",
  }));

  const convertedClicks = new Set(conversionRows.map((row) => str(row.click_id)));
  const clicks = clickRows.map((row) => {
    const campaign = rawCampaignById.get(str(row.offer_id));
    return {
      id: str(row.id),
      publisher: publisherById.get(str(row.publisher_id))?.name ?? str(row.publisher_id),
      campaign: str(campaign?.title, str(row.offer_id)),
      advertiser: str(campaign?.advertiser_id, "—"),
      device: /Android|iPhone|iPad|Mobile/i.test(str(row.user_agent)) ? "Mobile" : "Desktop",
      os: "—",
      geo: str(row.country, "—"),
      ip: str(row.ip, "—"),
      sub1: str(row.sub1),
      timestamp: dateText(row.created_at),
      converted: convertedClicks.has(str(row.id)),
    };
  });
  const conversions = conversionRows.map((row) => {
    const campaign = rawCampaignById.get(str(row.offer_id));
    return {
      id: str(row.id),
      clickId: str(row.click_id),
      publisher: publisherById.get(str(row.publisher_id))?.name ?? str(row.publisher_id),
      campaign: str(row.offer_title, campaign?.title ?? str(row.offer_id)),
      advertiser: str(campaign?.advertiser_id, "—"),
      status: row.status === "approved" ? "Approved" as const : row.status === "rejected" ? "Rejected" as const : "Pending" as const,
      revenue: 0,
      payout: money(row.payout),
      geo: str(row.country, "—"),
      timestamp: dateText(row.created_at),
    };
  });

  const overall = speed.overall ?? {};
  const postbackLogs = postbackRows.map((row) => ({
    id: str(row.id),
    publisher: publisherById.get(str(row.publisher_id))?.name ?? str(row.publisher_id, "—"),
    campaign: "—",
    event: str(row.event),
    status: money(row.response_status),
    ok: row.status === "success",
    latencyMs: money(row.duration_ms),
    attempt: 0,
    timestamp: dateText(row.created_at),
    response: str(row.response_body ?? row.status),
  }));

  const webhookById = new Map(webhookRows.map((row) => [str(row.id), row]));
  const deliveriesByEndpoint = groupRows(webhookDeliveryRows, (row) => str(row.endpoint_id));
  const recentWebhookDeliveryRows = webhookDeliveryRows.filter((row) => Date.now() - new Date(str(row.created_at)).getTime() <= 86400000);
  const recentByEvent = groupRows(recentWebhookDeliveryRows, (row) => str(row.event));
  const deliveryLogs = webhookDeliveryRows.map((row) => ({
    id: str(row.id),
    endpoint: str(webhookById.get(str(row.endpoint_id))?.name, str(row.endpoint_id)),
    event: str(row.event),
    status: money(row.response_status),
    ok: row.status === "completed" && money(row.response_status) >= 200 && money(row.response_status) < 300,
    latencyMs: money(row.duration_ms),
    attempt: money(row.attempts),
    timestamp: dateText(row.created_at),
  }));
  const webhookEndpoints = webhookRows.map((row) => {
    const attempts = deliveriesByEndpoint.get(str(row.id)) ?? [];
    const delivered = attempts.filter((delivery) => delivery.status === "completed" && money(delivery.response_status) >= 200 && money(delivery.response_status) < 300).length;
    return {
      id: str(row.id),
      label: str(row.name),
      url: str(row.url),
      events: Array.isArray(row.events) ? row.events.length : 0,
      status: row.is_active ? "Live" as const : "Paused" as const,
      successRate: attempts.length ? Math.round(delivered / attempts.length * 1000) / 10 : 0,
      lastDelivery: attempts.length ? dateText(attempts[0]?.created_at) : "—",
      createdAt: dayText(row.created_at),
    };
  });
  const eventMap = new Map<string, { subscribers: number; enabled: boolean }>(
    (Array.isArray(webhookControlRows.events) ? webhookControlRows.events : []).map((event: Row) => [str(event.key), { subscribers: 0, enabled: Boolean(event.enabled) }]),
  );
  for (const webhook of webhookRows) {
    for (const event of Array.isArray(webhook.events) ? webhook.events : []) {
      const current = eventMap.get(str(event)) ?? { subscribers: 0, enabled: false };
      current.subscribers += 1;
      eventMap.set(str(event), current);
    }
  }
  const webhookEvents = [...eventMap].map(([key, value]) => ({
    key,
    label: title(key),
    description: `Configured webhook event: ${key}`,
    ...value,
    volume24h: recentByEvent.get(key)?.length ?? 0,
  }));
  const webhookDelivered = recentWebhookDeliveryRows.filter((row) => row.status === "completed" && money(row.response_status) >= 200 && money(row.response_status) < 300).length;
  const webhookLatencies = deliveryLogs.map((row) => row.latencyMs).filter((value) => value > 0);

  const monthTotals = reportByRange.month.totals;
  const approved = reportByRange.month.rows.reduce((sum, row) => sum + money(row.approved), 0);
  const paidAmount = paidPayouts.reduce((sum, row) => sum + row.amount, 0);
  const pendingAmount = pendingPayouts.reduce((sum, row) => sum + row.amount, 0);
  const totals = {
    totalRevenue: money(monthTotals.revenue),
    totalPaid: paidAmount,
    netEarning: 0,
    pendingPayout: pendingAmount,
    publishers: money(dashboard.publishers) || publishers.length,
    activePublishers: publishers.filter((row) => row.status === "Active").length,
    pendingPublishers: money(dashboard.pending_publishers),
    suspendedPublishers: publishers.filter((row) => row.status === "Suspended").length,
    campaigns: campaignResult.total,
    activeCampaigns: money(dashboard.active_campaigns),
    approvalRequests: approvalRows.filter((row) => row.status === "pending").length,
    monthlyClicks: money(monthTotals.clicks),
    uniqueClicks: reportByRange.month.rows.reduce((sum, row) => sum + money(row.unique_clicks), 0),
    conversions: money(monthTotals.conversions),
    leads: money(leadReport.totals.leads),
    approvalRate: money(monthTotals.conversions) ? Math.round((approved / money(monthTotals.conversions)) * 1000) / 10 : 0,
    mobileShare: 0,
    desktopShare: 0,
    epc: money(monthTotals.epc),
    nextPayoutDate: "—",
  };

  const methodTotals = new Map<string, number>();
  for (const row of paidPayouts) methodTotals.set(row.method, (methodTotals.get(row.method) ?? 0) + row.amount);
  const paidByMethod = [...methodTotals].map(([method, amount]) => ({ method, amount, share: paidAmount ? Math.round((amount / paidAmount) * 100) : 0 }));
  const revenueByAdvertiser = campaigns.filter((campaign) => campaign.revenue > 0).map((campaign) => ({ advertiser: campaign.advertiser, revenue: campaign.revenue, conversions: campaign.conversions, share: totals.totalRevenue ? Math.round((campaign.revenue / totals.totalRevenue) * 100) : 0 }));
  const monthlyFinance = ranges.slice(2).reverse().map((range) => ({ month: range === "month" ? "This month" : "Last month", revenue: money(reportByRange[range].totals.revenue), paid: range === "month" ? paidAmount : 0 }));

  const profile = auth.profile ?? {};
  const settingsGroups = Array.isArray(profile.settings?.adminGroups) ? profile.settings.adminGroups : [];

  return {
    totals,
    series: { today: series(reportByRange.today), "7d": series(reportByRange["7d"]), month: series(reportByRange.month), "last-month": series(reportByRange["last-month"]) },
    publishers,
    campaigns,
    approvals: approvalRows.map((row) => ({ id: str(row.id), publisher: str(row.publisher?.full_name, row.publisher?.email ?? "—"), publisherId: str(row.publisher_id), campaign: str(row.campaign?.title, row.campaign?.slug ?? "—"), traffic: "—", geo: "—", requestedAt: dateText(row.created_at), monthlyVolume: "—", note: str(row.note), status: str(row.status, "pending") })),
    clicks,
    conversions,
    leads: [],
    postbackLogs,
    postbackTotals: { fired: money(overall.total), delivered: money(overall.success), failed: money(overall.total) - money(overall.success), avgLatency: money(overall.avg_ms), successRate: money(overall.total) ? Math.round((money(overall.success) / money(overall.total)) * 1000) / 10 : 0 },
    webhookEndpoints,
    webhookEvents,
    deliveryLogs,
    webhookTotals: {
      endpoints: webhookEndpoints.length,
      events: webhookEvents.length,
      delivered24h: webhookDelivered,
      failed24h: recentWebhookDeliveryRows.length - webhookDelivered,
      successRate: recentWebhookDeliveryRows.length ? Math.round(webhookDelivered / recentWebhookDeliveryRows.length * 1000) / 10 : 0,
      avgLatency: webhookLatencies.length ? Math.round(webhookLatencies.reduce((sum, value) => sum + value, 0) / webhookLatencies.length) : 0,
    },
    monthlyFinance,
    revenueByAdvertiser,
    paidByMethod,
    pendingPayouts,
    paidPayouts,
    paymentHistory: payouts,
    paymentTotals: { pendingAmount, pendingCount: pendingPayouts.length, paidAmount, paidCount: paidPayouts.length, failedCount: payouts.filter((row) => row.status === "Rejected" || row.status === "Failed").length, avgTicket: paidPayouts.length ? Math.round(paidAmount / paidPayouts.length) : 0 },
    meetings,
    activity: [],
    profile: { name: str(profile.full_name), role: str(auth.user?.role), email: str(profile.email ?? auth.user?.email), phone: str(profile.mobile), company: str(profile.company_name), location: [profile.city, profile.country].filter(Boolean).join(", "), timezone: str(profile.settings?.timezone), joined: dayText(profile.created_at), lastLogin: "—", twoFactor: false },
    settingsGroups,
    accountSettings: profile.settings ?? {},
  };
}
