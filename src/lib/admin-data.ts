import { API_BASE_URL } from "./api-client";

export { inr, num } from "./format";

export const GEOS = ["India", "UAE", "Singapore", "United Kingdom", "Indonesia", "Malaysia"] as const;
export const DEVICES = ["Mobile", "Desktop", "Tablet"] as const;
export const CATEGORIES = ["Trading", "Investment", "Finance", "Insurance", "Crypto"] as const;
export const MODELS = ["CPL", "CPA", "CPI", "CPC", "CPS"] as const;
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
  campaigns: number;
  clicks: number;
  conversions: number;
  revenue: number;
  payoutDue: number;
  approvalRate: number;
  kyc: "Verified" | "In Review" | "Rejected" | "Not provided";
  lastActive: string;
};
export let PUBLISHERS: AdminPublisher[] = [];
export const publishersByStatus = (status: PublisherStatus) => PUBLISHERS.filter((p) => p.status === status);

export type CampaignStatus = "Active" | "Paused" | "Pending" | "Ended";
export type AdminCampaign = {
  id: string;
  slug: string;
  name: string;
  advertiser: string;
  category: (typeof CATEGORIES)[number];
  model: (typeof MODELS)[number];
  revenuePerConv: number;
  publisherPayout: number;
  status: CampaignStatus;
  geo: string;
  dailyCap: number;
  publishers: number;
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
  revenue: number;
  payout: number;
  geo: string;
  timestamp: string;
};
export let CONVERSION_ROWS: ConversionRow[] = [];

export type LeadRow = {
  id: string;
  name: string;
  phone: string;
  publisher: string;
  campaign: string;
  status: "Qualified" | "Pending" | "Rejected" | "Duplicate";
  score: number;
  geo: string;
  timestamp: string;
};
export let LEAD_ROWS: LeadRow[] = [];

export const GLOBAL_POSTBACK_URL = `${API_BASE_URL}/track/postback?click_id={click_id}&event={event}&payout={payout}&status={status}`;
export const POSTBACK_MACROS = [
  { macro: "{click_id}", description: "Unique CrosX click identifier" },
  { macro: "{event}", description: "Conversion event name fired by the advertiser" },
  { macro: "{payout}", description: "Publisher payout for the conversion" },
  { macro: "{status}", description: "approved / pending / rejected" },
  { macro: "{txn_id}", description: "Advertiser transaction reference" },
];
export type PostbackLogRow = {
  id: string;
  publisher: string;
  campaign: string;
  event: string;
  status: number;
  ok: boolean;
  latencyMs: number;
  attempt: number;
  timestamp: string;
  response: string;
};
export let POSTBACK_LOG_ROWS: PostbackLogRow[] = [];
export let POSTBACK_TOTALS = { fired: 0, delivered: 0, failed: 0, avgLatency: 0, successRate: 0 };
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
export type DeliveryLogRow = { id: string; endpoint: string; event: string; status: number; ok: boolean; latencyMs: number; attempt: number; timestamp: string };
export let DELIVERY_LOGS: DeliveryLogRow[] = [];
export let WEBHOOK_TOTALS = { endpoints: 0, events: 0, delivered24h: 0, failed24h: 0, successRate: 0, avgLatency: 0 };

export let MONTHLY_FINANCE: Array<{ month: string; revenue: number; paid: number }> = [];
export let REVENUE_BY_ADVERTISER: Array<{ advertiser: string; revenue: number; conversions: number; share: number }> = [];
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
export let PAYMENT_TOTALS = { pendingAmount: 0, pendingCount: 0, paidAmount: 0, paidCount: 0, failedCount: 0, avgTicket: 0 };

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
  leads: LeadRow[];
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
  LEAD_ROWS = data.leads;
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
