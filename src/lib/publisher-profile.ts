import { useCallback, useEffect, useState } from "react";
import { apiRequest } from "./api-client";
import { COUNTRIES } from "./geo-data";

export const TRAFFIC_SOURCES = ["Facebook", "Instagram", "Telegram", "WhatsApp", "YouTube", "Google Ads", "Native Ads", "SEO", "Website / Blog", "Email Marketing", "Influencer", "Others"] as const;
export const PUBLISHER_TYPES = ["Agency Owner", "Employee", "Affiliate Employee"] as const;

export type PublisherAccount = {
  fullName: string;
  email: string;
  mobile: string;
  companyName: string;
  website: string;
  publisherType: string;
  gstNumber: string;
  trafficSources: string[];
  country: string;
  state: string;
  city: string;
  pincode: string;
  accountType: string;
  publisherId: string;
  joined: string;
};
type ProfileRow = {
  full_name: string | null;
  email: string | null;
  mobile: string | null;
  company_name: string | null;
  website: string | null;
  role: string;
  gst_number: string | null;
  traffic_sources: string[] | null;
  country: string | null;
  state: string | null;
  city: string | null;
  pincode: string | null;
  account_type: string;
  created_at: string;
};

export function countryLabel(value: string) {
  return COUNTRIES.find((country) => country.code === value)?.name ?? value;
}
export function publisherIdFor(userId: string) {
  return userId;
}

function toAccount(row: ProfileRow, userId: string): PublisherAccount {
  return {
    fullName: row.full_name ?? "",
    email: row.email ?? "",
    mobile: row.mobile ?? "",
    companyName: row.company_name ?? "",
    website: row.website ?? "",
    publisherType: row.role ?? "",
    gstNumber: row.gst_number ?? "",
    trafficSources: row.traffic_sources ?? [],
    country: row.country ?? "",
    state: row.state ?? "",
    city: row.city ?? "",
    pincode: row.pincode ?? "",
    accountType: row.account_type ?? "publisher",
    publisherId: publisherIdFor(userId),
    joined: row.created_at ? new Date(row.created_at).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }) : "—",
  };
}

export type EditablePatch = Partial<Pick<PublisherAccount, "fullName" | "mobile" | "companyName" | "website" | "publisherType" | "gstNumber" | "trafficSources" | "country" | "state" | "city" | "pincode">>;

function toApiPatch(patch: EditablePatch) {
  return {
    full_name: patch.fullName?.trim(),
    mobile: patch.mobile?.trim(),
    company_name: patch.companyName?.trim(),
    website: patch.website?.trim(),
    traffic_sources: patch.trafficSources,
    gst_number: patch.gstNumber?.trim(),
    country: patch.country,
    state: patch.state,
    city: patch.city,
    pincode: patch.pincode?.trim(),
  };
}

/** Live publisher profile from the standalone Express API. */
export function usePublisherAccount(userId: string | null | undefined, _email?: string | null, loadedRow?: Record<string, unknown>) {
  // The panel has already loaded this account; reuse it instead of asking again.
  const initial = userId && loadedRow ? toAccount(loadedRow as ProfileRow, userId) : null;
  const [account, setAccount] = useState<PublisherAccount | null>(initial);
  const [loading, setLoading] = useState(!initial);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    if (!userId) { setAccount(null); setLoading(false); return; }
    setLoading(true);
    try {
      const data = await apiRequest<ProfileRow>("/publishers/me");
      setAccount(toAccount(data, userId));
      setError(null);
    } catch (cause) {
      setAccount(null);
      setError(cause instanceof Error ? cause.message : "Could not load the publisher profile.");
    } finally {
      setLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    // Seeded once per account; later panel refreshes must not overwrite what is being edited.
    if (userId && loadedRow) { setAccount(toAccount(loadedRow as ProfileRow, userId)); setLoading(false); setError(null); return; }
    void load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [load]);

  const save = useCallback(async (patch: EditablePatch) => {
    if (!userId) throw new Error("Sign in again before editing your profile.");
    const data = await apiRequest<ProfileRow>("/publishers/me", { method: "PATCH", body: toApiPatch(patch) });
    setAccount(toAccount(data, userId));
    return data;
  }, [userId]);

  return { account, loading, error, reload: load, save };
}
