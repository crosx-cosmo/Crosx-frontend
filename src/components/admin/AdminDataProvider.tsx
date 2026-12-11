import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { CloudOff, RefreshCw } from "lucide-react";
import { ActionButton, InlineSpinner } from "@/components/dashboard/kit";
import { loadAdminData } from "@/lib/admin-api";
import { hydrateAdminData, type AdminDataSnapshot } from "@/lib/admin-data";
import { setAdminRows } from "@/lib/admin-status-store";

type AdminDataContext = { reload: () => Promise<void>; busy: boolean };
const Context = createContext<AdminDataContext | null>(null);

export function useAdminData() {
  const context = useContext(Context);
  if (!context) throw new Error("useAdminData must be used inside AdminDataProvider");
  return context;
}

export function AdminDataProvider({ children }: { children: ReactNode }) {
  const [snapshot, setSnapshot] = useState<AdminDataSnapshot | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [revision, setRevision] = useState(0);

  const reload = useCallback(async () => {
    setBusy(true);
    try {
      const next = await loadAdminData();
      hydrateAdminData(next);
      setAdminRows(next.publishers, next.meetings);
      setSnapshot(next);
      setError(null);
      setRevision((value) => value + 1);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "The CrosX admin API could not be loaded.");
      throw cause;
    } finally {
      setBusy(false);
    }
  }, []);

  useEffect(() => {
    void reload().catch(() => undefined);
  }, [reload]);

  const value = useMemo(() => ({ reload, busy }), [reload, busy]);
  if (!snapshot && !error) return <div className="grid min-h-dvh place-items-center bg-background"><p className="flex items-center gap-2 text-sm text-muted-foreground"><InlineSpinner /> Connecting to CrosX admin API…</p></div>;
  if (!snapshot && error) return (
    <div className="grid min-h-dvh place-items-center bg-background px-4">
      <div className="glass w-full max-w-md rounded-3xl p-8 text-center">
        <span className="mx-auto grid size-12 place-items-center rounded-2xl bg-brand/12 text-brand"><CloudOff className="size-5" /></span>
        <h1 className="mt-5 font-display text-xl font-black">Admin API not connected</h1>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{error}</p>
        <p className="mt-2 text-xs text-muted-foreground">The administrator login must belong to a backend profile with the admin role.</p>
        <ActionButton className="mt-6" variant="solid" icon={RefreshCw} onClick={() => void reload().catch(() => undefined)}>Retry connection</ActionButton>
      </div>
    </div>
  );
  return <Context.Provider key={revision} value={value}>{children}</Context.Provider>;
}
