import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { useLocation } from "@tanstack/react-router";
import { BlockUnavailable, PanelLoading, PanelUnavailable, SectionLoading, SectionUnavailable } from "@/components/dashboard/PanelState";
import { singleFlight } from "@/lib/panel-performance";
import { ADMIN_CORE_PARTS, adminCoreNeeds, adminSectionFor, buildAdminSnapshot, fetchAdminCore, fetchAdminCorePart, fetchAdminSection, type AdminCorePart, type AdminRaw, type AdminSection } from "@/lib/admin-api";
import { hydrateAdminData, type AdminDataSnapshot } from "@/lib/admin-data";
import { setAdminRows } from "@/lib/admin-status-store";

type AdminDataContext = { reload: () => Promise<void>; busy: boolean; loaded: readonly AdminSection[]; ensure: (section: AdminSection) => Promise<void>; sectionError: AdminSection | null; core: readonly AdminCorePart[]; failedCore: readonly AdminCorePart[] };
const Context = createContext<AdminDataContext | null>(null);

export function useAdminData() {
  const context = useContext(Context);
  if (!context) throw new Error("useAdminData must be used inside AdminDataProvider");
  return context;
}

/**
 * Opens with the core requests running side by side: each part is shown the moment it arrives, so a slow
 * list never holds back the menu, the top bar or a block whose numbers are already here. A screen's own data
 * group loads the first time that screen opens; a refresh reloads the core and only the group on screen.
 */
export function AdminDataProvider({ children }: { children: ReactNode }) {
  const [snapshot, setSnapshot] = useState<AdminDataSnapshot | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [sectionError, setSectionError] = useState<AdminSection | null>(null);
  const [busy, setBusy] = useState(false);
  const [revision, setRevision] = useState(0);
  const [failedCore, setFailedCore] = useState<AdminCorePart[]>([]);
  const raw = useRef<AdminRaw | null>(null);
  // A refresh supersedes the opening load: parts still in flight from it are dropped, never laid over newer data.
  const generation = useRef(0);
  const pathname = useLocation({ select: (location) => location.pathname });
  const path = useRef(pathname);
  path.current = pathname;

  // Blocks wait for their own parts before mounting, so an arriving part needs no remount; a refresh does.
  const apply = useCallback((next: AdminRaw, remount = true) => {
    raw.current = next;
    const built = buildAdminSnapshot(next);
    hydrateAdminData(built);
    setAdminRows(built.publishers, built.meetings);
    setSnapshot(built);
    if (remount) setRevision((value) => value + 1);
  }, []);

  const open = useMemo(() => singleFlight(async () => {
    const run = ++generation.current;
    const current = () => run === generation.current;
    const jobs: Promise<void>[] = ADMIN_CORE_PARTS.map((part) => fetchAdminCorePart(part).then(
      (data) => { if (current()) apply({ ...raw.current, core: { ...raw.current?.core, ...data } }, false); },
      () => {
        if (!current()) return;
        if (part === "account") setError("Your workspace is temporarily unavailable.");
        else setFailedCore((list) => (list.includes(part) ? list : [...list, part]));
      },
    ));
    await Promise.all(jobs);
  }), [apply]);

  const reload = useMemo(() => singleFlight(async () => {
    const run = ++generation.current;
    setBusy(true);
    try {
      const section = adminSectionFor(path.current);
      const [core, part] = await Promise.all([fetchAdminCore(), section ? fetchAdminSection(section) : Promise.resolve({})]);
      if (run !== generation.current) return;
      apply({ core, ...part });
      setError(null);
      setSectionError(null);
      setFailedCore([]);
    } catch (cause) {
      setError("Your workspace is temporarily unavailable.");
      throw cause;
    } finally {
      setBusy(false);
    }
  }), [apply]);

  const pending = useRef(new Map<AdminSection, Promise<void>>());
  const ensure = useCallback((section: AdminSection) => {
    const running = pending.current.get(section);
    if (running) return running;
    const work = (async () => {
      setSectionError(null);
      try {
        const part = await fetchAdminSection(section);
        // A full refresh may have replaced the core meanwhile; always merge into the newest one.
        apply({ ...raw.current, ...part, core: raw.current?.core ?? {} });
      } catch {
        setSectionError(section);
      }
    })().finally(() => { pending.current.delete(section); });
    pending.current.set(section, work);
    return work;
  }, [apply]);

  // The screen's own data group starts with the core instead of after it.
  useEffect(() => {
    void open();
    const section = adminSectionFor(path.current);
    if (section) void ensure(section);
  }, [open, ensure]);

  const loaded = snapshot?.loadedSections;
  const core = snapshot?.loadedCore;
  const value = useMemo(() => ({ reload, busy, loaded: loaded ?? [], ensure, sectionError, core: core ?? [], failedCore }), [reload, busy, loaded, ensure, sectionError, core, failedCore]);
  // The menu and top bar need only the account; every page block then waits for its own data.
  const signedIn = core?.includes("account") ?? false;
  if (!signedIn && !error) return <PanelLoading />;
  if (!signedIn && error) return <PanelUnavailable retry={reload} />;
  return <Context.Provider key={revision} value={value}>{children}</Context.Provider>;
}

/** Whether the core parts a block reads have arrived, failed, or are still on their way. */
export function useAdminCore(parts: readonly AdminCorePart[]) {
  const { core, failedCore, reload } = useAdminData();
  return {
    ready: parts.every((part) => core.includes(part)),
    failed: parts.some((part) => failedCore.includes(part)),
    retry: () => reload().catch(() => undefined),
  };
}

/** Shows one block of a page as soon as its own data is here, and a placeholder of the same shape until then. */
export function AdminCoreGate({ needs, fallback, children }: { needs: readonly AdminCorePart[]; fallback: ReactNode; children: ReactNode }) {
  const { ready, failed, retry } = useAdminCore(needs);
  if (ready) return <>{children}</>;
  if (failed) return <BlockUnavailable retry={retry} />;
  return <>{fallback}</>;
}

/** Holds a screen back until the data it reads has arrived, keeping the surrounding panel in place. */
export function AdminSectionBoundary({ children }: { children: ReactNode }) {
  const { loaded, ensure, sectionError, busy } = useAdminData();
  const pathname = useLocation({ select: (location) => location.pathname });
  const section = adminSectionFor(pathname);
  const core = useAdminCore(adminCoreNeeds(pathname));
  const sectionReady = !section || loaded.includes(section);
  const failed = section !== null && sectionError === section;
  useEffect(() => {
    if (section && !sectionReady && !failed && !busy) void ensure(section);
  }, [section, sectionReady, failed, busy, ensure]);
  if (sectionReady && core.ready) return <>{children}</>;
  if (core.failed) return <SectionUnavailable retry={core.retry} />;
  if (failed && section) return <SectionUnavailable retry={() => ensure(section)} />;
  return <SectionLoading />;
}
