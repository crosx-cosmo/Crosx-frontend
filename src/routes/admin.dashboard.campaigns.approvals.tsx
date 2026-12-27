import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { CheckCheck, Check, Clock, X, Users } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/dashboard/DashboardShell";
import { dashboardHead } from "@/components/dashboard/head";
import { ActionButton, EmptyState, KpiCard, Panel, StatusBadge } from "@/components/dashboard/kit";
import { APPROVAL_REQUESTS } from "@/lib/admin-data";
import { decideApproval } from "@/lib/admin-actions";
import { useAdminData } from "@/components/admin/AdminDataProvider";

export const Route = createFileRoute("/admin/dashboard/campaigns/approvals")({
  component: Page,
  head: () =>
    dashboardHead(
      "Approval Requests — CrosX Admin",
      "Review publisher requests to join CrosX campaigns and approve or decline them.",
    ),
});

function Page() {
  const [decided, setDecided] = useState<Record<string, "approved" | "declined">>({});
  const { reload } = useAdminData();
  const [busy, setBusy] = useState(false);
  const open = APPROVAL_REQUESTS.filter((r) => (r.status ?? "pending") === "pending" && !decided[r.id]);
  const approved = APPROVAL_REQUESTS.filter((r) => r.status === "approved").length;
  const declined = APPROVAL_REQUESTS.filter((r) => r.status === "rejected").length;

  const decide = async (id: string, publisher: string, action: "approved" | "declined") => {
    setBusy(true);
    try {
      await decideApproval(id, action === "approved" ? "approved" : "rejected");
      setDecided((p) => ({ ...p, [id]: action }));
      toast.success(`${publisher} ${action}`);
      await reload();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not save the decision.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <PageHeader
        eyebrow="Campaign"
        title="Approval Requests"
        description="Publishers waiting for access to campaigns — review traffic quality before approving."
        action={
          <ActionButton
            variant="solid"
            icon={CheckCheck}
            disabled={busy || open.length === 0}
            onClick={async () => {
              setBusy(true);
              try {
                const results = await Promise.allSettled(open.map((r) => decideApproval(r.id, "approved")));
                const ok = open.filter((_, i) => results[i]?.status === "fulfilled");
                setDecided((p) => ({ ...p, ...Object.fromEntries(ok.map((r) => [r.id, "approved" as const])) }));
                if (ok.length === open.length) toast.success(`${ok.length} requests approved`);
                else toast.error(`${ok.length} of ${open.length} approved; the rest failed.`);
                await reload();
              } finally {
                setBusy(false);
              }
            }}
          >
            Approve All
          </ActionButton>
        }
      />

      <div className="grid gap-5">
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          <KpiCard label="Waiting Review" value={open.length} icon={Clock} trendTone="neutral" support="Loaded pending requests" delay={0} />
          <KpiCard label="Loaded Approved" value={approved} icon={Check}  trendTone="neutral" support="Loaded request records" delay={0.05} />
          <KpiCard label="Loaded Declined" value={declined} icon={X} trendTone="neutral" support="Loaded request records" delay={0.1} />
          <KpiCard label="Requesting Publishers" value={new Set(APPROVAL_REQUESTS.map((r) => r.publisherId)).size} icon={Users} trendTone="neutral" support="Unique accounts" delay={0.15} />
        </div>

        <Panel title="Pending Requests" description="Each card shows the publisher's traffic profile and note.">
          {open.length === 0 ? (
            <EmptyState
              icon={CheckCheck}
              title="Approval queue is clear"
              description="Every publisher request has been reviewed."
            />
          ) : (
            <ul className="grid gap-4 lg:grid-cols-2">
              {open.map((r) => (
                <li
                  key={r.id}
                  className="rounded-2xl border border-hairline bg-surface-2/35 p-4 transition-[border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-brand/45"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="truncate font-display text-[15px] font-bold">{r.publisher}</p>
                      <p className="truncate text-xs text-muted-foreground">
                        {r.publisherId} • requested {r.requestedAt}
                      </p>
                    </div>
                    <StatusBadge tone="warn" dot>
                      Pending
                    </StatusBadge>
                  </div>

                  <dl className="mt-3 grid grid-cols-2 gap-2.5">
                    {[
                      { label: "Campaign", value: r.campaign },
                      { label: "Traffic", value: r.traffic },
                      { label: "Geo", value: r.geo },
                      { label: "Volume", value: r.monthlyVolume },
                    ].map((s) => (
                      <div key={s.label} className="rounded-xl border border-hairline bg-surface/60 p-2.5">
                        <dt className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                          {s.label}
                        </dt>
                        <dd className="mt-0.5 truncate text-[13px] font-semibold">{s.value}</dd>
                      </div>
                    ))}
                  </dl>

                  <p className="mt-3 rounded-xl border border-dashed border-hairline bg-surface/40 p-3 text-xs text-muted-foreground">
                    “{r.note}”
                  </p>

                  <div className="mt-3.5 flex flex-wrap gap-2">
                    <ActionButton
                      variant="solid"
                      icon={Check}
                      disabled={busy}
                      onClick={() => decide(r.id, r.publisher, "approved")}
                    >
                      Approve
                    </ActionButton>
                    <ActionButton icon={X} disabled={busy} onClick={() => decide(r.id, r.publisher, "declined")}>
                      Decline
                    </ActionButton>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Panel>
      </div>
    </>
  );
}
