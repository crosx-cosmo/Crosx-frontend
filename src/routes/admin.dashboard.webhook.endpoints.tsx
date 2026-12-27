import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Activity, Globe, Plus, Timer, Zap } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/dashboard/DashboardShell";
import { dashboardHead } from "@/components/dashboard/head";
import { ActionButton, InlineSpinner, KpiCard, Panel, StatusBadge, TextField } from "@/components/dashboard/kit";
import { useAdminData } from "@/components/admin/AdminDataProvider";
import { createWebhook } from "@/lib/admin-actions";
import { AdminTable, type Column } from "@/components/admin/AdminTable";
import { toneFor } from "@/components/admin/tones";
import { WEBHOOK_ENDPOINTS, WEBHOOK_TOTALS, type WebhookEndpoint } from "@/lib/admin-data";

export const Route = createFileRoute("/admin/dashboard/webhook/endpoints")({
  component: Page,
  head: () =>
    dashboardHead(
      "Webhook Endpoints — CrosX Admin",
      "Manage the destinations that receive CrosX platform events in real time.",
    ),
});

const columns: Column<WebhookEndpoint>[] = [
  { key: "id", label: "ID", className: "font-mono text-[12.5px] whitespace-nowrap", render: (r) => r.id },
  { key: "label", label: "Endpoint", className: "whitespace-nowrap font-semibold", render: (r) => r.label },
  { key: "url", label: "URL", className: "font-mono text-[12.5px] whitespace-nowrap text-muted-foreground", render: (r) => r.url },
  { key: "events", label: "Events", align: "right", className: "tabular-nums", render: (r) => r.events },
  {
    key: "successRate",
    label: "Success Rate",
    align: "right",
    className: "tabular-nums whitespace-nowrap",
    render: (r) => (
      <span className={r.successRate >= 95 ? "font-semibold text-brand" : "text-muted-foreground"}>
        {r.successRate}%
      </span>
    ),
  },
  { key: "lastDelivery", label: "Last Delivery", className: "whitespace-nowrap tabular-nums text-muted-foreground", render: (r) => r.lastDelivery },
  { key: "createdAt", label: "Created", className: "whitespace-nowrap tabular-nums text-muted-foreground", render: (r) => r.createdAt },
  {
    key: "status",
    label: "Status",
    render: (r) => (
      <StatusBadge tone={toneFor(r.status)} dot>
        {r.status}
      </StatusBadge>
    ),
  },
];

function Page() {
  const { reload } = useAdminData();
  const [open, setOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({ name: "", url: "", events: "" });
  const live = WEBHOOK_ENDPOINTS.filter((e) => e.status === "Live").length;
  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!form.name.trim() || !/^https?:\/\/\S+$/i.test(form.url.trim())) {
      toast.error("Add a name and a valid http(s) URL.");
      return;
    }
    setSaving(true);
    try {
      await createWebhook({ name: form.name.trim(), url: form.url.trim(), events: form.events.split(",").map((e) => e.trim()).filter(Boolean), is_active: true });
      toast.success("Endpoint added");
      setForm({ name: "", url: "", events: "" });
      setOpen(false);
      await reload();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not add the endpoint.");
    } finally {
      setSaving(false);
    }
  };
  return (
    <>
      <PageHeader
        eyebrow="Webhook"
        title="Endpoints"
        description="Every destination subscribed to CrosX events, with health and delivery success at a glance."
        action={
          <ActionButton variant="solid" icon={Plus} onClick={() => setOpen((v) => !v)}>
            Add Endpoint
          </ActionButton>
        }
      />

      <div className="grid gap-5">
        {open ? (
          <Panel title="Add Endpoint" description="Active immediately after saving.">
            <form onSubmit={submit} className="grid gap-4 md:grid-cols-3">
              <TextField label="Name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              <TextField label="URL" type="url" required placeholder="https://" value={form.url} onChange={(e) => setForm({ ...form, url: e.target.value })} />
              <TextField label="Events (comma separated)" placeholder="conversion.created" value={form.events} onChange={(e) => setForm({ ...form, events: e.target.value })} />
              <div className="flex gap-2 md:col-span-3">
                <ActionButton type="submit" variant="solid" icon={Plus} disabled={saving}>{saving ? <InlineSpinner /> : null}Save Endpoint</ActionButton>
                <ActionButton type="button" onClick={() => setOpen(false)}>Cancel</ActionButton>
              </div>
            </form>
          </Panel>
        ) : null}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          <KpiCard label="Endpoints" value={WEBHOOK_TOTALS.endpoints} icon={Globe} trendTone="neutral" support={`${live} live, ${WEBHOOK_ENDPOINTS.length - live} paused`} delay={0} />
          <KpiCard label="Loaded Delivered (24h)" value={WEBHOOK_TOTALS.delivered24h} icon={Zap} trend={`${WEBHOOK_TOTALS.successRate}%`} support="Recent loaded deliveries only" delay={0.05} />
          <KpiCard label="Loaded Failed (24h)" value={WEBHOOK_TOTALS.failed24h} icon={Activity} trendTone="neutral" support="Recent loaded deliveries only" delay={0.1} />
          <KpiCard label="Avg Latency" value={WEBHOOK_TOTALS.avgLatency ?? "Not available"} suffix="ms" icon={Timer} trendTone="neutral" support="Measured deliveries" delay={0.15} />
        </div>

        <AdminTable
          title="Registered Endpoints"
          description="Filter by health status to find endpoints that need attention."
          rows={WEBHOOK_ENDPOINTS}
          columns={columns}
          rowKey={(r) => r.id}
          minWidth="82rem"
          label="endpoints"
          emptyIcon={Globe}
          searchPlaceholder="Endpoint name, URL, ID..."
          search={(r, t) =>
            r.label.toLowerCase().includes(t) || r.url.toLowerCase().includes(t) || r.id.toLowerCase().includes(t)
          }
          filters={[
            { key: "status", options: ["All Status", "Live", "Paused", "Failing"], match: (r, v) => r.status === v },
          ]}
        />
      </div>
    </>
  );
}
