import { createFileRoute } from "@tanstack/react-router";
import { CircleDollarSign, Coins, Download, TrendingUp, Wallet } from "lucide-react";
import { exportRows } from "@/lib/export-rows";
import { PageHeader } from "@/components/dashboard/DashboardShell";
import { dashboardHead } from "@/components/dashboard/head";
import { ActionButton, KpiCard, Panel } from "@/components/dashboard/kit";
import { FinanceBars } from "@/components/admin/FinanceBars";
import { ADMIN_TOTALS, MONTHLY_FINANCE, inr } from "@/lib/admin-data";

export const Route = createFileRoute("/admin/dashboard/earning/net")({
  component: Page,
  head: () => dashboardHead("Earnings Analysis — CrosX Admin", "Compare real approved publisher earnings and paid withdrawals by month."),
});

function Page() {
  const latest = MONTHLY_FINANCE[MONTHLY_FINANCE.length - 1];
  return <>
    <PageHeader eyebrow="Earning" title="Earnings Analysis" description="Compare approved publisher earnings with settled withdrawals. Net platform earnings and advertiser margins cannot be calculated without advertiser billing data." action={<ActionButton icon={Download} disabled={!MONTHLY_FINANCE.length} onClick={() => exportRows("Earnings report", "crosx-earnings", MONTHLY_FINANCE)}>Export Report</ActionButton>} />
    <div className="grid gap-5">
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <KpiCard label="Approved Earnings" value={ADMIN_TOTALS.totalRevenue} prefix="₹" icon={CircleDollarSign} support="Current calendar month" />
        <KpiCard label="Paid Withdrawals" value={latest?.paid ?? 0} prefix="₹" icon={Wallet} trendTone="neutral" support={latest?.month ?? "Current month"} delay={0.05} />
        <KpiCard label="Open Withdrawals" value={ADMIN_TOTALS.pendingPayout} prefix="₹" icon={Coins} trendTone="neutral" support="Current amount on hold" delay={0.1} />
        <KpiCard label="Earnings per Click" value={ADMIN_TOTALS.epc} prefix="₹" decimals={4} icon={TrendingUp} trendTone="neutral" support="Approved payouts ÷ clicks" delay={0.15} />
      </div>
      <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <Panel title="Monthly Comparison" description="Approved publisher earnings, not advertiser revenue."><FinanceBars metric="revenue" /></Panel>
        <Panel title="Monthly Details" description="Withdrawals are assigned to the month in which their paid status was updated."><ul className="grid gap-3">{MONTHLY_FINANCE.map((row) => <li key={row.month} className="rounded-2xl border border-hairline bg-surface-2/35 p-3.5"><p className="text-[13px] font-semibold">{row.month}</p><p className="mt-1 text-xs text-muted-foreground">Approved earnings {inr(row.revenue)} · Paid withdrawals {inr(row.paid)}</p></li>)}</ul></Panel>
      </div>
    </div>
  </>;
}
