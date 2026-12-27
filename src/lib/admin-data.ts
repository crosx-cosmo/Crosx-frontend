import { API_BASE_URL } from "./api-client";
import { PUBLISHER_SUB_PARAMETERS } from "./crosx-parameters";

export { inr, num } from "./format";

export const GEOS = ["India", "UAE", "Singapore", "United Kingdom", "Indonesia", "Malaysia"] as const;
export const DEVICES = ["Mobile", "Desktop", "Tablet"] as const;
export const CATEGORIES = ["Trading", "Investment", "Finance", "Insurance", "Crypto"] as const;
import { PAYOUT_MODELS } from "./campaign-contract";
export const MODELS = PAYOUT_MODELS;
export const TRAFFIC = ["Meta Ads", "Google Ads", "SEO", "Email", "Push", "Native"] as const;
export let ADVERTISERS: string[] = [];

export type AdminTotals = {
  totalRevenue: number;
  totalPaid: number;
  netEarning: number;
  pendingPayout: number;
  publishers: number;
  activePublishers: number;
  pendingPublishers: number;
  suspendedPublishers: number;
  campaigns: number;
  activeCampaigns: number;
  approvalRequests: number;
  monthlyClicks: number;
  uniqueClicks: number;
  conversions: number;
  leads: number;
  approvalRate: number;
  mobileShare: number;
  desktopShare: number;
  epc: number;
  nextPayoutDate: string;
};
export let ADMIN_TOTALS: AdminTotals = {
  totalRevenue: 0,
  totalPaid: 0,
  netEarning: 0,
  pendingPayout: 0,
  publishers: 0,
  activePublishers: 0,
  pendingPublishers: 0,
  suspendedPublishers: 0,
  campaigns: 0,
  activeCampaigns: 0,
  approvalRequests: 0,
  monthlyClicks: 0,
  uniqueClicks: 0,
  conversions: 0,
  leads: 0,
  approvalRate: 0,
  mobileShare: 0,
  desktopShare: 0,
  epc: 0,
  nextPayoutDate: "—",
};

export type SeriesPoint = { date: string; clicks: number; conversions: number; revenue: number; payout: number };
export type RangeKey = "today" | "7d" | "month" | "last-month";
export const RANGE_OPTIONS: { key: RangeKey; label: string; caption: string }[] = [
  { key: "today", label: "Today", caption: "Current calendar day" },
  { key: "7d", label: "Last 7 Days", caption: "Last seven calendar days" },
  { key: "month", label: "This Month", caption: "Current calendar month" },
  { key: "last-month", label: "Last Month", caption: "Previous calendar month" },
];
export let TODAY_SERIES: SeriesPoint[] = [];
export let WEEK_SERIES: SeriesPoint[] = [];
export let MONTH_SERIES: SeriesPoint[] = [];
export let LAST_MONTH_SERIES: SeriesPoint[] = [];
export function seriesFor(range: RangeKey): SeriesPoint[] {
  if (range === "today") return TODAY_SERIES;
  if (range === "month") return MONTH_SERIES;
  if (range === "last-month") return LAST_MONTH_SERIES;
  return WEEK_SERIES;
}

export type PublisherStatus = "Active" | "Pending" | "Suspended" | "Terminated";
export type AdminPublisher = {
  id: string;
  name: string;
  company: string;
  email: string;
  status: PublisherStatus;
  tier: "Growth Partner" | "Elite Partner" | "Starter" | "Not assigned";
  geo: string;
  traffic: string;
  joined: string;
  campaigns: number | null;
  clicks: number;
  conversions: number;
  revenue: number;
  payoutDue: number;
  approvalRate: number | null;
  kyc: "Verified" | "In Review" | "Rejected" | "Not provided";
  lastActive: string;
};
export let PUBLISHERS: AdminPublisher[] = [];
export const publishersByStatus = (status: PublisherStatus) => PUBLISHERS.filter((p) => p.status === status);

export type CampaignStatus = "Active" | "Paused" | "Pending" | "Ended";
export type AdminCampaign = {
  id: string;
  /** Short number publishers see in tracking links; null until the server assigns one. */
  offerNumber: string | null;
  slug: string;
  name: string;
  advertiser: string;
  category: string;
  model: string;
  revenuePerConv: number | null;
  publisherPayout: number;
  status: CampaignStatus;
  geo: string;
  dailyCap: number;
  publishers: number | null;
  clicks: number;
  conversions: number;
  revenue: number;
  createdAt: string;
};
export let CAMPAIGNS: AdminCampaign[] = [];

export type ApprovalRequest = {
  id: string;
  publisher: string;
  publisherId: string;
  campaign: string;
  traffic: string;
  geo: string;
  requestedAt: string;
  monthlyVolume: string;
  note: string;
  status?: string;
};
export let APPROVAL_REQUESTS: ApprovalRequest[] = [];

