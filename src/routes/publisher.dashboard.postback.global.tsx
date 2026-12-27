import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Copy, HelpCircle, Radio, Save } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/dashboard/DashboardShell";
import { MacroHelperModal } from "@/components/dashboard/MacroHelperModal";
import { dashboardHead } from "@/components/dashboard/head";
import {
  ActionButton,
  Chip,
  KpiCard,
  Panel,
  TableWrap,
  Td,
  Th,
  Tr,
  copyText,
} from "@/components/dashboard/kit";
import { PostbackSpeedAnalyzer } from "@/components/dashboard/PostbackSpeedAnalyzer";
import { usePublisherMock, usePublisherData } from "@/components/dashboard/mock-store";
import { CAMPAIGN_MACROS } from "@/lib/campaign-postback-data";
import { POSTBACK_EVENTS } from "@/lib/publisher-data";

export const Route = createFileRoute("/publisher/dashboard/postback/global")({
  component: Page,
  head: () =>
    dashboardHead(
      "Global Postback — CrosX Publisher",
      "Configure your server-to-server postback URL, events and macros for CrosX conversions.",
    ),
});

function Page() {
  const { postbackTotals: POSTBACK_TOTALS } = usePublisherData();
  const { postbackEnabled, postbackUrl, postbackEvents, saveGlobalPostback, setPostbackEnabled } = usePublisherMock();
  const [url, setUrl] = useState(postbackUrl);
  const [events, setEvents] = useState<string[]>(postbackEvents);
  const [saving, setSaving] = useState(false);
  const [macroHelpOpen, setMacroHelpOpen] = useState(false);

  const toggleEvent = (e: string) =>
    setEvents((prev) => (prev.includes(e) ? prev.filter((x) => x !== e) : [...prev, e]));

  useEffect(() => { setUrl(postbackUrl); setEvents(postbackEvents); }, [postbackUrl, postbackEvents]);

  const save = async () => {
    setSaving(true);
    try {
      await saveGlobalPostback(url, events, postbackEnabled);
      toast.success("Global postback saved", { description: `${events.length} events enabled.` });
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not save the global postback.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <PageHeader
        eyebrow="Postback"
        title="Global Postback"
        description="Send server-to-server conversion notifications to your own tracker in real time."
        action={
          <ActionButton variant="solid" icon={Save} onClick={() => void save()} disabled={saving || !url}>
            {saving ? "Saving..." : "Save Postback"}
          </ActionButton>
        }
      />

      <div className="grid gap-5">
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          <KpiCard
            label="Total Fired"
            value={POSTBACK_TOTALS.total}
            icon={Radio}
            support="Loaded delivery logs"
            delay={0}
          />
          <KpiCard
            label="Successful"
            value={POSTBACK_TOTALS.success}
            icon={Radio}
            trendTone="neutral"
            support="Successful responses"
            delay={0.05}
          />
          <KpiCard
            label="Failed"
            value={POSTBACK_TOTALS.failed}
            icon={Radio}
            trendTone="neutral"
            support="Failed deliveries"
            delay={0.1}
          />
          <KpiCard
            label="Success Rate"
            value={POSTBACK_TOTALS.successRate}
            suffix="%"
            decimals={1}
            icon={Radio}
            trendTone="neutral"
            support="Loaded delivery logs"
            delay={0.15}
          />
        </div>

        <Panel
          title="Postback Configuration"
          description="Paste your tracker URL and pick the events CrosX should notify."
          action={
            <label className="inline-flex cursor-pointer items-center gap-2 text-[13px] font-semibold">
              <input
                type="checkbox"
                checked={postbackEnabled}
                onChange={async (e) => {
                  try { await setPostbackEnabled(e.target.checked); }
                  catch (error) { toast.error(error instanceof Error ? error.message : "Could not update the postback."); }
                }}
                className="size-4 accent-[var(--brand)]"
              />
              Postback enabled
            </label>
          }
        >
          <div className="grid gap-4">
            <label className="grid gap-1.5">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                Postback URL
              </span>
              <div className="grid gap-2 sm:grid-cols-[minmax(0,1fr)_auto]">
                <input
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  className="h-11 w-full rounded-xl border border-input bg-surface-2/50 px-3 font-mono text-[12.5px] text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-soft"
                />
                <ActionButton
                  icon={Copy}
                  onClick={async () => {
                    const ok = await copyText(url);
                    if (ok) toast.success("Postback URL copied");
                    else toast.error("Unable to complete action");
                  }}
                >
                  Copy
                </ActionButton>
              </div>
            </label>

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                Trigger events
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {POSTBACK_EVENTS.map((e) => (
                  <Chip key={e} active={events.includes(e)} onClick={() => toggleEvent(e)}>
                    {e}
                  </Chip>
                ))}
              </div>
            </div>
          </div>
        </Panel>

        <PostbackSpeedAnalyzer endpoint={url} method="S2S" />

        <Panel
          title="Available Macros"
          description="Insert these tokens into your postback URL — CrosX replaces them at fire time."
          action={
            <ActionButton icon={HelpCircle} onClick={() => setMacroHelpOpen(true)}>
              Macro Help
            </ActionButton>
          }
        >
          <TableWrap>
            <thead>
              <tr>
                <Th>Macro</Th>
                <Th>Description</Th>
                <Th>Example</Th>
                <Th align="right">Action</Th>
              </tr>
            </thead>
            <tbody>
              {CAMPAIGN_MACROS.map((m) => (
                <Tr key={m.macro}>
                  <Td className="font-mono text-[12.5px] text-brand">{m.macro}</Td>
                  <Td className="text-muted-foreground">{m.desc}</Td>
                  <Td>
                    <code className="block max-w-[420px] truncate font-mono text-[11.5px] text-muted-foreground">
                      {m.example}
                    </code>
                  </Td>
                  <Td className="text-right">
                    <span className="inline-flex justify-end gap-2">
                      <ActionButton
                        variant="subtle"
                        icon={Copy}
                        onClick={async () => {
                          const ok = await copyText(m.macro);
                          if (ok) toast.success(`${m.macro} copied`);
                          else toast.error("Unable to complete action");
                        }}
                      >
                        Copy
                      </ActionButton>
                      <ActionButton
                        variant="subtle"
                        icon={Copy}
                        onClick={async () => {
                          const ok = await copyText(m.example);
                          if (ok) toast.success(`${m.macro} example copied`);
                          else toast.error("Unable to complete action");
                        }}
                      >
                        Example
                      </ActionButton>
                    </span>
                  </Td>
                </Tr>
              ))}
            </tbody>
          </TableWrap>
        </Panel>
      </div>

      <MacroHelperModal open={macroHelpOpen} onClose={() => setMacroHelpOpen(false)} />
    </>
  );
}
