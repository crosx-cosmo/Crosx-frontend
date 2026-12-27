import { createFileRoute } from "@tanstack/react-router";
import { ApiKeyManager } from "@/components/dashboard/ApiKeyManager";
import { dashboardHead } from "@/components/dashboard/head";
import { Panel, StatusBadge, TableWrap, Td, Th, Tr } from "@/components/dashboard/kit";
import { API_DOCS } from "@/lib/publisher-data";

export const Route = createFileRoute("/publisher/dashboard/api")({
  component: Page,
  head: () => dashboardHead("API — CrosX Publisher", "Manage your CrosX API credentials and integrate campaign, conversion and stats endpoints."),
});

function Page() {
  return <ApiKeyManager scope="publisher" eyebrow="Developers" title="API Credentials" description="Generate keys and pull CrosX campaigns, conversions and statistics into your own stack.">
    <Panel title="Endpoints" description="Base URL: https://crosx-api.crosx.in/api/v1"><TableWrap><thead><tr><Th>Endpoint</Th><Th>Description</Th><Th>Path</Th><Th>Status</Th></tr></thead><tbody>{API_DOCS.map((doc) => <Tr key={doc.title}><Td className="font-semibold">{doc.title}</Td><Td className="text-muted-foreground">{doc.desc}</Td><Td className="font-mono text-[12.5px] text-brand">{doc.path}</Td><Td><StatusBadge tone="success" dot>Live</StatusBadge></Td></Tr>)}</tbody></TableWrap></Panel>
  </ApiKeyManager>;
}
