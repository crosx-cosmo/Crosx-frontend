import { createFileRoute } from "@tanstack/react-router";
import { Banknote, CircleDollarSign, Download, TrendingUp, Wallet } from "lucide-react";
import { exportRows } from "@/lib/export-rows";
import { PageHeader } from "@/components/dashboard/DashboardShell";
import { dashboardHead } from "@/components/dashboard/head";
import { ActionButton, KpiCard, Panel } from "@/components/dashboard/kit";
import { FinanceBars, ShareList } from "@/components/admin/FinanceBars";
import { ADMIN_TOTALS, REVENUE_BY_ADVERTISER, num } from "@/lib/admin-data";

export const Route = createFileRoute("/admin/dashboard/earning/revenue")({
  component: Page,
  head: () => dashboardHead("Publisher Earnings — CrosX Admin", "Approved publisher conversion earnings and real withdrawal totals."),
});

function Page() {
  return <>
    <PageHeader eyebrow="Earning" title="Publisher Earnings" description="Approved conversion payouts recorded for publishers. Advertiser billing, revenue and platform margin are not available from the reporting service." action={<ActionButton icon={Download} disabled={!REVENUE_BY_ADVERTISER.length} onClick={() => exportRows("Publisher earnings report", "crosx-publisher-earnings", REVENUE_BY_ADVERTISER)}>Export Report</ActionButton>} />
    <div className="grid gap-5">
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <KpiCard label="Approved Earnings" value={ADMIN_TOTALS.totalRevenue} prefix="₹" icon={CircleDollarSign} support="Current calendar month" />
        <KpiCard label="Paid Withdrawals" value={ADMIN_TOTALS.totalPaid} prefix="₹" icon={Banknote} trendTone="neutral" support="Loaded settled requests" delay={0.05} />
        <KpiCard label="Open Withdrawals" value={ADMIN_TOTALS.pendingPayout} prefix="₹" icon={Wallet} trendTone="neutral" support="Amount currently on hold" delay={0.1} />
        <KpiCard label="Conversions" value={ADMIN_TOTALS.conversions} icon={TrendingUp} support={`EPC ₹${ADMIN_TOTALS.epc}`} delay={0.15} />
      </div>
      <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <Panel title="Approved Earnings by Month" description="Current and previous calendar months."><FinanceBars metric="revenue" /></Panel>
        <Panel title="Approved Earnings by Campaign" description="Campaigns with recorded approved publisher payouts."><ShareList items={REVENUE_BY_ADVERTISER.map((row) => ({ label: row.campaign, amount: row.revenue, share: row.share, caption: `${num(row.conversions)} conversions` }))} /></Panel>
      </div>
    </div>
  </>;
}
