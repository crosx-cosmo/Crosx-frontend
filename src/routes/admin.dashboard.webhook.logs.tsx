import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useEffect, useState } from "react";
import { Check, Download, ScrollText, Timer, X } from "lucide-react";
import { exportRows } from "@/lib/export-rows";
import { PageHeader } from "@/components/dashboard/DashboardShell";
import { dashboardHead } from "@/components/dashboard/head";
import { ActionButton, InlineSpinner, KpiCard, Panel, StatusBadge } from "@/components/dashboard/kit";
import { AdminTable, type Column } from "@/components/admin/AdminTable";
import { WEBHOOK_ENDPOINTS } from "@/lib/admin-data";
import { listWebhookDeliveries, type WebhookDelivery } from "@/lib/panel-api";

export const Route = createFileRoute("/admin/dashboard/webhook/logs")({
  component: Page,
  head: () => dashboardHead("Webhook Delivery Logs — CrosX Admin", "Inspect every webhook delivery attempt with status code, latency and retry count."),
});

type DeliveryRow = { id: string; endpoint: string; event: string; http: string; status: string; ok: boolean; latencyMs: number | null; attempt: number; timestamp: string; error: string };
const columns: Column<DeliveryRow>[] = [
  { key: "id", label: "Delivery ID", className: "font-mono text-[12.5px] whitespace-nowrap", render: (row) => row.id },
  { key: "endpoint", label: "Endpoint", className: "whitespace-nowrap font-semibold", render: (row) => row.endpoint },
  { key: "event", label: "Event", className: "whitespace-nowrap font-mono text-[12.5px] text-brand", render: (row) => row.event },
  { key: "status", label: "Status", render: (row) => <StatusBadge tone={row.ok ? "success" : row.status === "failed" ? "danger" : "warn"} dot>{row.status}</StatusBadge> },
  { key: "http", label: "HTTP", align: "right", render: (row) => row.http },
  { key: "latencyMs", label: "Latency", align: "right", className: "tabular-nums whitespace-nowrap", render: (row) => row.latencyMs === null ? "—" : `${row.latencyMs} ms` },
  { key: "attempt", label: "Attempts", align: "right", className: "tabular-nums", render: (row) => row.attempt },
  { key: "timestamp", label: "Created At", className: "whitespace-nowrap tabular-nums text-muted-foreground", render: (row) => row.timestamp },
];

function Page() {
  const [deliveries, setDeliveries] = useState<WebhookDelivery[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const load = useCallback(async () => {
    setLoading(true);
    try { setDeliveries(await listWebhookDeliveries()); setError(""); }
    catch (cause) { setError(cause instanceof Error ? cause.message : "Could not load webhook deliveries."); }
    finally { setLoading(false); }
  }, []);
  useEffect(() => { void load(); }, [load]);

  const endpointNames = new Map(WEBHOOK_ENDPOINTS.map((endpoint) => [endpoint.id, endpoint.label]));
  const rows: DeliveryRow[] = deliveries.map((row) => ({ id: row.id, endpoint: endpointNames.get(row.endpoint_id) ?? row.endpoint_id, event: row.event, http: row.response_status === null ? "—" : String(row.response_status), status: row.status, ok: row.status === "completed" && row.response_status !== null && row.response_status >= 200 && row.response_status < 300, latencyMs: row.duration_ms, attempt: row.attempts, timestamp: new Date(row.created_at).toLocaleString("en-IN"), error: row.error ?? "" }));
  const failed = rows.filter((row) => row.status === "failed").length;
  const delivered = rows.filter((row) => row.ok).length;
  const latencies = rows.flatMap((row) => row.latencyMs === null ? [] : [row.latencyMs]);
  const average = latencies.length ? Math.round(latencies.reduce((sum, value) => sum + value, 0) / latencies.length) : 0;

  return <>
    <PageHeader eyebrow="Webhook" title="Delivery Logs" description="Real attempt-level history for every event dispatched to your endpoints." action={<ActionButton icon={Download} disabled={!deliveries.length} onClick={() => exportRows("Delivery log", "crosx-webhook-deliveries", deliveries)}>Export Logs</ActionButton>} />
    <div className="grid gap-5">
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <KpiCard label="Loaded Attempts" value={rows.length} icon={ScrollText} trendTone="neutral" support="Latest 200" delay={0} />
        <KpiCard label="Delivered" value={delivered} icon={Check} trend={rows.length ? `${Math.round(delivered / rows.length * 100)}%` : "0%"} support="Completed with 2xx" delay={0.05} />
        <KpiCard label="Failed" value={failed} icon={X} trendTone="neutral" support="Backend failure status" delay={0.1} />
        <KpiCard label="Avg Latency" value={average} suffix="ms" icon={Timer} trendTone="neutral" support="Attempts reporting latency" delay={0.15} />
      </div>
      {error ? <Panel title="Delivery API unavailable"><div className="grid gap-3"><p role="alert" className="text-sm text-destructive">{error}</p><ActionButton className="w-fit" onClick={() => void load()}>Retry</ActionButton></div></Panel> : null}
      {loading ? <Panel><p className="flex items-center gap-2 text-sm text-muted-foreground"><InlineSpinner /> Loading delivery attempts…</p></Panel> : <AdminTable title="Delivery Attempts" description="Filter by endpoint or outcome to trace a failing integration." rows={rows} columns={columns} rowKey={(row) => row.id} minWidth="82rem" label="deliveries" emptyIcon={ScrollText} searchPlaceholder="Delivery ID, endpoint, event..." search={(row, term) => `${row.id} ${row.endpoint} ${row.event} ${row.error}`.toLowerCase().includes(term)} filters={[{ key: "status", options: ["All Status", "completed", "failed", "pending", "processing"], match: (row, value) => row.status === value }, { key: "endpoint", options: ["All Endpoints", ...WEBHOOK_ENDPOINTS.map((endpoint) => endpoint.label)], match: (row, value) => row.endpoint === value }]} />}
    </div>
  </>;
}