export type ClickRow = {
  id: string;
  publisher: string;
  campaign: string;
  advertiser: string;
  device: string;
  os: string;
  geo: string;
  ip: string;
  sub1: string;
  timestamp: string;
  converted: boolean;
};
export let CLICK_ROWS: ClickRow[] = [];

export type ConversionRow = {
  id: string;
  clickId: string;
  publisher: string;
  campaign: string;
  advertiser: string;
  status: "Approved" | "Pending" | "Rejected";
  revenue: number | null;
  payout: number;
  geo: string;
  timestamp: string;
};
export let CONVERSION_ROWS: ConversionRow[] = [];

export type LeadAggregate = { event: string; leads: number; conversions: number; approved: number; pending: number; rejected: number };
export let LEAD_BREAKDOWN: LeadAggregate[] = [];

/** Only what matching needs: the CrosX click ID resolves campaign, publisher and sub values on its own. */
export const GLOBAL_POSTBACK_URL = `${API_BASE_URL}/track/postback?c={c}&event={event}&secret={secret}`;
export const POSTBACK_MACROS: { macro: string; description: string; required: boolean }[] = [
  { macro: "{c}", description: "CrosX click ID sent to the advertiser on the click. Everything is matched from it.", required: true },
  { macro: "{event}", description: "Conversion event name fired by the advertiser", required: true },
  { macro: "{secret}", description: "Advertiser security token; keep this placeholder in the shared URL. Whitelisted server IPs are not asked for it.", required: true },
  ...PUBLISHER_SUB_PARAMETERS.map(({ macro, label }) => ({
    macro, description: `Publisher ${label} value, only if the advertiser returns it`, required: false,
  })),
  { macro: "{status}", description: "Only for advertisers that report a status (approved / pending / rejected). Left out, CrosX records the conversion as approved.", required: false },
  { macro: "{payout}", description: "Only when the advertiser reports its own amount; otherwise the campaign payout applies", required: false },
  { macro: "{txn_id}", description: "Advertiser transaction reference, if they have one", required: false },
];
export type PostbackLogRow = {
  id: string;
  publisher: string;
  campaign: string;
  event: string;
  status: number;
  ok: boolean;
  latencyMs: number | null;
  timestamp: string;
  response: string;
};
export let POSTBACK_LOG_ROWS: PostbackLogRow[] = [];
export let POSTBACK_TOTALS: { fired: number; delivered: number; failed: number; avgLatency: number | null; successRate: number } = { fired: 0, delivered: 0, failed: 0, avgLatency: null, successRate: 0 };
export const API_ENDPOINTS = [
  { method: "GET", path: "/api/v1/campaigns", description: "List campaigns" },
  { method: "POST", path: "/api/v1/admin/campaigns", description: "Create a campaign" },
  { method: "GET", path: "/api/v1/admin/publishers", description: "List publishers and statuses" },
  { method: "PATCH", path: "/api/v1/admin/publishers/:id/status", description: "Change publisher status" },
  { method: "GET", path: "/api/v1/reports/conversions", description: "Conversion feed with filters" },
  { method: "POST", path: "/api/v1/publishers/me/postbacks/:id/test", description: "Fire a test postback" },
];

export type WebhookEndpoint = {
  id: string;
  label: string;
  url: string;
  events: number;
  status: "Live" | "Paused" | "Failing";
  successRate: number;
  lastDelivery: string;
  createdAt: string;
};
export let WEBHOOK_ENDPOINTS: WebhookEndpoint[] = [];
export type WebhookEvent = { key: string; label: string; description: string; subscribers: number; volume24h: number; enabled: boolean };
export let WEBHOOK_EVENTS: WebhookEvent[] = [];
export type DeliveryLogRow = { id: string; endpoint: string; event: string; status: number; ok: boolean; latencyMs: number | null; attempt: number; timestamp: string };
export let DELIVERY_LOGS: DeliveryLogRow[] = [];
export let WEBHOOK_TOTALS: { endpoints: number; events: number; delivered24h: number; failed24h: number; successRate: number; avgLatency: number | null } = { endpoints: 0, events: 0, delivered24h: 0, failed24h: 0, successRate: 0, avgLatency: null };

export let MONTHLY_FINANCE: Array<{ month: string; revenue: number; paid: number }> = [];
export let REVENUE_BY_ADVERTISER: Array<{ campaign: string; advertiser: string; revenue: number; conversions: number; share: number }> = [];
export let PAID_BY_METHOD: Array<{ method: string; amount: number; share: number }> = [];

export type PayoutRow = {
  id: string;
  publisher: string;
  publisherId: string;
  amount: number;
  method: string;
  requestedAt: string;
  paidAt?: string;
  status: "Pending" | "In Review" | "Approved" | "Processing" | "Paid" | "Failed" | "Rejected";
  reference: string;
  period: string;
};
export let PENDING_PAYOUTS: PayoutRow[] = [];
export let PAID_PAYOUTS: PayoutRow[] = [];
export let PAYMENT_HISTORY: PayoutRow[] = [];
export let PAYMENT_TOTALS = { pendingAmount: 0, pendingCount: 0, paidAmount: 0, paidCount: 0, paidPublishers: 0, failedCount: 0, avgTicket: 0 };

