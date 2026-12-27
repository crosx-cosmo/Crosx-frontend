import { API_BASE_URL } from "./api-client";
import type { PayoutPolicy } from "./panel-api";

/** Publisher DTOs consumed by the existing dashboard UI. Values come from the Express API. */
export type CampaignCategory = string;

export type Campaign = {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  offerNumber?: number;
  deductionRatio?: number | null;
  logoUrl?: string;
  category: CampaignCategory;
  payout: number;
  epc: number;
  cr: number;
  geo: string;
  devices: string;
  status: "Active" | "Paused";
  approvalRate: number;
  avgConversionDays: number | string;
  description: string;
  allowed: string[];
  disallowed: string[];
  clicks: number;
  conversions: number;
  revenue: number;
  share: number;
  joined: boolean;
  landingPages: string[];
  linkCode: string;
  events?: Array<{
    id: string;
    name: string;
    slug: string;
    payout: number;
    status: "Active" | "Paused";
    description: string;
  }>;
  postbackLogs?: Array<{
    id: string;
    event: string;
    clickId: string;
    ok: boolean;
    status: number;
    time: string;
  }>;
};

export let CAMPAIGNS: Campaign[] = [];
export const CATEGORIES = ["All", "Finance", "Trading", "Insurance", "Crypto"] as const;
export let TOTAL_CAMPAIGNS_AVAILABLE = 0;

export type SeriesPoint = { day: string; date: string; clicks: number; conversions: number; earnings: number };
export type RangeKey = "today" | "7d" | "month" | "last-month";
export let TODAY_SERIES: SeriesPoint[] = [];
export let WEEK_SERIES: SeriesPoint[] = [];
export let MONTH_SERIES: SeriesPoint[] = [];
export let LAST_MONTH_SERIES: SeriesPoint[] = [];

export const RANGE_OPTIONS: { key: RangeKey; label: string; caption: string }[] = [
  { key: "today", label: "Today", caption: "Current calendar day" },
  { key: "7d", label: "Last 7 Days", caption: "Last seven calendar days" },
  { key: "month", label: "This Month", caption: "Current calendar month" },
  { key: "last-month", label: "Last Month", caption: "Previous calendar month" },
];

export function seriesFor(range: RangeKey): SeriesPoint[] {
  if (range === "today") return TODAY_SERIES;
  if (range === "month") return MONTH_SERIES;
  if (range === "last-month") return LAST_MONTH_SERIES;
  return WEEK_SERIES;
}

export type AccountTotals = {
  totalCampaigns: number;
  activeCampaigns: number;
  monthlyClicks: number;
  weeklyClicks: number;
  conversions: number;
  weeklyConversions: number;
  earnings: number;
  weeklyEarnings: number;
  pendingPayout: number;
  paidPayout: number;
  lastMonthEarnings: number;
  availableBalance: number;
  totalEarnings: number;
  uniqueClicks: number;
  mobileShare: number;
  desktopShare: number;
};

export let ACCOUNT_TOTALS: AccountTotals = {
  totalCampaigns: 0,
  activeCampaigns: 0,
  monthlyClicks: 0,
  weeklyClicks: 0,
  conversions: 0,
  weeklyConversions: 0,
  earnings: 0,
  weeklyEarnings: 0,
  pendingPayout: 0,
  paidPayout: 0,
  lastMonthEarnings: 0,
  availableBalance: 0,
  totalEarnings: 0,
  uniqueClicks: 0,
  mobileShare: 0,
  desktopShare: 0,
};

export type Activity = {
  id: string;
  type: "conversion" | "click" | "payout" | "join";
  title: string;
  campaign: string;
  meta: string;
  time: string;
};
export let RECENT_ACTIVITY: Activity[] = [];

export type SubIds = Partial<Record<"x1" | "x2" | "x3" | "x4" | "x5" | "x6" | "x7" | "x8" | "x9" | "x10", string>>;
export type ClickRecord = {
  id: string;
  time: string;
  timestamp: string;
  date: string;
  campaign: string;
  offerId: string;
  device: "Mobile" | "Desktop" | "Unknown";
  os: string;
  browser: string;
  geo: string;
  ip: string;
  sub1: string;
} & SubIds;
export let CLICK_RECORDS: ClickRecord[] = [];

export type ConversionRecord = {
  id: string;
  clickId: string;
  campaign: string;
  offerId: string;
  event: string;
  payout: number;
  status: "Approved" | "Pending" | "Rejected";
  date: string;
  time: string;
  timestamp: string;
  device: "Mobile" | "Desktop" | "Unknown";
  os: string;
  browser: string;
  geo: string;
  ip: string;
  sub1: string;
} & SubIds;
export let CONVERSION_RECORDS: ConversionRecord[] = [];
export let CONVERSION_TOTALS = { total: 0, approved: 0, pending: 0, rejected: 0 };

export type LeadAggregate = { event: string; leads: number; conversions: number; earnings: number };
export let LEAD_BREAKDOWN: LeadAggregate[] = [];
export let LEAD_TOTALS = { total: 0 };

