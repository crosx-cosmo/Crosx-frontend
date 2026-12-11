import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { CloudOff, RefreshCw } from "lucide-react";
import { ActionButton, InlineSpinner } from "./kit";
import { apiRequest } from "@/lib/api-client";
import { loadPublisherData } from "@/lib/publisher-api";
import {
  hydratePublisherData,
  NOTIFICATION_SETTINGS,
  type Campaign,
  type Notification,
  type PostbackLog,
  type PublisherDataSnapshot,
  type PublisherProfile,
  type WhitelistIp,
} from "@/lib/publisher-data";

type NotificationPrefs = Record<(typeof NOTIFICATION_SETTINGS)[number]["key"], boolean>;
type Store = {
  campaigns: Campaign[];
  joinedSlugs: string[];
  joinCampaign: (slug: string) => Promise<void>;
  leaveCampaign: (slug: string) => Promise<void>;
  activeCampaigns: Campaign[];
  ips: WhitelistIp[];
  addIp: (ip: string, label: string) => Promise<void>;
  removeIp: (id: string) => Promise<void>;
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
};

const PublisherMockContext = createContext<Store | null>(null);
const DEFAULT_PREFS = Object.fromEntries(NOTIFICATION_SETTINGS.map((setting) => [setting.key, true])) as NotificationPrefs;

function ConnectionState({ error, retry }: { error: string; retry: () => Promise<void> }) {
  const [busy, setBusy] = useState(false);
  return (
    <div className="grid min-h-dvh place-items-center bg-background px-4">
      <div className="glass w-full max-w-md rounded-3xl p-8 text-center">
        <span className="mx-auto grid size-12 place-items-center rounded-2xl bg-brand/12 text-brand"><CloudOff className="size-5" /></span>
        <h1 className="mt-5 font-display text-xl font-black">Backend not connected</h1>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{error}</p>
        <p className="mt-2 text-xs text-muted-foreground">Set VITE_CROSX_API_URL to the deployed Express /api/v1 URL and allow this website in the backend CORS_ORIGINS.</p>
        <ActionButton className="mt-6" variant="solid" icon={RefreshCw} disabled={busy} onClick={async () => { setBusy(true); try { await retry(); } finally { setBusy(false); } }}>
          {busy ? <InlineSpinner /> : null}Retry connection
        </ActionButton>
      </div>
    </div>
  );
}

/** Live publisher store backed exclusively by the standalone Express API. */
export function PublisherMockProvider({ children }: { children: ReactNode }) {
  const [snapshot, setSnapshot] = useState<PublisherDataSnapshot | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [revision, setRevision] = useState(0);
  const [prefs, setPrefs] = useState<NotificationPrefs>(DEFAULT_PREFS);

  const reload = useCallback(async () => {
    setBusy(true);
    try {
      const next = await loadPublisherData();
      hydratePublisherData(next);
      setSnapshot(next);
      setError(null);
      setRevision((value) => value + 1);
    } catch (cause) {
      const message = cause instanceof Error ? cause.message : "The CrosX backend could not be loaded.";
      setError(message);
      throw cause;
    } finally {
      setBusy(false);
    }
  }, []);

  useEffect(() => {
    void reload().catch(() => undefined);
  }, [reload]);

  const campaigns = useMemo(() => snapshot?.campaigns ?? [], [snapshot]);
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
    const existing = snapshot?.postbacks.find((postback) => postback.campaignId === null);
    await apiRequest(existing ? `/publishers/me/postbacks/${existing.id}` : "/publishers/me/postbacks", {
      method: existing ? "PATCH" : "POST",
      body: { url, events, is_active: active, campaign_id: null },
    });
    await reload();
  }, [snapshot, reload]);

  const value = useMemo<Store>(() => {
    const globalPostback = snapshot?.postbacks.find((postback) => postback.campaignId === null);
    return {
      campaigns,
      joinedSlugs,
      joinCampaign,
      leaveCampaign: async () => { throw new Error("The Express API does not support leaving a campaign."); },
      activeCampaigns: campaigns.filter((campaign) => campaign.joined),
      ips: snapshot?.ips ?? [],
      addIp: async (ip) => {
        const values = [...(snapshot?.ips.map((row) => row.ip) ?? []), ip];
        await apiRequest("/publishers/me/ip-whitelist", { method: "PUT", body: { ip_whitelist: values } });
        await reload();
      },
      removeIp: async (id) => {
        const values = (snapshot?.ips ?? []).filter((row) => row.id !== id).map((row) => row.ip);
        await apiRequest("/publishers/me/ip-whitelist", { method: "PUT", body: { ip_whitelist: values } });
        await reload();
      },
      notifications: snapshot?.notifications ?? [],
      unreadCount: 0,
      markAllRead: () => undefined,
      markRead: () => undefined,
      profile: snapshot?.profile ?? { fullName: "", publisherId: "", email: "", phone: "", country: "", website: "", trafficSources: [], joined: "—" },
      updateProfile,
      logs: snapshot?.postbackLogs ?? [],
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
    };
  }, [snapshot, campaigns, joinedSlugs, joinCampaign, updateProfile, saveGlobalPostback, reload, busy, prefs]);

  if (!snapshot && !error) return <div className="grid min-h-dvh place-items-center bg-background"><p className="flex items-center gap-2 text-sm text-muted-foreground"><InlineSpinner /> Connecting to CrosX API…</p></div>;
  if (!snapshot && error) return <ConnectionState error={error} retry={reload} />;
  return <PublisherMockContext.Provider key={revision} value={value}>{children}</PublisherMockContext.Provider>;
}

export function usePublisherMock() {
  const context = useContext(PublisherMockContext);
  if (!context) throw new Error("usePublisherMock must be used inside PublisherMockProvider");
  return context;
}
