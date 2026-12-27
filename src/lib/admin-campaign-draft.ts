import { campaignMapping, deductionRatio, PAYOUT_MODELS } from "./campaign-contract";
/**
 * Shape of the Admin → Create Campaign draft. Mirrors every field the
 * publisher-facing Campaign Marketplace renders (see src/lib/publisher-data.ts,
 * campaign-terms-data.ts and campaign-postback-data.ts) so the admin form is the
 * single source for marketplace details submitted to the Express campaign API.
 */



export type DraftEvent = {
  id: string;
  name: string;
  slug: string;
  description: string;
  advertiserEvent: string;
  payable: boolean;
  alert: boolean;
  payout: string;
  cap: string;
  enabled: boolean;
};

export type CampaignDraft = {
  /* basics */
  name: string;
  advertiser: string;
  category: string;
  offerId: string;
  logoUrl: string;
  kpi: string;
  status: "Active" | "Paused";
  description: string;

  /* payout */
  model: string;
  revenue: string;
  payout: string;
  deductionRatio: string;
  dailyCap: string;
  monthlyCap: string;
  approvalRate: string;
  conversionDays: string;
  events: DraftEvent[];

  /* targeting */
  geo: string;
  devices: string;
  allowed: string[];
  disallowed: string[];
  trafficRules: string[];
  conversionRules: string[];
  kpiRules: string[];
  publisherRequirements: string[];
  kycRequirements: string[];
  brandGuidelines: string[];
  terms: string[];

  /* tracking */
  trackingType: string;
  trackingUrl: string;
  advertiserParams: string[];
  crosxParams: string[];
  landingPages: string[];
  creativeNotes: string;
};

let eventSeq = 0;
export function newDraftEvent(): DraftEvent {
  eventSeq += 1;
  return {
    id: `EV-NEW-${eventSeq}`,
    name: "",
    slug: "",
    description: "",
    advertiserEvent: "",
    payable: true,
    alert: false,
    payout: "",
    cap: "",
    enabled: true,
  };
}

export const EMPTY_DRAFT: CampaignDraft = {
  name: "", advertiser: "", category: "", offerId: "", logoUrl: "",
  kpi: "", status: "Paused", description: "", model: "CPA", revenue: "", payout: "",
  deductionRatio: "", dailyCap: "", monthlyCap: "", approvalRate: "", conversionDays: "", events: [],
  geo: "", devices: "Mobile + Desktop", allowed: [], disallowed: [], trafficRules: [],
  conversionRules: [], kpiRules: [], publisherRequirements: [], kycRequirements: [],
  brandGuidelines: [], terms: [], trackingType: "Server To Server", trackingUrl: "",
  advertiserParams: [], crosxParams: [], landingPages: [], creativeNotes: "",
};

export const TRACKING_TYPES = ["Server To Server", "GET"] as const;

export const DEVICE_OPTIONS = ["Mobile + Desktop", "Mobile first", "Mobile only", "Desktop only"] as const;

/** Maps the admin draft to the Express `POST /admin/campaigns` body. */
export function draftToCampaignPayload(draft: CampaignDraft, status: "Active" | "Paused" | "Pending") {
  const title = draft.name.trim();
  if (title.length < 2) throw new Error("Campaign name needs at least 2 characters.");
  const target = draft.trackingUrl.trim();
  if (!/^https?:\/\/\S+$/i.test(target)) throw new Error("Add a valid http(s) tracking URL in the Tracking step.");
  const payout = Number(draft.payout);
  if (!Number.isFinite(payout) || payout < 0) throw new Error("Publisher payout must be a positive number.");
  const toNum = (value: string) => (value.trim() === "" ? undefined : Number(value));
  const cap = toNum(draft.dailyCap);
  const approval = toNum(draft.approvalRate);
  if (!PAYOUT_MODELS.some((model) => model === draft.model)) throw new Error("Choose a supported payout model.");
  const model = draft.model;
  const countries = draft.geo
    .split(/[,\s]+/)
    .map((code) => code.trim())
    .filter((code) => /^[a-z]{2}$/i.test(code))
    .map((code) => code.toUpperCase());
  const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  return {
    title,
    ...(slug ? { slug } : {}),
    ...(draft.description.trim() ? { description: draft.description.trim() } : {}),
    category: draft.category.trim(),
    payout: Math.round(payout * 100) / 100,
    payout_type: model,
    status,
    requires_approval: true,
    target_url: target,
    expected_deduction_ratio: deductionRatio(draft.deductionRatio),
    ...campaignMapping(draft.advertiserParams, draft.crosxParams),
    allowed_countries: countries,
    ...(cap && Number.isInteger(cap) && cap > 0 ? { daily_cap: cap } : {}),
    ...(approval !== undefined && approval >= 0 && approval <= 100 ? { approval_rate: approval } : {}),
    events: draft.events
      .filter((event) => event.name.trim())
      .map((event) => ({
        name: event.name.trim(),
        slug: (event.slug || event.name).toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "") || "event",
        payout: Math.max(0, Math.round((Number(event.payout) || 0) * 100) / 100),
        status: event.enabled ? "active" : "inactive",
        ...(event.description.trim() ? { description: event.description.trim() } : {}),
      })),
  };
}
