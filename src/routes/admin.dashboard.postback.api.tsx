import { createFileRoute } from "@tanstack/react-router";
import { ApiKeyManager } from "@/components/dashboard/ApiKeyManager";
import { dashboardHead } from "@/components/dashboard/head";
import { Panel, StatusBadge } from "@/components/dashboard/kit";
import { API_ENDPOINTS } from "@/lib/admin-data";

export const Route = createFileRoute("/admin/dashboard/postback/api")({
  component: Page,
  head: () => dashboardHead("Admin API — CrosX Admin", "Manage CrosX admin API keys and browse the available REST endpoints."),
});

const METHOD_TONE: Record<string, "success" | "brand" | "warn" | "neutral"> = { GET: "success", POST: "brand", PATCH: "warn", DELETE: "neutral" };

function Page() {
  return <ApiKeyManager scope="admin" eyebrow="Postback" title="API Access" description="Server-to-server keys and the REST endpoints powering campaign, publisher and conversion automation.">
    <Panel title="Endpoints" description="All requests use Bearer authentication and return JSON."><ul className="grid gap-3">{API_ENDPOINTS.map((endpoint) => <li key={`${endpoint.method}${endpoint.path}`} className="flex flex-wrap items-center gap-3 rounded-2xl border border-hairline bg-surface-2/35 p-3.5 transition-[border-color] duration-300 hover:border-brand/45"><StatusBadge tone={METHOD_TONE[endpoint.method] ?? "neutral"}>{endpoint.method}</StatusBadge><code className="font-mono text-[13px] font-semibold">{endpoint.path}</code><span className="text-xs text-muted-foreground">{endpoint.description}</span></li>)}</ul></Panel>
  </ApiKeyManager>;
}
