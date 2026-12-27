import { Activity, Clock, Gauge, Server, Timer } from "lucide-react";
import { Panel, StatusBadge } from "@/components/dashboard/kit";
import { usePublisherMock } from "./mock-store";
import { averageMeasured } from "@/lib/panel-derive";

export type DeliveryMethod = "S2S" | "Pixel" | "GET";

/** Real delivery timing from the publisher's Express postback logs. */
export function PostbackSpeedAnalyzer({ endpoint, method = "S2S", className }: { endpoint: string; method?: DeliveryMethod; className?: string }) {
  const { logs } = usePublisherMock();
  const rows = logs.filter((log) => !endpoint || log.url === endpoint);
  const successful = rows.filter((log) => log.ok);
  const average = averageMeasured(rows.map((log) => log.latencyMs));
  const latest = rows[0];
  const metrics = [
    { icon: Gauge, label: "Avg round trip", value: average === null ? "Not available" : `${average} ms` },
    { icon: Server, label: "Latest status", value: latest ? `${latest.status}` : "—" },
    { icon: Activity, label: "Deliveries", value: `${rows.length}` },
    { icon: Timer, label: "Success rate", value: rows.length ? `${Math.round((successful.length / rows.length) * 1000) / 10}%` : "—" },
    { icon: Clock, label: "Latest attempt", value: latest?.time ?? "—" },
  ];

  return (
    <Panel title="Delivery Performance" description="Measured from actual postback delivery logs for this endpoint." className={className}>
      <div className="grid gap-3.5">
        <div className="flex flex-wrap items-center gap-2">
          <StatusBadge tone="brand" dot>Delivery method · {method}</StatusBadge>
          {latest ? <StatusBadge tone={latest.ok ? "success" : "danger"} dot>{latest.ok ? "Latest delivery succeeded" : "Latest delivery failed"}</StatusBadge> : null}
        </div>
        <div className="min-w-0 overflow-x-auto rounded-xl border border-input bg-surface-1/70 px-3 py-2.5">
          <code className="block whitespace-nowrap font-mono text-[12.5px] text-muted-foreground">{endpoint || "No endpoint configured"}</code>
        </div>
        {rows.length === 0 ? (
          <p className="text-[13px] text-muted-foreground">No real delivery logs match this endpoint yet. Run a saved postback test or wait for a conversion.</p>
        ) : (
          <>
            <dl className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {metrics.map((metric) => (
                <div key={metric.label} className="plate rounded-2xl px-3 py-2.5">
                  <dt className="flex items-center gap-1.5 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-muted-foreground"><metric.icon className="size-3.5 shrink-0 text-brand" /><span className="truncate">{metric.label}</span></dt>
                  <dd className="mt-1 truncate font-display text-[15px] font-bold tabular-nums text-foreground">{metric.value}</dd>
                </div>
              ))}
            </dl>
            <div className="grid gap-1.5">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">Latest endpoint response</span>
              <div className="min-w-0 overflow-x-auto rounded-xl border border-input bg-surface-1/70 px-3 py-2.5"><code className="block whitespace-nowrap font-mono text-[12.5px] text-foreground">{latest?.response}</code></div>
            </div>
          </>
        )}
      </div>
    </Panel>
  );
}
