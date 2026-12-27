import { useState } from "react";
import { Copy, LinkIcon, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { ActionButton, Modal, Select, TextField, copyText } from "./kit";
import { usePublisherMock } from "./mock-store";
import { useTrackingLink } from "./useTrackingLink";
import { PUBLISHER_SUB_PARAMETERS } from "@/lib/crosx-parameters";

export function TrackingLinkModal({ open, onClose, campaignSlug }: { open: boolean; onClose: () => void; campaignSlug?: string }) {
  const { activeCampaigns, campaigns } = usePublisherMock();
  const pool = activeCampaigns.length > 0 ? activeCampaigns : campaigns;
  const [slug, setSlug] = useState(campaignSlug ?? pool[0]?.slug ?? "");
  const [subValues, setSubValues] = useState<Record<string, string>>({});
  const campaign = pool.find((item) => item.slug === (campaignSlug ?? slug)) ?? (!campaignSlug ? pool[0] : undefined);
  const { link, loading, error, retry } = useTrackingLink(campaign?.id, open, subValues);

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Generate Tracking Link"
      description="Build a trackable CrosX link with your own Sub ID structure."
      footer={
        <ActionButton
          variant="solid"
          icon={Copy}
          className="w-full sm:w-auto"
          disabled={!link || loading}
          onClick={async () => {
            const ok = await copyText(link);
            if (ok) toast.success("Tracking link copied");
            else toast.error("Unable to complete action");
          }}
        >
          Copy Link
        </ActionButton>
      }
    >
      <div className="grid gap-4">
        <label className="grid gap-1.5">
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">Campaign</span>
          <Select value={campaignSlug ?? slug} disabled={Boolean(campaignSlug)} onChange={(event) => setSlug(event.target.value)} className="h-11 w-full">
            {pool.map((item) => <option key={item.slug} value={item.slug}>{item.name}</option>)}
          </Select>
        </label>
        <p className="text-xs leading-relaxed text-muted-foreground">CrosX generates the click ID (c). Use x for Sub ID and x1–x10 for Sub1–Sub10. Your own click ID, UPI or referral values can go in any sub field.</p>
        <div className="grid gap-4 sm:grid-cols-3">
          {PUBLISHER_SUB_PARAMETERS.map(({ name, label }) => <TextField key={name} label={`${label} (${name})`} value={subValues[name] ?? ""} onChange={(event) => setSubValues((current) => ({ ...current, [name]: event.target.value }))} />)}
        </div>
        <div className="rounded-2xl border border-hairline bg-surface-2/50 p-3.5">
          <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
            <LinkIcon className="size-3.5" aria-hidden="true" /> Generated Link
          </p>
          <p className="mt-2 break-all font-mono text-[12.5px] leading-relaxed text-foreground">
            {loading ? "Generating…" : link || "No tracking link generated"}
          </p>
          {loading ? <Loader2 className="mt-2 size-4 animate-spin text-brand" aria-label="Generating tracking link" /> : null}
          {error ? <div className="mt-2 grid gap-2"><p className="text-xs text-brand" role="alert">{error}</p><ActionButton onClick={retry}>Try again</ActionButton></div> : null}
        </div>
      </div>
    </Modal>
  );
}
