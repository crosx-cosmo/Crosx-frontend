import type { Campaign } from "@/lib/publisher-data";
import { CROSX_PARAMETERS } from "./crosx-parameters";

export type ConversionEvent = {
  id: string;
  name: string;
  slug: string;
  payout: number;
  status: "Active" | "Paused";
  description: string;
};

/** Events returned by GET /campaigns/:idOrSlug; no generated payout events. */
export function conversionEventsFor(campaign: Campaign): ConversionEvent[] {
  return campaign.events ?? [];
}

export const CAMPAIGN_MACROS: { macro: string; desc: string; example: string }[] = [
  ...CROSX_PARAMETERS.map(({ name, macro, label }) => ({
    macro,
    desc: name === "c" ? "CrosX-generated click ID" : `${label} — publisher-provided tracking value`,
    example: `https://tracker.com/pb?${name}=${macro}`,
  })),
  { macro: "{event}", desc: "Conversion event name that fired", example: "https://tracker.com/pb?c={c}&event={event}" },
  { macro: "{ip}", desc: "IP address recorded on the click", example: "https://tracker.com/pb?c={c}&ip={ip}" },
  { macro: "{offer_id}", desc: "CrosX numeric offer ID", example: "https://tracker.com/pb?c={c}&offer_id={offer_id}" },
  { macro: "{payout}", desc: "Payout amount for the event", example: "https://tracker.com/pb?c={c}&payout={payout}" },
  { macro: "{timestamp}", desc: "Unix time when the event fired", example: "https://tracker.com/pb?c={c}&ts={timestamp}" },
];

export type CampaignPostbackLog = { id: string; event: string; clickId: string; ok: boolean; status: number; time: string };

export function campaignPostbackLogs(campaign: Campaign): CampaignPostbackLog[] {
  return campaign.postbackLogs ?? [];
}
