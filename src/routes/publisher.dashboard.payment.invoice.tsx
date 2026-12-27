import { usePublisherData } from "@/components/dashboard/mock-store";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Download, Eye, FileText } from "lucide-react";
import { exportRows } from "@/lib/export-rows";
import { PageHeader } from "@/components/dashboard/DashboardShell";
import { dashboardHead } from "@/components/dashboard/head";
import {
  ActionButton,
  Modal,
  Panel,
  StatusBadge,
  TableWrap,
  Td,
  Th,
  Tr,
} from "@/components/dashboard/kit";
import { inr, type Invoice } from "@/lib/publisher-data";

export const Route = createFileRoute("/publisher/dashboard/payment/invoice")({
  component: Page,
  head: () =>
    dashboardHead(
      "Withdrawal Statements — CrosX Publisher",
      "View and download withdrawal records; these statements are not tax invoices.",
    ),
});

function Page() {
  const { invoices: INVOICES, profile: INITIAL_PROFILE } = usePublisherData();
  const [open, setOpen] = useState<Invoice | null>(null);

  return (
    <>
      <PageHeader
        eyebrow="Payments"
        title="Withdrawal Statements"
        description="View withdrawal request records and download statements. These are not tax invoices."
      />

      <Panel
        title={`${INVOICES.length} loaded statements`}
        description="Based on loaded withdrawal requests and their current status."
      >
        <TableWrap>
          <thead>
            <tr>
              <Th>Reference</Th>
              <Th>Period</Th>
              <Th align="right">Amount</Th>
              <Th>Status</Th>
              <Th align="right">Actions</Th>
            </tr>
          </thead>
          <tbody>
            {INVOICES.map((i) => (
              <Tr key={i.id}>
                <Td className="font-mono text-[12.5px]">{i.id}</Td>
                <Td className="font-semibold">{i.period}</Td>
                <Td className="text-right font-semibold tabular-nums">{inr(i.amount)}</Td>
                <Td>
                  <StatusBadge tone={i.status === "paid" ? "success" : "warn"} dot>
                    {i.status}
                  </StatusBadge>
                </Td>
                <Td className="text-right">
                  <span className="inline-flex justify-end gap-1.5">
                    <ActionButton variant="subtle" icon={Eye} onClick={() => setOpen(i)}>
                      View
                    </ActionButton>
                    <ActionButton
                      variant="subtle"
                      icon={Download}
                      onClick={() => exportRows(`Withdrawal ${i.id}`,`crosx-statement-${i.id}`,[i])}
                    >
                      CSV
                    </ActionButton>
                  </span>
                </Td>
              </Tr>
            ))}
          </tbody>
        </TableWrap>
      </Panel>

      <Modal
        open={open !== null}
        onClose={() => setOpen(null)}
        title={open ? `Withdrawal ${open.id}` : "Withdrawal Statement"}
        description={open ? `${open.period} withdrawal request` : undefined}
        footer={
          <ActionButton
            variant="solid"
            icon={Download}
            className="w-full sm:w-auto"
            disabled={!open}
            onClick={() => { if (open) exportRows("Withdrawal Statement",`crosx-statement-${open.id}`,[open]); }}
          >
            Download CSV
          </ActionButton>
        }
      >
        {open && (
          <div className="grid gap-4">
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-hairline bg-surface-2/40 p-4">
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                  Account
                </p>
                <p className="mt-1.5 text-sm font-bold">{INITIAL_PROFILE.fullName}</p>
                <p className="text-xs text-muted-foreground">{INITIAL_PROFILE.publisherId}</p>
                <p className="text-xs text-muted-foreground">{INITIAL_PROFILE.email}</p>
              </div>
              <div className="rounded-2xl border border-hairline bg-surface-2/40 p-4">
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                  Statement Source
                </p>
                <p className="mt-1.5 text-sm font-bold">CrosX Media Network</p>
                <p className="text-xs text-muted-foreground">Withdrawal request record — not a tax invoice</p>

              </div>
            </div>

            <div className="rounded-2xl border border-hairline bg-surface-2/40 p-4">
              <div className="flex items-center justify-between gap-3 text-sm">
                <span className="flex items-center gap-2 font-semibold">
                  <FileText className="size-4 text-brand" aria-hidden="true" />
                  Performance marketing payout
                </span>
                <span className="font-semibold tabular-nums">{inr(open.amount)}</span>
              </div>
              <div className="mt-3 flex items-center justify-between gap-3 border-t border-hairline pt-3 text-sm">
                <span className="font-display font-bold">Total</span>
                <span className="font-display text-lg font-black tabular-nums text-brand">
                  {inr(open.amount)}
                </span>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}
