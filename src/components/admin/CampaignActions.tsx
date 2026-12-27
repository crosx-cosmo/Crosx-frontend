import { useState } from "react";
import { Pencil, Pause, Play, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { ActionButton, TextField, Select, LinesSkeleton } from "@/components/dashboard/kit";
import { useAdminData } from "./AdminDataProvider";
import { apiRequest } from "@/lib/api-client";
import { deleteCampaign, updateCampaign, setCampaignPaused, uploadCampaignLogo } from "@/lib/admin-actions";
import { isCampaignLogoUrl, validateCampaignLogo } from "@/lib/campaign-contract";
import { campaignEditPayload, type CampaignEdit } from "@/lib/campaign-edit";
import { ParameterEditor } from "./CampaignFormKit";
import type { AdminCampaign } from "@/lib/admin-data";

export function CampaignActions({ campaign }: { campaign: AdminCampaign }) {
  const { reload } = useAdminData();
  const [busy, setBusy] = useState(false);
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState<CampaignEdit | null>(null);
  const [error, setError] = useState("");
  const [logoUrl, setLogoUrl] = useState("");
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const load = async () => {
    setOpen(true);
    setDraft(null);
    setLogoFile(null);
    setLogoUrl("");
    setError("");
    setBusy(true);
    try {
      const row = await apiRequest<{ title: string; description?: string; category?: string; payout: number; payout_type: string; target_url?: string; allowed_countries?: string[]; daily_cap?: number | null; expected_deduction_ratio?: number | null; advertiser_parameters?: string[]; crosx_parameters?: string[]; logo_url?: string | null }>(`/campaigns/${encodeURIComponent(campaign.id)}`, { scope: "admin" });
      setLogoUrl(isCampaignLogoUrl(row.logo_url) ? row.logo_url : "");
      setDraft({ title: row.title, description: row.description ?? "", category: row.category ?? "", payout: String(row.payout), payoutType: row.payout_type, targetUrl: row.target_url ?? "", countries: (row.allowed_countries ?? []).join(", "), dailyCap: row.daily_cap == null ? "" : String(row.daily_cap), deductionRatio: row.expected_deduction_ratio == null ? "" : String(row.expected_deduction_ratio), advertiserParams: row.advertiser_parameters ?? [], crosxParams: row.crosx_parameters ?? [] });
    } catch (cause) { setError(cause instanceof Error ? cause.message : "Could not load campaign details."); }
    finally { setBusy(false); }
  };
  const run = async (action: () => Promise<unknown>, message: string) => {
    if (busy) return;
    setBusy(true);
    setError("");
    try {
      await action();
      toast.success(message);
      setOpen(false);
      await reload();
    } catch (cause) {
      const message = cause instanceof Error ? cause.message : "Could not update the campaign.";
      setError(message);
      toast.error(message);
    } finally { setBusy(false); }
  };
  return <>
    <div className="flex gap-2">
      <ActionButton icon={Pencil} disabled={busy} onClick={() => void load()}>Edit</ActionButton>
      <ActionButton icon={campaign.status === "Active" ? Pause : Play} disabled={busy} onClick={() => void run(() => setCampaignPaused(campaign.id, campaign.status === "Active"), campaign.status === "Active" ? "Campaign paused" : "Campaign activated")}>{campaign.status === "Active" ? "Pause" : "Activate"}</ActionButton>
      <ActionButton icon={Trash2} disabled={busy} onClick={() => {
        if (window.confirm(`Delete “${campaign.name}”? It will be archived and removed from campaign listings. Existing reports are retained.`)) void run(() => deleteCampaign(campaign.id), "Campaign deleted");
      }}>Delete</ActionButton>
    </div>
    <Dialog open={open} onOpenChange={(value) => { if (!busy) setOpen(value); }}>
      <DialogContent className="max-h-[90dvh] overflow-y-auto rounded-2xl">
        <DialogTitle>Edit Campaign</DialogTitle>
        <DialogDescription>Update saved campaign details and ordered parameter pairs. Events are unchanged.</DialogDescription>
        {busy && !draft && <LinesSkeleton lines={4} label="Loading campaign" />}
        {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
        {!draft && !busy && <ActionButton onClick={() => void load()}>Try again</ActionButton>}
        {draft && <form className="grid gap-4" onSubmit={(event) => {
          event.preventDefault();
          try {
            const body = campaignEditPayload(draft);
            if (logoFile && logoUrl && !window.confirm("Replace the current campaign logo? The existing logo will be deleted.")) return;
            void run(async () => {
              await updateCampaign(campaign.id, body);
              if (!logoFile) return;
              try { await uploadCampaignLogo(campaign.id, logoFile); }
              catch (cause) { throw new Error(`Campaign details were saved, but the logo was not uploaded. ${cause instanceof Error ? cause.message : ""}`.trim()); }
            }, "Campaign updated");
          }
          catch (cause) { setError(cause instanceof Error ? cause.message : "Check campaign details."); }
        }}>
          <TextField label="Campaign Name" value={draft.title} onChange={(e) => setDraft({ ...draft, title: e.target.value })} />
          <div className="grid gap-2 text-sm">
            <span>Campaign Logo</span>
            {logoUrl && <img src={logoUrl} alt={`${draft.title} logo`} width={64} height={64} loading="lazy" className="size-16 rounded-xl border border-hairline bg-surface-2 object-contain" />}
            <input type="file" accept="image/png,image/jpeg,image/webp" aria-label="Campaign Logo" className="w-full rounded-xl border border-input bg-surface-2/50 p-3 text-sm" onChange={(event) => {
              const file = event.target.files?.[0] ?? null;
              if (file) {
                try { validateCampaignLogo(file); } catch (cause) { setError(cause instanceof Error ? cause.message : "Choose a valid logo."); event.target.value = ""; setLogoFile(null); return; }
              }
              setError("");
              setLogoFile(file);
            }} />
            <span className="text-xs text-muted-foreground">{logoFile ? `${logoFile.name} will replace the logo when you save.` : logoUrl ? "Choose a file to replace the current logo." : "PNG, JPEG or WebP, up to 5 MB."}</span>
          </div>
          <TextField label="Category" value={draft.category} onChange={(e) => setDraft({ ...draft, category: e.target.value })} />
          <TextField label="Publisher Payout (₹)" value={draft.payout} inputMode="decimal" onChange={(e) => setDraft({ ...draft, payout: e.target.value })} />
          <label className="grid gap-1.5 text-sm">Payout Model<Select value={draft.payoutType} onChange={(e) => setDraft({ ...draft, payoutType: e.target.value })}>{["CPA", "CPL", "CPI", "CPC", "CPS", "REVSHARE", "HYBRID"].map((model) => <option key={model}>{model}</option>)}</Select></label>
          <TextField label="Tracking URL" value={draft.targetUrl} onChange={(e) => setDraft({ ...draft, targetUrl: e.target.value })} />
          <TextField label="Expected Deduction Ratio (%)" value={draft.deductionRatio} inputMode="decimal" onChange={(e) => setDraft({ ...draft, deductionRatio: e.target.value })} />
          <ParameterEditor label="Advertiser Parameters" values={draft.advertiserParams} onChange={(advertiserParams) => setDraft({ ...draft, advertiserParams })} />
          <ParameterEditor label="CrosX Parameters" values={draft.crosxParams} onChange={(crosxParams) => setDraft({ ...draft, crosxParams })} />
          <TextField label="Country Codes" placeholder="IN, AE" value={draft.countries} onChange={(e) => setDraft({ ...draft, countries: e.target.value })} />
          <TextField label="Daily Conversion Cap" value={draft.dailyCap} inputMode="numeric" onChange={(e) => setDraft({ ...draft, dailyCap: e.target.value })} />
          <label className="grid gap-1.5 text-sm">Campaign Description<textarea className="rounded-xl border border-input bg-surface-2/50 p-3" value={draft.description} onChange={(e) => setDraft({ ...draft, description: e.target.value })} /></label>
          <ActionButton type="submit" variant="solid" disabled={busy}>{busy ? "Saving…" : "Save Changes"}</ActionButton>
        </form>}
      </DialogContent>
    </Dialog>
  </>;
}