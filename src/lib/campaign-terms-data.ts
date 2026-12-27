import type { Campaign } from "@/lib/publisher-data";

export type CampaignTerms = {
  kpiRules: string[];
  conversionRules: string[];
  trafficGuidelines: string[];
  prohibitedActivities: string[];
  brandGuidelines: string[];
  approvalPaymentRules: string[];
  importantNotes: string[];
  lastUpdated: string;
};

/** No approved term fields are returned by the current API. Never invent them. */
export function campaignTermsFor(_campaign: Campaign): CampaignTerms {
  return { kpiRules: [], conversionRules: [], trafficGuidelines: [], prohibitedActivities: [], brandGuidelines: [], approvalPaymentRules: [], importantNotes: [], lastUpdated: "—" };
}
