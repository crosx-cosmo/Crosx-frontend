import { useState } from "react";
import { Check, Copy, ExternalLink, Globe2, HelpCircle, Info, Link2, Zap } from "lucide-react";
import { toast } from "sonner";
import { MacroHelperModal } from "@/components/dashboard/MacroHelperModal";
import { PostbackFormModal } from "@/components/dashboard/PostbackFormModal";
import {
  ActionButton,
  Chip,
  Panel,
  StatusBadge,
  copyText,
} from "@/components/dashboard/kit";
import { PostbackSpeedAnalyzer } from "@/components/dashboard/PostbackSpeedAnalyzer";
import { useTrackingLink } from "./useTrackingLink";
import { CAMPAIGN_MACROS, conversionEventsFor } from "@/lib/campaign-postback-data";
import { useCampaignPostbacks } from "@/lib/campaign-postback-store";
import type { Campaign } from "@/lib/publisher-data";

/** Campaign-level global fallback and event postbacks persisted by the Express API. */
export function CampaignPostbackPanel({ campaign }: { campaign: Campaign }) {
  const events = conversionEventsFor(campaign);
  const { global, isOverridden, testPostback } = useCampaignPostbacks();

  const [selected, setSelected] = useState<string[]>(
    events.filter((e) => e.status === "Active").map((e) => e.slug),
  );
  const [testing, setTesting] = useState(false);
  const [macroHelpOpen, setMacroHelpOpen] = useState(false);
  const [globalFormOpen, setGlobalFormOpen] = useState(false);
  const [linkCopied, setLinkCopied] = useState(false);
  const { link: trackingUrl, loading: linkLoading, error: linkError, retry: retryLink } = useTrackingLink(campaign.id, campaign.joined);

  const copyTrackingUrl = async () => {
    if (!trackingUrl || linkLoading) return;
    const ok = await copyText(trackingUrl);
    if (ok) {
      setLinkCopied(true);
      toast.success("Tracking URL copied");
      window.setTimeout(() => setLinkCopied(false), 1800);
    } else toast.error("Unable to complete action");
  };

  const toggle = (slug: string) =>
    setSelected((prev) => (prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]));

  const testGlobal = async () => {
    setTesting(true);
    try {
      const res = await testPostback(global.id);
      if (res.ok) toast.success("Test postback fired — Global fallback", { description: `Your tracker responded ${res.status}.` });
      else toast.error("Test failed — Global fallback", { description: `Tracker responded ${res.status}.` });
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not test the global postback.");
    } finally {
      setTesting(false);
    }
  };

  const fallbackEvents = events.filter((e) => !isOverridden(e.slug));

  return (
    <Panel
      title="Postback & Tracking"
      description="Send server-to-server notifications for this campaign to your own tracker."
      action={
        <>
          <StatusBadge
            tone={global.active && global.lastTest?.ok !== false ? "success" : "danger"}
            dot
            className="h-8 px-3"
          >
            {global.active
              ? global.lastTest?.ok === false
                ? "Global Postback Failed"
                : "Global Postback Active"
              : "Global Postback Disabled"}
          </StatusBadge>
          <ActionButton icon={Zap} onClick={() => void testGlobal()} disabled={testing || !global.id}>
            {testing ? "Testing..." : "Test Global"}
          </ActionButton>
          <ActionButton variant="solid" icon={Globe2} onClick={() => setGlobalFormOpen(true)}>
            Manage Global
          </ActionButton>
        </>
      }
    >
      <div className="grid gap-5">
        <div className="grid gap-2.5 rounded-2xl border border-brand/35 bg-brand/8 p-4 shadow-[0_0_28px_-16px_var(--color-brand)]">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 font-display text-sm font-black tracking-tight">
              <Link2 className="size-4 text-brand" aria-hidden="true" />
              Primary Tracking URL
              <StatusBadge tone={campaign.status === "Paused" ? "danger" : "success"} dot>
                {campaign.status === "Paused" ? "Paused" : "Active"}
              </StatusBadge>
            </span>

          </div>

          <div className="grid gap-2 sm:grid-cols-[minmax(0,1fr)_auto]">
            <div className="min-w-0 overflow-x-auto overscroll-x-contain rounded-xl border border-input bg-surface-1/70 px-3 py-2.5">
              <code className="block whitespace-nowrap font-mono text-[12.5px] text-foreground">
                {linkLoading ? "Generating…" : trackingUrl || "No tracking link available"}
              </code>
            </div>
            <div className="flex gap-2">
              <ActionButton
                icon={linkCopied ? Check : Copy}
                className="h-11 flex-1 sm:flex-none"
                disabled={!trackingUrl || linkLoading}
                onClick={copyTrackingUrl}
              >
                {linkCopied ? "Copied" : "Copy"}
              </ActionButton>
              <ActionButton
                icon={ExternalLink}
                className="h-11 flex-1 sm:flex-none"
                disabled={!trackingUrl || linkLoading}
                onClick={() => window.open(trackingUrl, "_blank", "noopener,noreferrer")}
              >
                Open
              </ActionButton>
            </div>
          </div>
          {linkError && <div className="grid gap-2"><p role="alert" className="text-sm text-brand">{linkError}</p><ActionButton onClick={retryLink}>Try again</ActionButton></div>}
          <p className="text-[12.5px] text-muted-foreground">
            Send all traffic and leads for{" "}
            <span className="font-bold text-foreground">{campaign.name}</span> through this link —
            clicks are only tracked on this URL.
          </p>
        </div>

        <div className="flex items-start gap-2.5 rounded-2xl border border-brand/35 bg-brand/8 p-3.5 shadow-[0_0_24px_-14px_var(--color-brand)]">
          <Info className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
          <p className="text-[13px] leading-relaxed text-muted-foreground">
            <span className="font-bold text-foreground">Event-Specific Postback:</span> If a
            postback is configured for a specific Conversion Event, conversions for that event will
            be sent only to its configured event-specific postback(s). Global Postback and other
            event-specific postbacks will not be triggered. If no event-specific postback is
            configured, that event automatically uses the Global Postback.
          </p>
        </div>

        <div className="grid gap-1.5">
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
            Your Postback URL
          </span>
          <div className="grid gap-2 sm:grid-cols-[auto_minmax(0,1fr)_auto]">
            <button
              type="button"
              onClick={() => setGlobalFormOpen(true)}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-brand/50 bg-brand/15 px-3.5 text-[13px] font-extrabold text-brand shadow-[0_0_22px_-6px_var(--color-brand)] transition-[transform,box-shadow,background-color] duration-300 hover:-translate-y-0.5 hover:bg-brand/22 hover:shadow-[0_0_28px_-4px_var(--color-brand)]"
            >
              <Globe2 className="size-4" aria-hidden="true" />
              Global
            </button>
            <input
              value={global.url}
              readOnly
              onClick={() => setGlobalFormOpen(true)}
              placeholder="https://your-tracker.com/postback?c={c}&x={x}"
              className="h-11 w-full cursor-pointer rounded-xl border border-input bg-surface-2/50 px-3 font-mono text-[12.5px] text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-soft"
            />
            <ActionButton
              icon={Copy}
              className="h-11"
              onClick={async () => {
                const ok = await copyText(global.url);
                if (ok) toast.success("Global postback URL copied");
                else toast.error("Unable to complete action");
              }}
            >
              Copy
            </ActionButton>
          </div>
          <p className="text-[12.5px] text-muted-foreground">
            This is the <span className="font-bold text-foreground">global fallback postback</span>{" "}
            — used for{" "}
            {fallbackEvents.length === 0
              ? "no events right now (all events have their own postback)."
              : `${fallbackEvents.map((e) => e.name).join(", ")}.`}
          </p>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
            Trigger events
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            {events.map((e) => (
              <Chip key={e.slug} active={selected.includes(e.slug)} onClick={() => toggle(e.slug)}>
                {e.name}
              </Chip>
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between gap-3">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              Tracking macros
            </p>
            <ActionButton
              icon={HelpCircle}
              onClick={() => setMacroHelpOpen(true)}
              className="h-7 px-2 text-[12px]"
            >
              Macro Help
            </ActionButton>
          </div>
          <p className="mt-1 text-[13px] text-muted-foreground">
            {"{c}"} is the CrosX click ID, {"{x}"} is Sub ID, and {"{x1}"}–{"{x10}"} map to Sub1–Sub10. Tap a macro to copy it.
          </p>
          <ul className="mt-2 flex flex-wrap gap-2">
            {CAMPAIGN_MACROS.map((m) => (
              <li key={m.macro}>
                <button
                  type="button"
                  title={m.desc}
                  onClick={async () => {
                    const ok = await copyText(m.macro);
                    if (ok) toast.success(`${m.macro} copied`);
                    else toast.error("Unable to complete action");
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-surface-2/50 px-3 py-1.5 font-mono text-[12px] font-semibold text-brand transition-[color,border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-brand/50"
                >
                  <Copy className="size-3" aria-hidden="true" />
                  {m.macro}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <MacroHelperModal open={macroHelpOpen} onClose={() => setMacroHelpOpen(false)} />
      <PostbackFormModal
        open={globalFormOpen}
        onClose={() => setGlobalFormOpen(false)}
        scope={{ kind: "global" }}
        editing={global}
      />
    </Panel>
  );
}

/** Delivery diagnostics for this campaign's active postback endpoint. */
export function CampaignSpeedAnalyzer() {
  const { global } = useCampaignPostbacks();
  return <PostbackSpeedAnalyzer endpoint={global.url} method="S2S" />;
}
