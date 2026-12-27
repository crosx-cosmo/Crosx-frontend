import { createFileRoute } from "@tanstack/react-router";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { BadgeIndianRupee, Download, TrendingUp, Wallet } from "lucide-react";
import { exportRows } from "@/lib/export-rows";
import { PageHeader } from "@/components/dashboard/DashboardShell";
import { dashboardHead } from "@/components/dashboard/head";
import {
  ActionButton,
  KpiCard,
  Panel,
  StatusBadge,
  TableWrap,
  Td,
  Th,
  Tr,
} from "@/components/dashboard/kit";
import { WithdrawalSuite } from "@/components/dashboard/WithdrawPanel";
import { useSupabaseSession } from "@/lib/supabase-auth";
import { inr } from "@/lib/publisher-data";
import { usePublisherData } from "@/components/dashboard/mock-store";

export const Route = createFileRoute("/publisher/dashboard/payment/total-payout")({
  component: Page,
  head: () =>
    dashboardHead(
      "Total Payout — CrosX Publisher",
      "Lifetime earnings, settled payouts and month-by-month payment history on CrosX.",
    ),
});

function Page() {
  const { user } = useSupabaseSession();
  const { totals: ACCOUNT_TOTALS, invoices: INVOICES, monthlyEarnings: MONTHLY_EARNINGS } = usePublisherData();
  return (
    <>
      <PageHeader
        eyebrow="Payments"
        title="Total Payout"
        description="Lifetime earnings, settled payouts and a full month-by-month payment history."
        action={
          <ActionButton
            icon={Download}
            onClick={() => exportRows("Payout statement","crosx-payouts",INVOICES)}
          >
            Export Statement
          </ActionButton>
        }
      />

      <div className="grid gap-5">
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          <KpiCard
            label="Lifetime Earnings"
            value={ACCOUNT_TOTALS.totalEarnings}
            prefix="₹"
            icon={BadgeIndianRupee}
            support="Approved and paid earnings"
            delay={0}
          />
          <KpiCard
            label="Paid Out"
            value={ACCOUNT_TOTALS.paidPayout}
            prefix="₹"
            icon={Wallet}
            trend="Settled"
            support={`${INVOICES.filter((invoice) => invoice.status === "paid").length} paid requests`}
            delay={0.05}
          />
          <KpiCard
            label="This Month"
            value={ACCOUNT_TOTALS.earnings}
            prefix="₹"
            icon={TrendingUp}
            support={`${inr(ACCOUNT_TOTALS.lastMonthEarnings)} last month`}
            delay={0.1}
          />
          <KpiCard
            label="Pending"
            value={ACCOUNT_TOTALS.pendingPayout}
            prefix="₹"
            icon={Wallet}
            trend="On hold"
            trendTone="neutral"
            support={`${inr(ACCOUNT_TOTALS.availableBalance)} available`}
            delay={0.15}
          />
        </div>

        <WithdrawalSuite userId={user?.id ?? null} />

        <Panel title="Earnings Trend" description="Approved earnings for the current and previous calendar months.">
          <div className="h-[16rem] w-full sm:h-[19rem]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={MONTHLY_EARNINGS} margin={{ top: 8, right: 6, left: -12, bottom: 0 }}>
                <CartesianGrid stroke="var(--grid-line)" vertical={false} />
                <XAxis
                  dataKey="month"
                  stroke="var(--muted-foreground)"
                  tickLine={false}
                  axisLine={false}
                  fontSize={11}
                />
                <YAxis
                  stroke="var(--muted-foreground)"
                  tickLine={false}
                  axisLine={false}
                  fontSize={11}
                  width={54}
                  tickFormatter={(v: number) => `${Math.round(v / 1000)}k`}
                />
                <Tooltip
                  formatter={(v: number) => [inr(v), "Earnings"]}
                  contentStyle={{
                    background: "var(--popover)",
                    border: "1px solid var(--hairline)",
                    borderRadius: "0.875rem",
                    color: "var(--popover-foreground)",
                    fontSize: 12,
                  }}
                  cursor={{ fill: "var(--brand)", fillOpacity: 0.08 }}
                />
                <Bar
                  dataKey="earnings"
                  fill="var(--brand)"
                  radius={[8, 8, 4, 4]}
                  animationDuration={700}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Panel>

        <Panel title="Withdrawal History" description="Your loaded withdrawal requests and their current statuses.">
          <TableWrap>
            <thead>
              <tr>
                <Th>Invoice</Th>
                <Th>Period</Th>
                <Th align="right">Amount</Th>
                <Th>Status</Th>
              </tr>
            </thead>
            <tbody>
              {INVOICES.map((i) => (
                <Tr key={i.id}>
                  <Td className="font-mono text-[12.5px]">{i.id}</Td>
                  <Td className="font-semibold">{i.period}</Td>
                  <Td className="text-right font-semibold tabular-nums">{inr(i.amount)}</Td>
                  <Td>
                    <StatusBadge tone={i.status === "paid" ? "success" : i.status === "rejected" ? "danger" : "warn"} dot>
                      {i.status.replaceAll("_", " ")}
                    </StatusBadge>
                  </Td>
                </Tr>
              ))}
            </tbody>
          </TableWrap>
        </Panel>
      </div>
    </>
  );
}
