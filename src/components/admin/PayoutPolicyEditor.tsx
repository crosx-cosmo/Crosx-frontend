import { useCallback, useEffect, useState } from "react";
import { Save } from "lucide-react";
import { toast } from "sonner";
import { ActionButton, InlineSpinner, Panel, StatusBadge, TextField, LinesSkeleton } from "@/components/dashboard/kit";
import { getPayoutPolicy, updatePayoutPolicy, type PayoutPolicy } from "@/lib/panel-api";
import { cn } from "@/lib/utils";

const METHODS = ["bank_transfer", "upi", "paypal"];
const METHOD_NAMES: Record<string, string> = { upi: "UPI", paypal: "PayPal" };
const methodLabel = (method: string) => METHOD_NAMES[method] ?? method.replaceAll("_", " ").replace(/\b\w/g, (letter) => letter.toUpperCase());

function Toggle({ on, label, onToggle, disabled }: { on: boolean; label: string; onToggle: () => void; disabled?: boolean }) {
  return <button type="button" role="switch" aria-checked={on} aria-label={label} disabled={disabled} onClick={onToggle} className={cn("relative h-6 w-11 shrink-0 rounded-full border transition-colors duration-300 disabled:opacity-50", on ? "border-brand/60 bg-brand/70" : "border-hairline bg-surface-2")}>
    <span aria-hidden="true" className={cn("absolute top-0.5 size-4.5 rounded-full bg-background transition-[left] duration-300", on ? "left-[1.55rem]" : "left-0.5")} />
  </button>;
}

export function PayoutPolicyEditor() {
  const [policy, setPolicy] = useState<PayoutPolicy | null>(null);
  const [minimum, setMinimum] = useState("");
  const [maximum, setMaximum] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const apply = useCallback((value: PayoutPolicy) => {
    setPolicy(value);
    setMinimum(String(value.minimum_withdrawal));
    setMaximum(value.maximum_withdrawal === null ? "" : String(value.maximum_withdrawal));
  }, []);
  const load = useCallback(async () => {
    setLoading(true);
    try { apply(await getPayoutPolicy("admin")); setError(""); }
    catch (cause) { setError(cause instanceof Error ? cause.message : "Could not load payout policy."); }
    finally { setLoading(false); }
  }, [apply]);
  useEffect(() => { void load(); }, [load]);

  async function save() {
    if (!policy || saving) return;
    const min = Number(minimum);
    const max = maximum.trim() ? Number(maximum) : null;
    if (!Number.isFinite(min) || min <= 0) { toast.error("Minimum withdrawal must be greater than zero."); return; }
    if (max !== null && (!Number.isFinite(max) || max < min)) { toast.error("Maximum withdrawal must be at least the minimum."); return; }
    setSaving(true);
    try {
      apply(await updatePayoutPolicy({ minimum_withdrawal: min, maximum_withdrawal: max, withdrawals_enabled: policy.withdrawals_enabled, invoice_required: policy.invoice_required, allowed_payment_methods: policy.allowed_payment_methods }));
      setError("");
      toast.success("Network payout policy saved.");
    } catch (cause) { toast.error(cause instanceof Error ? cause.message : "Could not save payout policy."); }
    finally { setSaving(false); }
  }

  return <Panel title="Payout Policy" description="Manage network-wide withdrawal rules." action={<ActionButton variant="solid" icon={Save} disabled={!policy || saving || loading} onClick={() => void save()}>{saving ? <InlineSpinner /> : null}Save Policy</ActionButton>}>
    {loading ? <LinesSkeleton lines={3} label="Loading payout policy" /> : error ? <div className="grid gap-3"><p role="alert" className="text-sm text-destructive">{error}</p><ActionButton className="w-fit" onClick={() => void load()}>Retry</ActionButton></div> : policy ? <div className="grid gap-4">
      <div className="grid gap-4 sm:grid-cols-2"><TextField label="Minimum withdrawal (₹)" type="number" min="0.01" step="0.01" value={minimum} onChange={(event) => setMinimum(event.target.value)} /><TextField label="Maximum withdrawal (₹)" type="number" min="0.01" step="0.01" value={maximum} placeholder="No maximum" onChange={(event) => setMaximum(event.target.value)} /></div>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="flex items-center justify-between gap-3 rounded-2xl border border-hairline bg-surface-2/35 p-3.5"><div><p className="text-sm font-semibold">Withdrawals</p><StatusBadge tone={policy.withdrawals_enabled ? "success" : "neutral"}>{policy.withdrawals_enabled ? "Enabled" : "Disabled"}</StatusBadge></div><Toggle on={policy.withdrawals_enabled} label="Toggle withdrawals" onToggle={() => setPolicy({ ...policy, withdrawals_enabled: !policy.withdrawals_enabled })} /></div>
        <div className="flex items-center justify-between gap-3 rounded-2xl border border-hairline bg-surface-2/35 p-3.5"><div><p className="text-sm font-semibold">Invoice requirement</p><StatusBadge tone={policy.invoice_required ? "brand" : "neutral"}>{policy.invoice_required ? "Required" : "Optional"}</StatusBadge></div><Toggle on={policy.invoice_required} label="Toggle invoice requirement" onToggle={() => setPolicy({ ...policy, invoice_required: !policy.invoice_required })} /></div>
      </div>
      <fieldset><legend className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">Allowed payment methods</legend><div className="mt-2 flex flex-wrap gap-2">{METHODS.map((method) => { const active = policy.allowed_payment_methods.includes(method); return <button key={method} type="button" aria-pressed={active} onClick={() => setPolicy({ ...policy, allowed_payment_methods: active ? policy.allowed_payment_methods.filter((item) => item !== method) : [...policy.allowed_payment_methods, method] })} className={cn("rounded-full border px-3 py-2 text-xs font-semibold", active ? "border-brand/60 bg-brand/15 text-brand" : "border-hairline bg-surface-2/50 text-muted-foreground")}>{methodLabel(method)}</button>; })}</div></fieldset>
    </div> : null}
  </Panel>;
}
