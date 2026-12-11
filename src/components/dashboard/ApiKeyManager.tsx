import { useCallback, useEffect, useState, type ReactNode } from "react";
import { Braces, Copy, KeyRound, RefreshCw, ShieldCheck, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/dashboard/DashboardShell";
import { ActionButton, InlineSpinner, KpiCard, Modal, Panel, StatusBadge, copyText } from "@/components/dashboard/kit";
import { getApiKey, revokeApiKey, rotateApiKey, type ApiKeyInfo, type PanelScope } from "@/lib/panel-api";

const dateLabel = (value?: string) => {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isFinite(date.getTime()) ? date.toLocaleString("en-IN") : "—";
};

export function ApiKeyManager({ scope, eyebrow, title, description, children }: {
  scope: PanelScope;
  eyebrow: string;
  title: string;
  description: string;
  children: ReactNode;
}) {
  const [info, setInfo] = useState<ApiKeyInfo | null>(null);
  const [secret, setSecret] = useState("");
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [confirm, setConfirm] = useState<"rotate" | "revoke" | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const result = await getApiKey(scope);
      setInfo(result.api_key);
      setError("");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not load API credentials.");
    } finally { setLoading(false); }
  }, [scope]);
  useEffect(() => { void load(); }, [load]);

  async function rotate() {
    if (busy) return;
    setBusy(true);
    try {
      const result = await rotateApiKey(scope);
      setInfo({ id: result.id, prefix: result.prefix, created_at: result.created_at });
      setSecret(result.api_key);
      setError("");
      setConfirm(null);
      toast.success("New API key generated. Copy it now; it will not be shown again.");
    } catch (cause) { toast.error(cause instanceof Error ? cause.message : "Could not rotate the API key."); }
    finally { setBusy(false); }
  }

  async function revoke() {
    if (busy) return;
    setBusy(true);
    try {
      await revokeApiKey(scope);
      setInfo(null);
      setSecret("");
      setConfirm(null);
      toast.success("API key revoked.");
    } catch (cause) { toast.error(cause instanceof Error ? cause.message : "Could not revoke the API key."); }
    finally { setBusy(false); }
  }

  return (
    <>
      <PageHeader eyebrow={eyebrow} title={title} description={description} action={
        <ActionButton variant="solid" icon={RefreshCw} disabled={busy || loading} onClick={() => setConfirm("rotate")}>
          {info ? "Rotate Key" : "Generate Key"}
        </ActionButton>
      } />
      <div className="grid gap-5">
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          <KpiCard label="Active Keys" value={loading ? "—" : info ? 1 : 0} icon={KeyRound} trendTone="neutral" support="One active key per account" delay={0} />
          <KpiCard label="Key Prefix" value={info?.prefix ?? "—"} icon={Braces} trendTone="neutral" support="Safe identifier" delay={0.05} />
          <KpiCard label="Created" value={dateLabel(info?.created_at)} icon={ShieldCheck} trendTone="neutral" support="Latest rotation" delay={0.1} />
          <KpiCard label="Status" value={info ? "Active" : "None"} icon={ShieldCheck} trendTone="neutral" support="Server-to-server bearer key" delay={0.15} />
        </div>

        <Panel title="API Credential" description="The full secret is returned only once after generation. Never expose it in browser code." action={info ? <ActionButton icon={Trash2} disabled={busy} onClick={() => setConfirm("revoke")}>Revoke Key</ActionButton> : undefined}>
          {loading ? <p className="flex items-center gap-2 text-sm text-muted-foreground"><InlineSpinner /> Loading credential…</p> : error ? (
            <div className="grid gap-3"><p role="alert" className="text-sm text-destructive">{error}</p><ActionButton className="w-fit" onClick={() => void load()}>Retry</ActionButton></div>
          ) : (
            <div className="grid gap-3">
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-hairline bg-surface-2/35 p-4">
                <div><p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">Key prefix</p><p className="mt-1 font-mono text-sm font-semibold">{info?.prefix ?? "No active credential"}</p></div>
                <StatusBadge tone={info ? "success" : "neutral"} dot>{info ? "Active" : "Not generated"}</StatusBadge>
              </div>
              {secret ? <div className="rounded-2xl border border-brand/40 bg-brand/[0.06] p-4">
                <p className="text-xs font-bold text-brand">Copy this new secret now</p>
                <div className="mt-2 flex flex-wrap items-center gap-2"><code className="min-w-0 flex-1 break-all font-mono text-xs">{secret}</code><ActionButton icon={Copy} onClick={() => void copyText(secret).then((ok) => ok ? toast.success("API key copied.") : toast.error("Could not copy the API key."))}>Copy Secret</ActionButton></div>
              </div> : null}
            </div>
          )}
        </Panel>
        {children}
      </div>

      <Modal open={confirm !== null} onClose={() => setConfirm(null)} title={confirm === "revoke" ? "Revoke API key?" : info ? "Rotate API key?" : "Generate API key?"}
        description={confirm === "revoke" ? "Applications using this key will immediately lose access." : info ? "The current key will be revoked immediately. Update every integration with the new secret." : "A new server-to-server credential will be created for your account."}
        footer={<><ActionButton onClick={() => setConfirm(null)}>Cancel</ActionButton><ActionButton variant="solid" disabled={busy} onClick={() => void (confirm === "revoke" ? revoke() : rotate())}>{busy ? <InlineSpinner /> : null}{confirm === "revoke" ? "Revoke Key" : info ? "Rotate Key" : "Generate Key"}</ActionButton></>}>
        <p className="text-sm text-muted-foreground">This action uses your existing authenticated CrosX account and is saved by the backend.</p>
      </Modal>
    </>
  );
}
