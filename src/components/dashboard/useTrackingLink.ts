import { useEffect, useState } from "react";
import { publisherTrackingUrl, requestTrackingLink } from "@/lib/tracking-link";
import { publisherSubQuery } from "@/lib/crosx-parameters";

/** One cancellable lifecycle for both copy surfaces; never retain another campaign's URL. */
export function useTrackingLink(id: string | undefined, enabled = true, values: Record<string, string> = {}) {
  const [state, setState] = useState({ key: "", link: "", loading: false, error: "" });
  const [revision, setRevision] = useState(0);
  const queryKey = JSON.stringify(publisherSubQuery(values));
  const key = JSON.stringify([id, enabled, queryKey, revision]);
  useEffect(() => {
    if (!enabled || !id) return;
    const controller = new AbortController();
    setState({ key, link: "", loading: true, error: "" });
    const query = JSON.parse(queryKey) as Record<string, string>;
    const load = () => void requestTrackingLink(id, query, controller.signal)
      .then((response) => { if (!controller.signal.aborted) setState({ key, link: publisherTrackingUrl(response), loading: false, error: "" }); })
      .catch((cause: unknown) => { if (!controller.signal.aborted) setState({ key, link: "", loading: false, error: cause instanceof Error ? cause.message : "Could not generate the tracking link." }); });
    const timer = Object.values(query).some(Boolean) ? window.setTimeout(load, 250) : undefined;
    if (timer === undefined) load();
    return () => { window.clearTimeout(timer); controller.abort(); };
  }, [key, id, enabled, queryKey]);
  const current = state.key === key ? state : { link: "", loading: enabled && Boolean(id), error: "" };
  return { ...current, retry: () => setRevision((value) => value + 1) };
}
