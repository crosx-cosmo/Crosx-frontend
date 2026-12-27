import { Panel } from "@/components/dashboard/kit";
import type { Campaign } from "@/lib/publisher-data";

/** Do not present generated deadlines or policies as advertiser-approved terms. */
export function CampaignTermsPanel({ campaign }: { campaign: Campaign }) {
  return <Panel title="Terms & Conditions" description={`${campaign.name} campaign terms`}>
    <p className="text-sm leading-relaxed text-muted-foreground">Campaign-specific terms are not available in this panel. Confirm terms with your account manager before promotion.</p>
  </Panel>;
}
