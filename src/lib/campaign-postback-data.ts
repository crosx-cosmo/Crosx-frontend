import type { Campaign } from "@/lib/publisher-data";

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
  { macro: "{click_id}", desc: "Unique CrosX click identifier", example: "https://tracker.com/pb?click_id={click_id}" },
  { macro: "{sub_id}", desc: "Your primary sub ID for this click", example: "https://tracker.com/pb?click_id={click_id}&sub_id={sub_id}" },
  { macro: "{event}", desc: "Conversion event name that fired", example: "https://tracker.com/pb?click_id={click_id}&event={event}" },
  { macro: "{ip}", desc: "IP address recorded on the click", example: "https://tracker.com/pb?click_id={click_id}&ip={ip}" },
  { macro: "{offer_id}", desc: "Campaign / offer identifier", example: "https://tracker.com/pb?click_id={click_id}&offer_id={offer_id}" },
  { macro: "{payout}", desc: "Payout amount for the event", example: "https://tracker.com/pb?click_id={click_id}&payout={payout}" },
  { macro: "{timestamp}", desc: "Unix time when the event fired", example: "https://tracker.com/pb?click_id={click_id}&ts={timestamp}" },
  ...Array.from({ length: 10 }, (_, i) => ({
    macro: `{x${i + 1}}`,
    desc: `Sub ID ${i + 1} — custom tracking parameter`,
    example: `https://tracker.com/pb?click_id={click_id}&sub${i + 1}={x${i + 1}}`,
  })),
];

export type CampaignPostbackLog = { id: string; event: string; clickId: string; ok: boolean; status: number; time: string };

export function campaignPostbackLogs(campaign: Campaign): CampaignPostbackLog[] {
  return campaign.postbackLogs ?? [];
}
