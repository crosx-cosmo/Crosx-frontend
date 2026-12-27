import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { useLocation } from "@tanstack/react-router";
import { BlockUnavailable, PanelUnavailable, SectionLoading, SectionUnavailable } from "./PanelState";
import { singleFlight } from "@/lib/panel-performance";
import { restoreToggles } from "@/lib/panel-derive";
import { apiRequest } from "@/lib/api-client";
import { buildPublisherSnapshot, fetchPublisherCore, fetchPublisherCorePart, fetchPublisherResource, PUBLISHER_CORE_PARTS, publisherCoreNeeds, publisherResourcesFor, type PublisherCorePart, type PublisherRaw, type PublisherResource } from "@/lib/publisher-api";
import {
  hydratePublisherData,
  NOTIFICATION_SETTINGS,
  type Campaign,
  type Notification,
  type PostbackLog,
  type PublisherDataSnapshot,
  type PublisherProfile,
} from "@/lib/publisher-data";

type NotificationPrefs = Record<(typeof NOTIFICATION_SETTINGS)[number]["key"], boolean>;
type Store = {
  snapshot: PublisherDataSnapshot;
  campaigns: Campaign[];
  joinedSlugs: string[];
  joinCampaign: (slug: string) => Promise<void>;
  leaveCampaign: (slug: string) => Promise<void>;
  activeCampaigns: Campaign[];
  notifications: Notification[];
  unreadCount: number;
  markAllRead: () => void;
  markRead: (id: string) => void;
  profile: PublisherProfile;
  updateProfile: (patch: Partial<PublisherProfile>) => Promise<void>;
  logs: PostbackLog[];
  retryLog: (requestId: string) => Promise<void>;
  postbackEnabled: boolean;
  postbackUrl: string;
  postbackEvents: string[];
  setPostbackEnabled: (value: boolean) => Promise<void>;
  saveGlobalPostback: (url: string, events: string[], active: boolean) => Promise<void>;
  prefs: NotificationPrefs;
  togglePref: (key: keyof NotificationPrefs) => Promise<void>;
  reload: () => Promise<void>;
  busy: boolean;
  availableBalance: number;
  loaded: readonly PublisherResource[];
  failed: readonly PublisherResource[];
  /** Core requests that have arrived, and those that did not. */
  core: readonly PublisherCorePart[];
  failedCore: readonly PublisherCorePart[];
  ensure: (resources: readonly PublisherResource[]) => Promise<void>;
  retain: (resources: readonly PublisherResource[]) => () => void;
  /** Reloads only the named groups, leaving everything else as loaded. */
  refresh: (resources: readonly PublisherResource[]) => Promise<void>;
};

const PublisherMockContext = createContext<Store | null>(null);
const DEFAULT_PREFS = Object.fromEntries(NOTIFICATION_SETTINGS.map((setting) => [setting.key, true])) as NotificationPrefs;

/**
 * Live publisher store backed exclusively by the standalone Express API.
 * The panel frame is drawn at once and the six opening requests run side by side: each block appears the
 * moment its own request lands, so a slow one holds back only the block that shows it.
 */