export type MeetingRow = {
  id: string;
  apiId: string;
  name: string;
  email: string;
  company: string;
  date: string;
  time: string;
  timezone: string;
  duration: number;
  topic: string;
  status: "Confirmed" | "Completed" | "Cancelled" | "Rescheduled";
};
export let MEETINGS: MeetingRow[] = [];

export type AdminActivity = { id: string; kind: "publisher" | "campaign" | "payout" | "postback" | "meeting"; title: string; meta: string; time: string };
export let RECENT_ACTIVITY: AdminActivity[] = [];
export let ADMIN_NOTIFICATIONS: Array<{ id: string; title: string; body: string; time: string; read: boolean }> = [];

export let ADMIN_PROFILE = { name: "", role: "", email: "", phone: "", company: "", location: "", timezone: "", joined: "—", lastLogin: "—", twoFactor: false };
export let ADMIN_TEAM: Array<{ name: string; role: string; email: string; status: string }> = [];
export let ADMIN_SETTINGS_GROUPS: Array<{ title: string; items: Array<{ key: string; label: string; value: boolean }> }> = [];
export let ADMIN_ACCOUNT_SETTINGS: Record<string, unknown> = {};

export type AdminDataSnapshot = {
  totals: AdminTotals;
  series: Record<RangeKey, SeriesPoint[]>;
  publishers: AdminPublisher[];
  campaigns: AdminCampaign[];
  approvals: ApprovalRequest[];
  clicks: ClickRow[];
  conversions: ConversionRow[];
  leads: LeadAggregate[];
  postbackLogs: PostbackLogRow[];
  postbackTotals: typeof POSTBACK_TOTALS;
  webhookEndpoints: WebhookEndpoint[];
  webhookEvents: WebhookEvent[];
  deliveryLogs: DeliveryLogRow[];
  webhookTotals: typeof WEBHOOK_TOTALS;
  monthlyFinance: typeof MONTHLY_FINANCE;
  revenueByAdvertiser: typeof REVENUE_BY_ADVERTISER;
  paidByMethod: typeof PAID_BY_METHOD;
  pendingPayouts: PayoutRow[];
  paidPayouts: PayoutRow[];
  paymentHistory: PayoutRow[];
  paymentTotals: typeof PAYMENT_TOTALS;
  meetings: MeetingRow[];
  activity: AdminActivity[];
  profile: typeof ADMIN_PROFILE;
  settingsGroups: typeof ADMIN_SETTINGS_GROUPS;
  accountSettings: Record<string, unknown>;
  loadedSections: Array<"reports" | "postbacks" | "meetings" | "webhooks">;
  loadedCore: Array<"account" | "summary" | "campaigns" | "publishers" | "approvals" | "withdrawals">;
};

export function hydrateAdminData(data: AdminDataSnapshot) {
  ADMIN_TOTALS = data.totals;
  TODAY_SERIES = data.series.today;
  WEEK_SERIES = data.series["7d"];
  MONTH_SERIES = data.series.month;
  LAST_MONTH_SERIES = data.series["last-month"];
  PUBLISHERS = data.publishers;
  CAMPAIGNS = data.campaigns;
  ADVERTISERS = [...new Set(data.campaigns.map((c) => c.advertiser).filter(Boolean))];
  APPROVAL_REQUESTS = data.approvals;
  CLICK_ROWS = data.clicks;
  CONVERSION_ROWS = data.conversions;
  LEAD_BREAKDOWN = data.leads;
  POSTBACK_LOG_ROWS = data.postbackLogs;
  POSTBACK_TOTALS = data.postbackTotals;
  WEBHOOK_ENDPOINTS = data.webhookEndpoints;
  WEBHOOK_EVENTS = data.webhookEvents;
  DELIVERY_LOGS = data.deliveryLogs;
  WEBHOOK_TOTALS = data.webhookTotals;
  MONTHLY_FINANCE = data.monthlyFinance;
  REVENUE_BY_ADVERTISER = data.revenueByAdvertiser;
  PAID_BY_METHOD = data.paidByMethod;
  PENDING_PAYOUTS = data.pendingPayouts;
  PAID_PAYOUTS = data.paidPayouts;
  PAYMENT_HISTORY = data.paymentHistory;
  PAYMENT_TOTALS = data.paymentTotals;
  MEETINGS = data.meetings;
  RECENT_ACTIVITY = data.activity;
  ADMIN_PROFILE = data.profile;
  ADMIN_SETTINGS_GROUPS = data.settingsGroups;
  ADMIN_ACCOUNT_SETTINGS = data.accountSettings;
  ADMIN_NOTIFICATIONS = [];
  ADMIN_TEAM = [];
}
