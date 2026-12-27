import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useEffect, useState } from "react";
import { KeyRound, Network, Plus, RefreshCw, Server, ShieldCheck, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { AdminTable, type Column } from "@/components/admin/AdminTable";
import { PageHeader } from "@/components/dashboard/DashboardShell";
import { SectionLoading } from "@/components/dashboard/PanelState";
import { dashboardHead } from "@/components/dashboard/head";
import {
  ActionButton,
  EmptyState,
  InlineSpinner,
  KpiCard,
  Modal,
  Panel,
  StatusBadge,
  TextField,
} from "@/components/dashboard/kit";
import {
  addPostbackIp,
  getPostbackIpWhitelist,
  removePostbackIp,
  type PostbackIpWhitelist,
  type PostbackIpWhitelistItem,
} from "@/lib/panel-api";

export const Route = createFileRoute("/admin/dashboard/postback/ip-whitelist")({
  component: Page,
  head: () =>
    dashboardHead(
      "IP Whitelist — CrosX Admin",
      "Manage advertiser server IP addresses allowed to send inbound postbacks without a secret.",
    ),
});

const sourceFilters = [{
  key: "Source",
  options: ["All Sources", "Panel", "Environment"],
  match: (row: PostbackIpWhitelistItem, value: string) =>
    value === "Panel" ? row.source === "panel" : row.source === "env",
}];

const dateLabel = (value: string | null) => {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isFinite(date.getTime()) ? date.toLocaleString("en-IN") : "—";
};

const errorMessage = (cause: unknown, fallback: string) =>
  cause instanceof Error ? cause.message : fallback;

function Page() {
  const [data, setData] = useState<PostbackIpWhitelist | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [loadError, setLoadError] = useState("");
  const [ip, setIp] = useState("");
  const [label, setLabel] = useState("");
  const [saving, setSaving] = useState(false);
  const [removing, setRemoving] = useState<PostbackIpWhitelistItem | null>(null);
  const [removeBusy, setRemoveBusy] = useState(false);

  const load = useCallback(async (background = false) => {
    if (background) setRefreshing(true);
    else setLoading(true);
    try {
      setData(await getPostbackIpWhitelist());
      setLoadError("");
    } catch (cause) {
      const message = errorMessage(cause, "Could not load the IP whitelist.");
      if (background) toast.error(message);
      else setLoadError(message);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => { void load(); }, [load]);

  async function add() {
    if (saving || refreshing) return;
    setSaving(true);
    try {
      const response = await addPostbackIp(ip, label);
      setData(response);
      setIp("");
      setLabel("");
      setLoadError("");
      toast.success(
        response.created
          ? "IP address added to the whitelist."
          : label.trim()
            ? "Existing IP label updated."
            : "This IP address is already whitelisted.",
      );
    } catch (cause) {
      toast.error(errorMessage(cause, "Could not add this IP address."));
    } finally {
      setSaving(false);
    }
  }

  async function confirmRemove() {
    if (!removing || removeBusy) return;
    setRemoveBusy(true);
    try {
      const response = await removePostbackIp(removing.ip);
      setData(response);
      toast.success(`${removing.ip} removed from the whitelist.`);
      setRemoving(null);
    } catch (cause) {
      toast.error(errorMessage(cause, "Could not remove this IP address."));
    } finally {
      setRemoveBusy(false);
    }
  }

  const columns: Column<PostbackIpWhitelistItem>[] = [
    {
      key: "ip",
      label: "IP Address",
      className: "font-mono text-[0.8125rem] font-semibold text-brand",
      render: (row) => row.ip,
    },
    { key: "label", label: "Label", render: (row) => row.label || "—" },
    {
      key: "source",
      label: "Source",
      render: (row) => (
        <StatusBadge tone={row.source === "panel" ? "brand" : "neutral"} dot>
          {row.source === "panel" ? "Panel" : "Environment"}
        </StatusBadge>
      ),
    },
    { key: "addedBy", label: "Added By", render: (row) => row.added_by || "—" },
    {
      key: "addedAt",
      label: "Added At",
      className: "whitespace-nowrap tabular-nums text-muted-foreground",
      render: (row) => dateLabel(row.added_at),
    },
    {
      key: "action",
      label: "Action",
      render: (row) => row.source === "panel" && row.removable ? (
        <ActionButton
          variant="subtle"
          icon={Trash2}
          className="text-brand"
          disabled={removeBusy || refreshing}
          onClick={() => setRemoving(row)}
        >
          Remove <span className="sr-only">{row.ip}</span>
        </ActionButton>
      ) : <span className="text-xs text-muted-foreground">Read-only</span>,
    },
  ];

  return (
    <>
      <PageHeader
        eyebrow="Postback"
        title="IP Whitelist"
        description="Whitelisted advertiser servers can send inbound postbacks without a secret. Changes apply from the next postback."
        action={
          <ActionButton
            icon={RefreshCw}
            disabled={loading || refreshing || saving || removeBusy}
            onClick={() => void load(data !== null)}
          >
            {refreshing ? <InlineSpinner /> : null}
            {refreshing ? "Refreshing..." : "Refresh"}
          </ActionButton>
        }
      />

      {loading && !data ? <SectionLoading header={false} /> : null}
      {!loading && !data && loadError ? (
        <Panel title="IP whitelist temporarily unavailable">
          <div className="grid gap-4">
            <p role="alert" className="text-sm text-destructive">{loadError}</p>
            <ActionButton className="w-fit" icon={RefreshCw} onClick={() => void load()}>
              Try again
            </ActionButton>
          </div>
        </Panel>
      ) : null}

      {data ? (
        <div className="grid gap-5" aria-busy={refreshing}>
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            <KpiCard label="Whitelisted IPs" value={data.total} icon={Network} support="Panel + environment" delay={0} />
            <KpiCard label="Added from Panel" value={data.panel_count} icon={ShieldCheck} support={`Limit ${data.max_panel_ips}`} delay={0.05} />
            <KpiCard label="From Environment" value={data.env_count} icon={Server} support="Read-only in this panel" delay={0.1} />
            <KpiCard
              label="Secret for Other IPs"
              value={data.secret_configured ? "Configured" : "Not configured"}
              icon={KeyRound}
              trendTone="neutral"
              support="Whitelisted IPs skip the secret"
              delay={0.15}
            />
          </div>

          <Panel
            title="Add advertiser IP"
            description="Enter one public IPv4 or IPv6 address. IP ranges, private addresses and loopback addresses are not accepted."
          >
            <form
              className="grid items-end gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto]"
              onSubmit={(event) => { event.preventDefault(); void add(); }}
            >
              <TextField
                label="Server IP address"
                value={ip}
                onChange={(event) => setIp(event.target.value)}
                placeholder="147.93.25.242"
                autoComplete="off"
                spellCheck={false}
                required
              />
              <TextField
                label="Label (optional)"
                value={label}
                onChange={(event) => setLabel(event.target.value)}
                placeholder="Pynix"
                maxLength={80}
                autoComplete="off"
              />
              <ActionButton
                type="submit"
                variant="solid"
                icon={Plus}
                disabled={saving || refreshing || !ip.trim()}
              >
                {saving ? <InlineSpinner /> : null}
                {saving ? "Adding..." : "Add IP Address"}
              </ActionButton>
            </form>
          </Panel>

          {data.items.length === 0 ? (
            <Panel>
              <EmptyState
                title="No IP addresses yet"
                description="Add an advertiser server IP above to allow its postbacks without a secret."
                icon={Network}
              />
            </Panel>
          ) : (
            <AdminTable
              title="Whitelisted IP addresses"
              description="Panel entries can be removed here. Environment entries are read-only and managed in server configuration."
              rows={data.items}
              columns={columns}
              rowKey={(row) => row.ip}
              minWidth="70rem"
              pageSize={20}
              label="IP addresses"
              emptyIcon={Network}
              searchPlaceholder="IP address or label..."
              search={(row, term) => `${row.ip} ${row.label ?? ""} ${row.added_by ?? ""}`.toLowerCase().includes(term)}
              filters={sourceFilters}
            />
          )}
        </div>
      ) : null}

      <Modal
        open={removing !== null}
        onClose={() => { if (!removeBusy) setRemoving(null); }}
        title="Remove IP address?"
        description={removing?.ip}
        footer={
          <>
            <ActionButton disabled={removeBusy} onClick={() => setRemoving(null)}>Cancel</ActionButton>
            <ActionButton variant="solid" icon={Trash2} disabled={removeBusy} onClick={() => void confirmRemove()}>
              {removeBusy ? <InlineSpinner /> : null}
              {removeBusy ? "Removing..." : "Remove IP"}
            </ActionButton>
          </>
        }
      >
        <p className="text-sm leading-relaxed text-muted-foreground">
          {removing?.label ? <span className="font-semibold text-foreground">{removing.label} </span> : null}
          will no longer be able to send postbacks without a secret. This applies from the next postback.
        </p>
      </Modal>
    </>
  );
}