export function PublisherMockProvider({ children }: { children: ReactNode }) {
  const [snapshot, setSnapshot] = useState<PublisherDataSnapshot>(() => buildPublisherSnapshot({ core: {} }));
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [savedPrefs, setPrefs] = useState<NotificationPrefs | null>(null);

  const [failed, setFailed] = useState<readonly PublisherResource[]>([]);
  const [failedCore, setFailedCore] = useState<readonly PublisherCorePart[]>([]);
  const raw = useRef<PublisherRaw>({ core: {} });
  // A refresh supersedes the opening load: parts still in flight from it are dropped, never laid over newer data.
  const generation = useRef(0);
  const inUse = useRef(new Map<PublisherResource, number>());
  const pending = useRef(new Map<PublisherResource, Promise<void>>());
  const pathname = useLocation({ select: (location) => location.pathname });
  const path = useRef(pathname);
  path.current = pathname;

  const apply = useCallback((next: PublisherRaw) => {
    raw.current = next;
    const built = buildPublisherSnapshot(next);
    hydratePublisherData(built);
    setSnapshot(built);
  }, []);

  const open = useMemo(() => singleFlight(async () => {
    const run = ++generation.current;
    const current = () => run === generation.current;
    await Promise.all(PUBLISHER_CORE_PARTS.map((part) => fetchPublisherCorePart(part).then(
      (data) => { if (current()) apply({ ...raw.current, core: { ...raw.current.core, ...data } }); },
      () => {
        if (!current()) return;
        // Without the account itself nothing on the panel can be trusted; any other part fails on its own.
        if (part === "profile") setError("Your workspace is temporarily unavailable.");
        else setFailedCore((list) => (list.includes(part) ? list : [...list, part]));
      },
    )));
  }), [apply]);

  // A refresh reloads the shared core plus only the groups that a mounted screen or panel is using.
  const reload = useMemo(() => singleFlight(async () => {
    const run = ++generation.current;
    setBusy(true);
    try {
      const resources = [...new Set([...inUse.current.keys(), ...publisherResourcesFor(path.current)])];
      const [core, ...parts] = await Promise.all([fetchPublisherCore(), ...resources.map(fetchPublisherResource)]);
      if (run !== generation.current) return;
      apply(Object.assign({ core }, ...parts) as PublisherRaw);
      setFailed([]);
      setFailedCore([]);
      setError(null);
    } catch (cause) {
      setError("Your workspace is temporarily unavailable.");
      throw cause;
    } finally {
      setBusy(false);
    }
  }), [apply]);

  const ensure = useCallback((resources: readonly PublisherResource[]) => {
    const need = resources.filter((resource) => !pending.current.has(resource) && raw.current[resource] === undefined);
    const waiting = resources.flatMap((resource) => pending.current.get(resource) ?? []);
    if (!need.length) return Promise.all(waiting).then(() => undefined);
    const work = Promise.allSettled(need.map(fetchPublisherResource)).then((results) => {
      const bad: PublisherResource[] = [];
      const parts = {};
      results.forEach((result, index) => {
        const resource = need[index];
        if (!resource) return;
        pending.current.delete(resource);
        if (result.status === "fulfilled") Object.assign(parts, result.value);
        else bad.push(resource);
      });
      // A full refresh may have replaced the core meanwhile; always merge into the newest one.
      apply({ ...raw.current, ...parts });
      setFailed((previous) => [...previous.filter((resource) => !need.includes(resource)), ...bad]);
    });
    for (const resource of need) pending.current.set(resource, work);
    return Promise.all([...waiting, work]).then(() => undefined);
  }, [apply]);

  const refresh = useCallback(async (resources: readonly PublisherResource[]) => {
    const parts = await Promise.all(resources.map(fetchPublisherResource));
    apply(Object.assign({ ...raw.current }, ...parts) as PublisherRaw);
  }, [apply]);

  const retain = useCallback((resources: readonly PublisherResource[]) => {
    for (const resource of resources) inUse.current.set(resource, (inUse.current.get(resource) ?? 0) + 1);
    return () => {
      for (const resource of resources) {
        const count = (inUse.current.get(resource) ?? 1) - 1;
        if (count > 0) inUse.current.set(resource, count); else inUse.current.delete(resource);
      }
    };
  }, []);

  useEffect(() => {
    void open();
  }, [open]);

  // Saved choices come back from the account; a toggle made in this session wins until the next refresh.
  const prefs = useMemo(() => savedPrefs ?? restoreToggles(DEFAULT_PREFS, snapshot.settings["notifications"]), [savedPrefs, snapshot]);
  const campaigns = useMemo(() => snapshot.campaigns, [snapshot]);
  const joinedSlugs = useMemo(() => campaigns.filter((campaign) => campaign.joined).map((campaign) => campaign.slug), [campaigns]);

  const joinCampaign = useCallback(async (slug: string) => {
    const campaign = campaigns.find((item) => item.slug === slug);
    if (!campaign) throw new Error("Campaign not found.");
    await apiRequest(`/publishers/me/approvals/${campaign.id}`, { method: "POST" });
    await reload();
  }, [campaigns, reload]);

  const updateProfile = useCallback(async (patch: Partial<PublisherProfile>) => {
    await apiRequest("/publishers/me", { method: "PATCH", body: {
      full_name: patch.fullName,
      mobile: patch.phone,
      website: patch.website,
      country: patch.country,
      traffic_sources: patch.trafficSources,
    } });
    await reload();
  }, [reload]);

  const saveGlobalPostback = useCallback(async (url: string, events: string[], active: boolean) => {
    const existing = snapshot.postbacks.find((postback) => postback.campaignId === null);
    await apiRequest(existing ? `/publishers/me/postbacks/${existing.id}` : "/publishers/me/postbacks", {
      method: existing ? "PATCH" : "POST",
      body: { url, events, is_active: active, campaign_id: null },
    });
    await reload();
  }, [snapshot, reload]);

  const value = useMemo<Store>(() => {
    const globalPostback = snapshot.postbacks.find((postback) => postback.campaignId === null);
    return {
      snapshot,
      campaigns,
      joinedSlugs,
      joinCampaign,
      leaveCampaign: async () => { throw new Error("The Express API does not support leaving a campaign."); },
      activeCampaigns: campaigns.filter((campaign) => campaign.joined),
      notifications: snapshot.notifications,
      unreadCount: 0,
      markAllRead: () => undefined,
      markRead: () => undefined,
      profile: snapshot.profile,
      updateProfile,
      logs: snapshot.postbackLogs,
      retryLog: async () => { throw new Error("Retry an existing postback from its configuration; log retry is not available in the API."); },
      postbackEnabled: globalPostback?.active ?? false,
      postbackUrl: globalPostback?.url ?? "",
      postbackEvents: globalPostback?.events ?? [],
      setPostbackEnabled: async (enabled) => {
        if (!globalPostback) throw new Error("Save a global postback URL before enabling it.");
        await apiRequest(`/publishers/me/postbacks/${globalPostback.id}`, { method: "PATCH", body: { is_active: enabled } });
        await reload();
      },
      saveGlobalPostback,
      prefs,
      togglePref: async (key) => {
        const next = { ...prefs, [key]: !prefs[key] };
        await apiRequest("/publishers/me/settings", { method: "PUT", body: { settings: { notifications: next } } });
        setPrefs(next);
      },
      reload,
      busy,
      availableBalance: snapshot.totals.availableBalance,
      loaded: snapshot.loaded,
      failed,
      core: snapshot.loadedCore,
      failedCore,
      ensure,
      retain,
      refresh,
    };
  }, [snapshot, campaigns, joinedSlugs, joinCampaign, updateProfile, saveGlobalPostback, reload, busy, prefs, failed, failedCore, ensure, retain, refresh]);

  if (error && !snapshot.loadedCore.includes("profile")) return <PanelUnavailable retry={reload} />;
  return <PublisherMockContext.Provider value={value}>{children}</PublisherMockContext.Provider>;
}

