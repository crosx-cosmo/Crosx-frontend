import { campaignMapping, deductionRatio, PAYOUT_MODELS } from "./campaign-contract";
export type CampaignEdit = {
  title: string; description: string; category: string; payout: string;
  payoutType: string; targetUrl: string; countries: string; dailyCap: string;
  deductionRatio: string; advertiserParams: string[]; crosxParams: string[];
};

/** Only fields the existing PATCH route persists; blank cap explicitly clears it. */
export function campaignEditPayload(draft: CampaignEdit) {
  const title = draft.title.trim();
  if (title.length < 2 || title.length > 200) throw new Error("Campaign name must contain 2–200 characters.");
  const payout = Number(draft.payout);
  if (!draft.payout.trim() || !Number.isFinite(payout) || payout < 0) throw new Error("Enter a valid non-negative payout.");
  const target = draft.targetUrl.trim();
  let url: URL;
  try { url = new URL(target); } catch { throw new Error("Enter a valid tracking URL."); }
  if (!["https:", "http:"].includes(url.protocol)) throw new Error("Enter an http(s) tracking URL.");
  const countries = draft.countries.split(/[,\s]+/).filter(Boolean).map((code) => code.toUpperCase());
  if (countries.some((code) => !/^[A-Z]{2}$/.test(code))) throw new Error("Use two-letter country codes, separated by commas.");
  const cap = draft.dailyCap.trim() ? Number(draft.dailyCap) : null;
  if (cap !== null && (!Number.isInteger(cap) || cap <= 0)) throw new Error("Daily cap must be a positive whole number or blank.");
  if (!PAYOUT_MODELS.some((model) => model === draft.payoutType)) throw new Error("Choose a supported payout model.");
  return { title, description: draft.description, category: draft.category.trim(), payout: Math.round(payout * 100) / 100,
    payout_type: draft.payoutType, target_url: target, allowed_countries: [...new Set(countries)], daily_cap: cap, expected_deduction_ratio: deductionRatio(draft.deductionRatio),
    ...campaignMapping(draft.advertiserParams, draft.crosxParams) };
}