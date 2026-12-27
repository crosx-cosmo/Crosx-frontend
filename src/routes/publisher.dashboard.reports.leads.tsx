import { createFileRoute } from "@tanstack/react-router";
import { Download, Users } from "lucide-react";
import { exportRows } from "@/lib/export-rows";
import { PageHeader } from "@/components/dashboard/DashboardShell";
import { dashboardHead } from "@/components/dashboard/head";
import { ActionButton, EmptyState, KpiCard, Panel, TableWrap, Td, Th, Tr } from "@/components/dashboard/kit";
import { inr } from "@/lib/publisher-data";
import { usePublisherData } from "@/components/dashboard/mock-store";

export const Route = createFileRoute("/publisher/dashboard/reports/leads")({
  component: Page,
  head: () => dashboardHead("Leads Report — CrosX Publisher", "Review real lead totals and conversion-event breakdowns from your CrosX reports."),
});

function Page() {
  const { leadBreakdown: LEAD_BREAKDOWN, leadTotals: LEAD_TOTALS } = usePublisherData();
  return <>
    <PageHeader eyebrow="Reports" title="Leads Report" description="Lead totals for registration and lead conversion events in the current reporting window." action={<ActionButton icon={Download} disabled={!LEAD_BREAKDOWN.length} onClick={() => exportRows("Leads report", "crosx-leads", LEAD_BREAKDOWN)}>Export CSV</ActionButton>} />
    <div className="grid gap-5">
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3"><KpiCard label="Total Leads" value={LEAD_TOTALS.total} icon={Users} support="Current reporting window" /><KpiCard label="Events Reporting Leads" value={LEAD_BREAKDOWN.length} icon={Users} trendTone="neutral" support="Real event groups" delay={0.05} /><KpiCard label="Lead-level Records" value="Not available" icon={Users} trendTone="neutral" support="Only aggregate counts are provided" delay={0.1} /></div>
      <Panel title="Leads by Conversion Event" description="Aggregate event counts only; qualification, rejection and contact-level details are not provided by the reporting service.">
        {LEAD_BREAKDOWN.length ? <TableWrap><thead><tr><Th>Event</Th><Th align="right">Leads</Th><Th align="right">All Conversions</Th><Th align="right">Approved Earnings</Th></tr></thead><tbody>{LEAD_BREAKDOWN.map((row) => <Tr key={row.event}><Td className="font-mono font-semibold">{row.event}</Td><Td className="text-right tabular-nums">{row.leads}</Td><Td className="text-right tabular-nums">{row.conversions}</Td><Td className="text-right font-semibold tabular-nums">{inr(row.earnings)}</Td></Tr>)}</tbody></TableWrap> : <EmptyState icon={Users} title="No leads in this period" description="Lead-event totals will appear here when conversions are recorded." />}
      </Panel>
    </div>
  </>;
}
