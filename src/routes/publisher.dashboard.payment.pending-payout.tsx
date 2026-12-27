import { createFileRoute } from "@tanstack/react-router";
import { Info, Wallet } from "lucide-react";
import { PageHeader } from "@/components/dashboard/DashboardShell";
import { dashboardHead } from "@/components/dashboard/head";
import { EmptyState, KpiCard, Panel, StatusBadge, TableWrap, Td, Th, Tr } from "@/components/dashboard/kit";
import { inr } from "@/lib/publisher-data";
import { usePublisherData } from "@/components/dashboard/mock-store";

export const Route = createFileRoute("/publisher/dashboard/payment/pending-payout")({
  component: Page,
  head: () => dashboardHead("Pending Payout — CrosX Publisher", "Track open withdrawal requests and your available wallet balance."),
});

function Page() {
  const { totals: ACCOUNT_TOTALS, payoutPolicy: PAYOUT_POLICY, pendingBreakdown: PENDING_BREAKDOWN } = usePublisherData();
  const minimum = PAYOUT_POLICY?.minimum_withdrawal ?? 0;
  const eligible = PAYOUT_POLICY?.withdrawals_enabled === true && ACCOUNT_TOTALS.availableBalance >= minimum;

  return (
    <>
      <PageHeader eyebrow="Payments" title="Pending Payout" description="Open withdrawal requests, available balance and the current withdrawal policy." />
      <div className="grid gap-5">
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
          <KpiCard label="On Hold" value={ACCOUNT_TOTALS.pendingPayout} prefix="₹" icon={Wallet} trendTone="neutral" support={`${PENDING_BREAKDOWN.length} open requests`} />
          <KpiCard label="Available Balance" value={ACCOUNT_TOTALS.availableBalance} prefix="₹" icon={Wallet} trendTone="neutral" support="Available to withdraw" delay={0.05} />
          <KpiCard label="Minimum Withdrawal" value={PAYOUT_POLICY ? minimum : "—"} prefix={PAYOUT_POLICY ? "₹" : ""} icon={Info} trend={PAYOUT_POLICY ? (eligible ? "Eligible" : "Not eligible") : undefined} trendTone="neutral" support={PAYOUT_POLICY?.withdrawals_enabled ? "Based on available balance" : "Withdrawals are currently disabled"} delay={0.1} />
        </div>
        <Panel title="Open Withdrawal Requests" description="Real requests loaded from your account. No payout date is promised until its status changes.">
          {PENDING_BREAKDOWN.length ? <TableWrap><thead><tr><Th>Request</Th><Th align="right">Amount</Th><Th>Status</Th></tr></thead><tbody>{PENDING_BREAKDOWN.map((row) => <Tr key={row.reference}><Td className="font-mono font-semibold">{row.reference}</Td><Td className="text-right font-semibold tabular-nums">{inr(row.amount)}</Td><Td><StatusBadge tone="warn" dot>{row.status}</StatusBadge></Td></Tr>)}</tbody></TableWrap> : <EmptyState icon={Wallet} title="No open withdrawals" description="Your open withdrawal requests will appear here." />}
        </Panel>
      </div>
    </>
  );
}
