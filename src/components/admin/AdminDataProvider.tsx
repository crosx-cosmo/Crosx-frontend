import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { PanelLoading, PanelUnavailable } from "@/components/dashboard/PanelState";
import { singleFlight } from "@/lib/panel-performance";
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

  const reload = useMemo(() => singleFlight(async () => {
    setBusy(true);
    try {
      const next = await loadAdminData();
      hydrateAdminData(next);
      setAdminRows(next.publishers, next.meetings);
      setSnapshot(next);
      setError(null);
      setRevision((value) => value + 1);
    } catch (cause) {
      setError("Your workspace is temporarily unavailable.");
      throw cause;
    } finally {
      setBusy(false);
    }
  }), []);

  useEffect(() => {
    void reload().catch(() => undefined);
  }, [reload]);

  const value = useMemo(() => ({ reload, busy }), [reload, busy]);
  if (!snapshot && !error) return <PanelLoading />;
  if (!snapshot && error) return <PanelUnavailable retry={reload} />;
  return <Context.Provider key={revision} value={value}>{children}</Context.Provider>;
}
