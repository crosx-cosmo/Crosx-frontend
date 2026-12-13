import { useEffect, useState } from "react";
import { Copy, LinkIcon, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { ActionButton, Modal, Select, TextField, copyText } from "./kit";
import { usePublisherMock } from "./mock-store";
import { apiRequest } from "@/lib/api-client";

export function TrackingLinkModal({ open, onClose, campaignSlug }: { open: boolean; onClose: () => void; campaignSlug?: string }) {
  const { activeCampaigns, campaigns } = usePublisherMock();
  const pool = activeCampaigns.length > 0 ? activeCampaigns : campaigns;
  const [slug, setSlug] = useState(campaignSlug ?? pool[0]?.slug ?? "");
  const [sub1, setSub1] = useState("");
  const [sub2, setSub2] = useState("");
  const [sub3, setSub3] = useState("");
  const [link, setLink] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const campaign = pool.find((item) => item.slug === (campaignSlug ?? slug)) ?? pool[0];

  useEffect(() => {
    if (!open || !campaign) { setLink(""); return; }
    const controller = new AbortController();
    setLoading(true);
    setLink("");
    setError(null);
    const timer = window.setTimeout(() => {
      void apiRequest<{ tracking_url: string }>(`/campaigns/${campaign.id}/link`, {
        query: { sub1, sub2, sub3 },
        signal: controller.signal,
      }).then((result) => { if (!controller.signal.aborted) setLink(result.tracking_url); })
        .catch((cause: unknown) => {
          if (controller.signal.aborted) return;
          setLink("");
          setError(cause instanceof Error ? cause.message : "Could not generate the tracking link.");
        })
        .finally(() => { if (!controller.signal.aborted) setLoading(false); });
    }, sub1 || sub2 || sub3 ? 250 : 0);
    return () => { window.clearTimeout(timer); controller.abort(); };
  }, [open, campaign, sub1, sub2, sub3]);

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
        <div className="grid gap-4 sm:grid-cols-3">
          <TextField label="Sub ID 1" value={sub1} onChange={(event) => setSub1(event.target.value)} />
          <TextField label="Sub ID 2" value={sub2} onChange={(event) => setSub2(event.target.value)} />
          <TextField label="Sub ID 3" value={sub3} onChange={(event) => setSub3(event.target.value)} />
        </div>
        <div className="rounded-2xl border border-hairline bg-surface-2/50 p-3.5">
          <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
            <LinkIcon className="size-3.5" aria-hidden="true" /> Generated Link
          </p>
          <p className="mt-2 break-all font-mono text-[12.5px] leading-relaxed text-foreground">
            {loading ? "Generating…" : link || "No tracking link generated"}
          </p>
          {loading ? <Loader2 className="mt-2 size-4 animate-spin text-brand" aria-label="Generating tracking link" /> : null}
          {error ? <p className="mt-2 text-xs text-brand" role="alert">{error}</p> : null}
        </div>
      </div>
    </Modal>
  );
}