export function usePublisherMock() {
  const context = useContext(PublisherMockContext);
  if (!context) throw new Error("usePublisherMock must be used inside PublisherMockProvider");
  return context;
}

export function usePublisherData() {
  return usePublisherMock().snapshot;
}

/**
 * Asks for the data groups a screen or panel needs and keeps them fresh while it is mounted.
 * `active: false` requests nothing, so a closed panel costs no requests.
 */
export function usePublisherResources(resources: readonly PublisherResource[], active = true) {
  const { loaded, failed, ensure, retain } = usePublisherMock();
  const key = resources.join(",");
  const list = useMemo(() => (key ? (key.split(",") as PublisherResource[]) : []), [key]);
  const ready = list.every((resource) => loaded.includes(resource));
  const error = list.some((resource) => failed.includes(resource));
  useEffect(() => (active && list.length ? retain(list) : undefined), [active, list, retain]);
  useEffect(() => {
    if (active && !ready && !error) void ensure(list);
  }, [active, ready, error, ensure, list]);
  return { ready, error, retry: () => ensure(list) };
}

/** Whether the core parts a block reads have arrived, failed, or are still on their way. */
export function usePublisherCore(parts: readonly PublisherCorePart[]) {
  const { core, failedCore, reload } = usePublisherMock();
  return {
    ready: parts.every((part) => core.includes(part)),
    failed: parts.some((part) => failedCore.includes(part)),
    retry: () => reload().catch(() => undefined),
  };
}

/** Shows one block of a page as soon as its own data is here, and a placeholder of the same shape until then. */
export function PublisherCoreGate({ needs, fallback, children }: { needs: readonly PublisherCorePart[]; fallback: ReactNode; children: ReactNode }) {
  const { ready, failed, retry } = usePublisherCore(needs);
  if (ready) return <>{children}</>;
  if (failed) return <BlockUnavailable retry={retry} />;
  return <>{fallback}</>;
}

/** Holds a screen back until the data it reads has arrived, keeping the surrounding panel in place. */
export function PublisherSectionBoundary({ children }: { children: ReactNode }) {
  const pathname = useLocation({ select: (location) => location.pathname });
  const { ready, error, retry } = usePublisherResources(publisherResourcesFor(pathname));
  const core = usePublisherCore(publisherCoreNeeds(pathname));
  if (ready && core.ready) return <>{children}</>;
  if (core.failed) return <SectionUnavailable retry={core.retry} />;
  if (error) return <SectionUnavailable retry={retry} />;
  return <SectionLoading />;
}
