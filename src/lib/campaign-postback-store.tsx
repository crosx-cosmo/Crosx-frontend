import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { Campaign } from "@/lib/publisher-data";
import { apiRequest } from "@/lib/api-client";

export type PostbackConfig = {
  id: string;
  eventSlug: string | null;
  url: string;
  active: boolean;
  lastTest: { ok: boolean; status: number; at: string } | null;
};
export type PostbackScope = { kind: "global" } | { kind: "event"; slug: string; name: string };

type Store = {
  campaign: Campaign;
  global: PostbackConfig;
  forEvent: (slug: string) => PostbackConfig[];
  activeForEvent: (slug: string) => PostbackConfig[];
  isOverridden: (slug: string) => boolean;
  savePostback: (input: { id?: string; eventSlug: string | null; url: string; active: boolean }) => Promise<void>;
  removePostback: (id: string) => Promise<void>;
  toggleActive: (id: string) => Promise<void>;
  testPostback: (id: string) => Promise<{ ok: boolean; status: number }>;
};
const Ctx = createContext<Store | null>(null);
export const DEFAULT_GLOBAL_URL = "";

type ApiPostback = { id: string; campaign_id: string | null; url: string; events: string[]; is_active: boolean };
const toConfig = (row: ApiPostback): PostbackConfig => ({ id: row.id, eventSlug: row.events?.[0] ?? null, url: row.url, active: row.is_active, lastTest: null });

export function isValidPostbackUrl(url: string) {
  const value = url.trim();
  if (!/^https?:\/\//i.test(value)) return false;
  try { new URL(value); return true; } catch { return false; }
}

export function CampaignPostbackProvider({ campaign, children }: { campaign: Campaign; children: ReactNode }) {
  const [items, setItems] = useState<PostbackConfig[]>([]);

  const reload = useCallback(async () => {
    const rows = await apiRequest<ApiPostback[]>("/publishers/me/postbacks");
    setItems(rows.filter((row) => row.campaign_id === campaign.id).map(toConfig));
  }, [campaign.id]);
  useEffect(() => { void reload().catch(() => setItems([])); }, [reload]);

  const global = useMemo(() => items.find((item) => item.eventSlug === null) ?? { id: "", eventSlug: null, url: "", active: false, lastTest: null }, [items]);
  const forEvent = useCallback((slug: string) => items.filter((item) => item.eventSlug === slug), [items]);
  const activeForEvent = useCallback((slug: string) => items.filter((item) => item.eventSlug === slug && item.active), [items]);

  const savePostback = useCallback<Store["savePostback"]>(async (input) => {
    const body = { url: input.url, is_active: input.active, campaign_id: campaign.id, events: input.eventSlug ? [input.eventSlug] : [] };
    await apiRequest(input.id ? `/publishers/me/postbacks/${input.id}` : "/publishers/me/postbacks", { method: input.id ? "PATCH" : "POST", body });
    await reload();
  }, [campaign.id, reload]);

  const value = useMemo<Store>(() => ({
    campaign,
    global,
    forEvent,
    activeForEvent,
    isOverridden: (slug) => items.some((item) => item.eventSlug === slug && item.active),
    savePostback,
    removePostback: async (id) => { await apiRequest(`/publishers/me/postbacks/${id}`, { method: "DELETE" }); await reload(); },
    toggleActive: async (id) => {
      const target = items.find((item) => item.id === id);
      if (!target) throw new Error("Postback not found.");
      await apiRequest(`/publishers/me/postbacks/${id}`, { method: "PATCH", body: { is_active: !target.active } });
      await reload();
    },
    testPostback: async (id) => {
      if (!id) throw new Error("Save the postback before testing it.");
      const result = await apiRequest<{ status?: string; response_status?: number; status_code?: number }>(`/publishers/me/postbacks/${id}/test`, { method: "POST" });
      const status = Number(result.response_status ?? result.status_code ?? (result.status === "success" ? 200 : 500));
      const ok = result.status === "success" || (status >= 200 && status < 300);
      setItems((previous) => previous.map((item) => item.id === id ? { ...item, lastTest: { ok, status, at: new Date().toLocaleTimeString("en-GB", { hour12: false }) } } : item));
      return { ok, status };
    },
  }), [campaign, global, forEvent, activeForEvent, items, savePostback, reload]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCampaignPostbacks() {
  const context = useContext(Ctx);
  if (!context) throw new Error("useCampaignPostbacks must be used inside CampaignPostbackProvider");
  return context;
}