export type PostbackLog = {
  id: string;
  requestId: string;
  time: string;
  campaign: string;
  event: "conversion" | "approved" | "rejected" | "reversal";
  status: number;
  ok: boolean;
  response: string;
  latencyMs: number | null;
  url: string;
};
export let POSTBACK_LOGS: PostbackLog[] = [];
export let POSTBACK_TOTALS = { total: 0, success: 0, failed: 0, successRate: 0 };
export const POSTBACK_URL = `${API_BASE_URL}/track/postback?click_id={click_id}&event={event}&payout={payout}&status={status}&txn_id={txn_id}&secret={secret}`;
export { CAMPAIGN_MACROS as POSTBACK_MACROS } from "./campaign-postback-data";
export const POSTBACK_EVENTS = ["conversion", "approved", "rejected", "reversal"];

export type WhitelistIp = { id: string; ip: string; label: string; active: boolean };
export let INITIAL_IPS: WhitelistIp[] = [];
export let MONTHLY_EARNINGS: Array<{ month: string; earnings: number }> = [];
export let PENDING_BREAKDOWN: Array<{ reference: string; amount: number; status: string }> = [];
export let PAYOUT_POLICY: PayoutPolicy | null = null;

export type Invoice = { id: string; period: string; amount: number; status: string };
export let INVOICES: Invoice[] = [];

export type PublisherProfile = {
  fullName: string;
  publisherId: string;
  email: string;
  phone: string;
  country: string;
  website: string;
  trafficSources: string[];
  joined: string;
};
export let INITIAL_PROFILE: PublisherProfile = {
  fullName: "",
  publisherId: "",
  email: "",
  phone: "",
  country: "",
  website: "",
  trafficSources: [],
  joined: "—",
};

export const API_DOCS = [
  { title: "Campaign API", desc: "List available campaigns", path: "GET /campaigns" },
  { title: "Reports API", desc: "Read performance reports", path: "GET /reports/summary" },
  { title: "Postback API", desc: "Receive advertiser conversions", path: "POST /track/postback" },
];

export type Notification = {
  id: string;
  title: string;
  time: string;
  read: boolean;
  kind: "payout" | "campaign" | "conversion" | "api";
};
export let INITIAL_NOTIFICATIONS: Notification[] = [];
export const NOTIFICATION_SETTINGS = [
  { key: "campaignUpdates", label: "Campaign Updates" },
  { key: "conversionApproved", label: "Conversion Approved" },
  { key: "paymentUpdates", label: "Payment Updates" },
  { key: "newCampaigns", label: "New Campaigns" },
  { key: "weeklyReport", label: "Weekly Performance Report" },
] as const;

export type PublisherPostback = {
  id: string;
  campaignId: string | null;
  url: string;
  events: string[];
  active: boolean;
};

export type PublisherDataSnapshot = {
  campaigns: Campaign[];
  postbacks: PublisherPostback[];
  totalCampaigns: number;
  series: Record<RangeKey, SeriesPoint[]>;
  totals: AccountTotals;
  activity: Activity[];
  clicks: ClickRecord[];
  conversions: ConversionRecord[];
  conversionTotals: typeof CONVERSION_TOTALS;
  leadBreakdown: LeadAggregate[];
  leadTotals: typeof LEAD_TOTALS;
  postbackLogs: PostbackLog[];
  postbackTotals: typeof POSTBACK_TOTALS;
  monthlyEarnings: typeof MONTHLY_EARNINGS;
  pendingBreakdown: typeof PENDING_BREAKDOWN;
  payoutPolicy: PayoutPolicy | null;
  loaded: import("./publisher-api").PublisherResource[];
  /** Core requests that have arrived; a part not listed here is still empty, not zero. */
  loadedCore: import("./publisher-api").PublisherCorePart[];
  invoices: Invoice[];
  profile: PublisherProfile;
  /** The account row exactly as loaded, for the profile form's extra fields. */
  profileRow: Record<string, unknown>;
  notifications: Notification[];
  settings: Record<string, unknown>;
  withdrawals: import("./withdrawals").WithdrawalRequest[];
};

/** Applied before dashboard children mount; no fabricated fallback records are retained. */
export function hydratePublisherData(data: PublisherDataSnapshot) {
  CAMPAIGNS = data.campaigns;
  TOTAL_CAMPAIGNS_AVAILABLE = data.totalCampaigns;
  TODAY_SERIES = data.series.today;
  WEEK_SERIES = data.series["7d"];
  MONTH_SERIES = data.series.month;
  LAST_MONTH_SERIES = data.series["last-month"];
  ACCOUNT_TOTALS = data.totals;
  RECENT_ACTIVITY = data.activity;
  CLICK_RECORDS = data.clicks;
  CONVERSION_RECORDS = data.conversions;
  CONVERSION_TOTALS = data.conversionTotals;
  LEAD_BREAKDOWN = data.leadBreakdown;
  LEAD_TOTALS = data.leadTotals;
  POSTBACK_LOGS = data.postbackLogs;
  POSTBACK_TOTALS = data.postbackTotals;
  MONTHLY_EARNINGS = data.monthlyEarnings;
  PENDING_BREAKDOWN = data.pendingBreakdown;
  PAYOUT_POLICY = data.payoutPolicy;
  INVOICES = data.invoices;
  INITIAL_PROFILE = data.profile;
  INITIAL_NOTIFICATIONS = data.notifications;
}

export { inr, num } from "./format";
