import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Activity, Check, Copy, Radio, Timer } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/dashboard/DashboardShell";
import { dashboardHead } from "@/components/dashboard/head";
import { ActionButton, KpiCard, Panel, StatusBadge, TextField } from "@/components/dashboard/kit";
import { GLOBAL_POSTBACK_URL, POSTBACK_MACROS, POSTBACK_TOTALS } from "@/lib/admin-data";

export const Route = createFileRoute("/admin/dashboard/postback/global")({
  component: Page,
  head: () =>
    dashboardHead(
      "Global Postback — CrosX Admin",
      "Copy the advertiser conversion endpoint and review real postback delivery statistics.",
    ),
});

function Page() {
  const [copied, setCopied] = useState<string | null>(null);

  const copy = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(value);
      toast.success("Copied to clipboard");
      setTimeout(() => setCopied(null), 1600);
    } catch {
      toast.error("Copy failed — select the text manually");
    }
  };

  return (
    <>
      <PageHeader
        eyebrow="Postback"
        title="Global Postback"
        description="Advertisers use this inbound endpoint to report conversions to CrosX. Share the URL with its placeholders intact."
      />

      <div className="grid gap-5">
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          <KpiCard label="Postbacks Fired" value={POSTBACK_TOTALS.fired} icon={Radio} support="Last 30 days" delay={0} />
          <KpiCard label="Delivered" value={POSTBACK_TOTALS.delivered} icon={Check} trend={`${POSTBACK_TOTALS.successRate}%`} support="Successful responses" delay={0.05} />
          <KpiCard label="Failed" value={POSTBACK_TOTALS.failed} icon={Activity} trendTone="neutral" support="Unsuccessful responses" delay={0.1} />
          <KpiCard label="Avg Latency" value={POSTBACK_TOTALS.avgLatency ?? "Not available"} suffix="ms" icon={Timer} trendTone="neutral" support="Measured response time" delay={0.15} />
        </div>

        <Panel
          title="Advertiser Postback URL"
          description="This is the inbound CrosX endpoint, not an editable publisher tracker URL. Keep {secret} as a placeholder when sharing it; the real secret is configured privately and never displayed here. The click ID {c} is enough to match a conversion, and no status needs to be written: an advertiser that reports a status sends its own, otherwise CrosX records the conversion as approved."
        >
          <div className="grid gap-4">
            <TextField
              label="Inbound postback endpoint"
              value={GLOBAL_POSTBACK_URL}
              readOnly
              aria-label="Inbound advertiser postback endpoint"
              className="font-mono text-[12.5px]"
              onFocus={(event) => event.currentTarget.select()}
            />
            <div>
              <ActionButton icon={copied === GLOBAL_POSTBACK_URL ? Check : Copy} onClick={() => copy(GLOBAL_POSTBACK_URL)}>
                {copied === GLOBAL_POSTBACK_URL ? "Copied" : "Copy URL"}
              </ActionButton>
            </div>
          </div>
        </Panel>

        <Panel title="Supported Parameters" description="Required parameters are already in the URL above. Optional ones are added only when the advertiser sends that value.">
          <ul className="grid gap-3 sm:grid-cols-2">
            {POSTBACK_MACROS.map((item) => (
              <li
                key={item.macro}
                className="flex items-start justify-between gap-3 rounded-2xl border border-hairline bg-surface-2/35 p-3.5 transition-[border-color] duration-300 hover:border-brand/45"
              >
                <div className="min-w-0">
                  <p className="flex flex-wrap items-center gap-2 font-mono text-[13px] font-semibold text-brand">
                    {item.macro}
                    <StatusBadge tone={item.required ? "brand" : "neutral"}>{item.required ? "Required" : "Optional"}</StatusBadge>
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">{item.description}</p>
                </div>
                <ActionButton
                  variant="subtle"
                  icon={copied === item.macro ? Check : Copy}
                  onClick={() => copy(item.macro)}
                >
                  {copied === item.macro ? "Copied" : "Copy"}
                </ActionButton>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </>
  );
}
