import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useEffect, useState } from "react";
import { Bell, Globe, ShieldCheck, Zap } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/dashboard/DashboardShell";
import { dashboardHead } from "@/components/dashboard/head";
import { ActionButton, InlineSpinner, KpiCard, Panel, StatusBadge } from "@/components/dashboard/kit";
import { WEBHOOK_ENDPOINTS } from "@/lib/admin-data";
import { getWebhookControls, setWebhookEventEnabled, setWebhooksEnabled, type WebhookControls } from "@/lib/panel-api";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/admin/dashboard/webhook/events")({
  component: Page,
  head: () => dashboardHead("Webhook Events — CrosX Admin", "Enable or disable the platform events CrosX broadcasts to your endpoints."),
});
const label = (key: string) => key.replaceAll(".", " · ").replaceAll("_", " ").replace(/\b\w/g, (letter) => letter.toUpperCase());

function Toggle({ on, name, disabled, onToggle }: { on: boolean; name: string; disabled?: boolean; onToggle: () => void }) {
  return <button type="button" role="switch" aria-checked={on} aria-label={name} disabled={disabled} onClick={onToggle} className={cn("relative h-6 w-11 shrink-0 rounded-full border transition-colors duration-300 disabled:opacity-50", on ? "border-brand/60 bg-brand/70" : "border-hairline bg-surface-2")}><span aria-hidden="true" className={cn("absolute top-0.5 size-4.5 rounded-full bg-background transition-[left] duration-300", on ? "left-[1.55rem]" : "left-0.5")} /></button>;
}

function Page() {
  const [controls, setControls] = useState<WebhookControls | null>(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");
  const load = useCallback(async () => {
    setLoading(true);
    try { setControls(await getWebhookControls()); setError(""); }
    catch (cause) { setError(cause instanceof Error ? cause.message : "Could not load webhook controls."); }
    finally { setLoading(false); }
  }, []);
  useEffect(() => { void load(); }, [load]);

  async function toggleGlobal() {
    if (!controls || busy) return;
    setBusy("global");
    try { setControls(await setWebhooksEnabled(!controls.enabled)); toast.success(`Global webhooks ${controls.enabled ? "disabled" : "enabled"}.`); }
    catch (cause) { toast.error(cause instanceof Error ? cause.message : "Could not update webhooks."); }
    finally { setBusy(""); }
  }
  async function toggleEvent(key: string, enabled: boolean) {
    if (!controls || busy) return;
    setBusy(key);
    try {
      const updated = await setWebhookEventEnabled(key, !enabled);
      setControls({ ...controls, events: controls.events.map((event) => event.key === key ? updated : event) });
      toast.success(`${key} ${enabled ? "disabled" : "enabled"}.`);
    } catch (cause) { toast.error(cause instanceof Error ? cause.message : "Could not update the event."); }
    finally { setBusy(""); }
  }

  const events = controls?.events ?? [];
  const enabled = events.filter((event) => event.enabled).length;
  return <>
    <PageHeader eyebrow="Webhook" title="Events" description="Control the live global switch and exactly which platform events the backend broadcasts." />
    <div className="grid gap-5">
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <KpiCard label="Event Types" value={events.length} icon={Zap} trendTone="neutral" support="Backend catalogue" delay={0} />
        <KpiCard label="Enabled" value={enabled} icon={Bell} trendTone="neutral" support="Event switches on" delay={0.05} />
        <KpiCard label="Global Switch" value={controls?.enabled ? "On" : "Off"} icon={ShieldCheck} trendTone="neutral" support="Master delivery control" delay={0.1} />
        <KpiCard label="Subscribed Endpoints" value={WEBHOOK_ENDPOINTS.length} icon={Globe} trendTone="neutral" support="Saved destinations" delay={0.15} />
      </div>
      {error ? <Panel title="Webhook API unavailable"><div className="grid gap-3"><p role="alert" className="text-sm text-destructive">{error}</p><ActionButton className="w-fit" onClick={() => void load()}>Retry</ActionButton></div></Panel> : null}
      <Panel title="Global Webhook Delivery" description="When off, no subscribed endpoint receives platform events." action={controls ? <div className="flex items-center gap-3"><StatusBadge tone={controls.enabled ? "success" : "neutral"} dot>{controls.enabled ? "Broadcasting" : "Stopped"}</StatusBadge><Toggle on={controls.enabled} name="Toggle global webhooks" disabled={Boolean(busy)} onToggle={() => void toggleGlobal()} /></div> : undefined}>
        {loading ? <p className="flex items-center gap-2 text-sm text-muted-foreground"><InlineSpinner /> Loading webhook controls…</p> : <p className="text-sm text-muted-foreground">Last updated {controls ? new Date(controls.updated_at).toLocaleString("en-IN") : "—"}</p>}
      </Panel>
      <Panel title="Event Catalogue" description="Each switch is persisted by the CrosX backend."><ul className="grid gap-3 lg:grid-cols-2">{events.map((event) => <li key={event.key} className="rounded-2xl border border-hairline bg-surface-2/35 p-4"><div className="flex items-start justify-between gap-3"><div className="min-w-0"><p className="truncate font-display text-[15px] font-bold">{label(event.key)}</p><p className="mt-0.5 truncate font-mono text-[12px] text-brand">{event.key}</p></div><Toggle on={event.enabled} name={`Toggle ${event.key}`} disabled={Boolean(busy)} onToggle={() => void toggleEvent(event.key, event.enabled)} /></div><div className="mt-3 flex flex-wrap gap-2"><StatusBadge tone={event.enabled ? "success" : "neutral"} dot>{event.enabled ? "Enabled" : "Disabled"}</StatusBadge></div></li>)}</ul></Panel>
    </div>
  </>;
}
