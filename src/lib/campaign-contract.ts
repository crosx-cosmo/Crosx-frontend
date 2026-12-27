/** Browser-safe validation matching the standalone campaign API contract. */
import { CROSX_PARAMETERS } from "./crosx-parameters";
export const PAYOUT_MODELS = ["CPA", "CPL", "CPI", "CPC", "CPS", "REVSHARE", "HYBRID"] as const;
const MACROS = new Set([...CROSX_PARAMETERS.map(({ name }) => name), "click_id", "clickid", "offer_id", "offer_number", "pub_id", "publisher_id", "publisher_number", "sub_id", "ip", "country", "timestamp", ...Array.from({ length: 10 }, (_, i) => `sub${i + 1}`)]);
export function campaignMapping(advertisers: string[], crosx: string[]) {
  if (advertisers.length !== crosx.length) throw new Error("Advertiser and CrosX parameter counts must match; each position forms one pair.");
  if (advertisers.length > 50) throw new Error("Use at most 50 parameter pairs.");
  const advertiser_parameters = advertisers.map((value) => {
    const name = value.trim();
    if (!/^[A-Za-z][A-Za-z0-9_.-]{0,63}$/.test(name)) throw new Error("Use valid advertiser parameter names, without values or equals signs.");
    return name;
  });
  const crosx_parameters = crosx.map((value) => {
    const macro = value.trim();
    if (!/^(?:[A-Za-z][A-Za-z0-9_]*|\{[A-Za-z][A-Za-z0-9_]*\})$/.test(macro)) throw new Error("Use a supported CrosX macro, such as {c}.");
    const name = macro.replace(/^\{|\}$/g, "").toLowerCase();
    if (!MACROS.has(name)) throw new Error(`Unsupported CrosX macro: ${macro}`);
    return `{${name}}`;
  });
  return { advertiser_parameters, crosx_parameters };
}
export function deductionRatio(value: string) {
  if (!value.trim()) return null;
  const number = Number(value);
  if (!Number.isFinite(number) || number < 0 || number > 100 || Math.abs(number * 100 - Math.round(number * 100)) >= 0.000001) throw new Error("Expected deduction ratio must be 0–100 with at most two decimals, or blank.");
  return number;
}
export function validateCampaignLogo(file: Pick<File, "type" | "size">) {
  if (!["image/png", "image/jpeg", "image/webp"].includes(file.type) || file.size <= 0 || file.size > 5 * 1024 * 1024) throw new Error("Choose a PNG, JPEG or WebP image up to 5 MB.");
}

/** Campaign logos are only ever shown from public Supabase X storage. */
export function isCampaignLogoUrl(value: unknown): value is string {
  return typeof value === "string" && /^https:\/\/xtprixndtsnctglngxwl\.supabase\.co\/storage\/v1\/object\/public\/[a-z0-9][a-z0-9-]{0,62}\/[\w./-]+\.(png|jpe?g|webp)$/i.test(value) && !value.includes("..");
}
