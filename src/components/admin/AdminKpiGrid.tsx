import { CircleDollarSign, MousePointerClick, Target, Users, Wallet } from "lucide-react";
import type { ReactNode } from "react";
import { KpiCard, KpiCardSkeleton } from "@/components/dashboard/kit";
import { ADMIN_TOTALS, PAYMENT_TOTALS, num } from "@/lib/admin-data";
import type { AdminCorePart } from "@/lib/admin-api";
import { useAdminData } from "./AdminDataProvider";

export function AdminKpiGrid() {
  // Read at render time: the totals are replaced whenever the workspace data loads or refreshes.
  const A = ADMIN_TOTALS;
  const { core, failedCore } = useAdminData();
  // Each card appears the moment the requests behind its own numbers are back; the rest keep their placeholder.
  // A card whose data did not arrive says so instead of showing a zero.
  const card = (needs: AdminCorePart[], label: string, node: ReactNode) => {
    if (needs.every((part) => core.includes(part))) return node;
    if (!needs.some((part) => failedCore.includes(part))) return <KpiCardSkeleton />;
    return (
      <div className="glass rounded-2xl p-4 sm:p-5" role="alert">
        <p className="text-xs font-semibold text-muted-foreground">{label}</p>
        <p className="mt-3 text-sm font-semibold">Not available right now</p>
        <p className="mt-1 text-xs text-muted-foreground">Refresh the page to try again.</p>
      </div>
    );
  };
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
      {card(["summary"], "Approved Publisher Earnings", <KpiCard label="Approved Publisher Earnings" value={A.totalRevenue} prefix="₹" icon={CircleDollarSign} support="Current calendar month" caption="Approved conversion payouts" />)}
      {card(["withdrawals"], "Paid Withdrawals", <KpiCard label="Paid Withdrawals" value={A.totalPaid} prefix="₹" icon={Wallet} support={`${PAYMENT_TOTALS.paidPublishers} ${PAYMENT_TOTALS.paidPublishers === 1 ? "publisher" : "publishers"} paid`} caption="Loaded settled requests" />)}
      {card(["summary", "publishers"], "Publishers", <KpiCard label="Publishers" value={A.publishers} icon={Users} support={`${A.activePublishers} active · ${A.pendingPublishers} pending`} caption="Real account statuses" />)}
      {card(["summary", "campaigns", "approvals"], "Campaigns", <KpiCard label="Campaigns" value={A.campaigns} icon={Target} support={`${A.activeCampaigns} live right now`} caption={`${A.approvalRequests} approval ${A.approvalRequests === 1 ? "request" : "requests"} waiting`} />)}
      {card(["summary"], "Monthly Clicks", <KpiCard label="Monthly Clicks" value={A.monthlyClicks} icon={MousePointerClick} support={`${num(A.conversions)} conversions`} caption={`${A.approvalRate}% approval rate`} />)}
      {card(["withdrawals"], "Withdrawals on Hold", <KpiCard label="Withdrawals on Hold" value={A.pendingPayout} prefix="₹" icon={Wallet} trendTone="neutral" support="Open withdrawal requests" caption="No settlement date is inferred" />)}
    </div>
  );
}
