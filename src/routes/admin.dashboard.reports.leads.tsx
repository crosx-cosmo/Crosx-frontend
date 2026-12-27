import { createFileRoute } from "@tanstack/react-router";
import { Download, Users } from "lucide-react";
import { exportRows } from "@/lib/export-rows";
import { PageHeader } from "@/components/dashboard/DashboardShell";
import { dashboardHead } from "@/components/dashboard/head";
import { ActionButton, KpiCard, Panel } from "@/components/dashboard/kit";
import { AdminTable, type Column } from "@/components/admin/AdminTable";
import { ADMIN_TOTALS, LEAD_BREAKDOWN, type LeadAggregate } from "@/lib/admin-data";

export const Route = createFileRoute("/admin/dashboard/reports/leads")({
  component: Page,
  head: () => dashboardHead("Leads Report — CrosX Admin", "Real network lead totals grouped by conversion event."),
});

const columns: Column<LeadAggregate>[] = [
  { key: "event", label: "Event", className: "font-mono font-semibold", render: (row) => row.event },
  { key: "leads", label: "Leads", align: "right", render: (row) => row.leads },
  { key: "conversions", label: "All Conversions", align: "right", render: (row) => row.conversions },
  { key: "approved", label: "Approved", align: "right", render: (row) => row.approved },
  { key: "pending", label: "Pending", align: "right", render: (row) => row.pending },
  { key: "rejected", label: "Rejected", align: "right", render: (row) => row.rejected },
];

function Page() {
  return <>
    <PageHeader eyebrow="Reports" title="Leads Report" description="Aggregate registration and lead events. Contact details, quality scores and duplicate status are not available from this report." action={<ActionButton icon={Download} disabled={!LEAD_BREAKDOWN.length} onClick={() => exportRows("Leads", "crosx-admin-leads", LEAD_BREAKDOWN)}>Export CSV</ActionButton>} />
    <div className="grid gap-5">
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3"><KpiCard label="Total Leads" value={ADMIN_TOTALS.leads} icon={Users} support="Current reporting window" /><KpiCard label="Events Reporting Leads" value={LEAD_BREAKDOWN.length} icon={Users} trendTone="neutral" support="Real event groups" delay={0.05} /><KpiCard label="Lead-level Records" value="Not available" icon={Users} trendTone="neutral" support="Only aggregate counts are provided" delay={0.1} /></div>
      <AdminTable title="Leads by Conversion Event" description="Real aggregate counts; no fabricated qualification or duplicate statuses." rows={LEAD_BREAKDOWN} columns={columns} rowKey={(row) => row.event} label="event groups" emptyIcon={Users} searchPlaceholder="Event name..." search={(row, term) => row.event.toLowerCase().includes(term)} />
    </div>
  </>;
}
