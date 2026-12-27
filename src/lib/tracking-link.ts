import { apiRequest, type ApiQuery } from "./api-client";
export type TrackingLinkResponse = { tracking_url: string; short_tracking_url?: string | null; offer_number?: number; publisher_number?: number };
export function publisherTrackingUrl(response: TrackingLinkResponse) {
  return response.short_tracking_url || response.tracking_url;
}
/** Display the backend-owned URL unchanged; UUID compatibility remains on the server. */
export async function requestTrackingLink(id: string, query: ApiQuery, signal?: AbortSignal) {
  const response = await apiRequest<TrackingLinkResponse>(`/campaigns/${encodeURIComponent(id)}/link`, { query, signal });
  if (!publisherTrackingUrl(response)) throw new Error("No tracking link is available. Please try again.");
  return response;
}
