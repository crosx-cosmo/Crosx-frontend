import { BadgeIndianRupee, MousePointerClick, Target, TrendingUp, Wallet, Zap } from "lucide-react";
import type { ReactNode } from "react";
import { KpiCard, KpiCardSkeleton, KpiCardUnavailable } from "./kit";
import type { PublisherCorePart } from "@/lib/publisher-api";
import { inr, num } from "@/lib/publisher-data";
import { usePublisherMock } from "./mock-store";

export function KpiGrid() {
  const { snapshot, core, failedCore } = usePublisherMock();
  const A = snapshot.totals;
  // Each card appears the moment the requests behind its own numbers are back; the rest keep their placeholder.
  // A card whose data did not arrive says so instead of showing a zero.
  const card = (needs: PublisherCorePart[], label: string, node: ReactNode) => {
    if (needs.every((part) => core.includes(part))) return node;
    if (needs.some((part) => failedCore.includes(part))) return <KpiCardUnavailable label={label} />;
    return <KpiCardSkeleton />;
  };
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
      {card(["campaigns"], "Total Campaigns", <KpiCard label="Total Campaigns" value={A.totalCampaigns} icon={Target} support="Available in the marketplace" delay={0} />)}
      {card(["campaigns"], "Active Campaigns", <KpiCard label="Active Campaigns" value={A.activeCampaigns} icon={Zap} support="Approved and joined" delay={0.05} />)}
      {card(["month", "week"], "Monthly Clicks", <KpiCard label="Monthly Clicks" value={A.monthlyClicks} icon={MousePointerClick} support={`${num(A.weeklyClicks)} in the last 7 days`} caption="Current calendar month" delay={0.1} />)}
      {card(["month", "week"], "Conversions", <KpiCard label="Conversions" value={A.conversions} icon={TrendingUp} support={`${num(A.weeklyConversions)} in the last 7 days`} caption="Current calendar month" delay={0.15} />)}
      {card(["month", "week"], "Approved Earnings", <KpiCard label="Approved Earnings" value={A.earnings} prefix="₹" icon={BadgeIndianRupee} support={`${inr(A.weeklyEarnings)} in the last 7 days`} caption="Current calendar month" delay={0.2} />)}
      {card(["wallet"], "Withdrawals on Hold", <KpiCard label="Withdrawals on Hold" value={A.pendingPayout} prefix="₹" icon={Wallet} trendTone="neutral" support={`${inr(A.availableBalance)} available`} caption="Open withdrawal requests" delay={0.25} />)}
    </div>
  );
}
