import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { usePublisherMock, usePublisherResources } from "@/components/dashboard/mock-store";
import type { Campaign } from "@/lib/publisher-data";
import { postbackResult } from "./postback-result";
import { ActionButton, Panel, LinesSkeleton } from "@/components/dashboard/kit";
import { apiRequest } from "@/lib/api-client";

export type PostbackConfig = {
  id: string;
  eventSlug: string | null;
  url: string;
  active: boolean;
  lastTest: { ok: boolean; status: number | null; at: string } | null;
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
  testPostback: (id: string) => Promise<{ ok: boolean; status: number | null }>;
};
const Ctx = createContext<Store | null>(null);
export const DEFAULT_GLOBAL_URL = "";
export { isValidPostbackUrl } from "./publisher-postback";

export function CampaignPostbackProvider({ campaign, children }: { campaign: Campaign; children: ReactNode }) {
  // Postbacks come from the panel's one loaded list; only the changed list is reloaded after an edit.
  const { snapshot, refresh } = usePublisherMock();
  const { ready, error: failed, retry } = usePublisherResources(["postbacks"]);
  const [tests, setTests] = useState<Record<string, PostbackConfig["lastTest"]>>({});
  const rows = snapshot?.postbacks;
  const items = useMemo<PostbackConfig[]>(() => (rows ?? []).filter((row) => row.campaignId === campaign.id)
    .map((row) => ({ id: row.id, eventSlug: row.events[0] ?? null, url: row.url, active: row.active, lastTest: tests[row.id] ?? null })), [rows, campaign.id, tests]);
  const reload = useCallback(() => refresh(["postbacks"]), [refresh]);
  const loading = !ready && !failed;
  const error = failed && !ready ? "Could not load campaign postbacks. Try again before changing configuration." : "";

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
      const result = await apiRequest<{ status?: number | null; ok?: boolean; response_status?: number; status_code?: number }>(`/publishers/me/postbacks/${id}/test`, { method: "POST" });
      const { status, ok } = postbackResult(result);
      setTests((previous) => ({ ...previous, [id]: { ok, status, at: new Date().toLocaleTimeString("en-GB", { hour12: false }) } }));
      return { ok, status };
    },
  }), [campaign, global, forEvent, activeForEvent, items, savePostback, reload]);

  if (error) return <Panel title="Campaign Postbacks"><p role="alert" className="text-sm text-brand">{error}</p><ActionButton onClick={() => void retry()}>Try again</ActionButton></Panel>;
  if (loading) return <Panel title="Campaign Postbacks"><LinesSkeleton lines={3} label="Loading postbacks" /></Panel>;
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCampaignPostbacks() {
  const context = useContext(Ctx);
  if (!context) throw new Error("useCampaignPostbacks must be used inside CampaignPostbackProvider");
  return context;
}
