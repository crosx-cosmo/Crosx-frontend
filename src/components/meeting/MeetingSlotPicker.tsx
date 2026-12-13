import { useCallback, useEffect, useRef, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Clock3, Loader2, RefreshCw } from "lucide-react";
import { formatTimeLabel } from "@/lib/meeting-booking";
import { getMeetingAvailability, type MeetingAvailability } from "@/lib/meetings.functions";
import { cn } from "@/lib/utils";

export function MeetingSlotPicker({ date, timezone, duration, value, onChange, disabled = false }: {
  date: string;
  timezone: string;
  duration: number;
  value: string;
  onChange: (time: string) => void;
  disabled?: boolean;
}) {
  const fetchAvailability = useServerFn(getMeetingAvailability);
  const [result, setResult] = useState<MeetingAvailability | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [revision, setRevision] = useState(0);
  const requestId = useRef(0);

  const load = useCallback(async () => {
    const currentRequest = ++requestId.current;
    if (!date) { setResult(null); setError(""); return; }
    setLoading(true);
    try {
      const next = await fetchAvailability({ data: { date, timezone, duration } });
      if (currentRequest !== requestId.current) return;
      setResult(next); setError("");
    } catch {
      if (currentRequest !== requestId.current) return;
      setResult(null); setError("Live availability could not be loaded. Please retry.");
    } finally {
      if (currentRequest === requestId.current) setLoading(false);
    }
  }, [date, timezone, duration, fetchAvailability, revision]);
  useEffect(() => { void load(); }, [load]);
  useEffect(() => {
    if (result && value && !result.slots.some((slot) => slot.time === value)) onChange("");
  }, [result, value, onChange]);

  return <div className="grid gap-2">
    <div className="flex items-center justify-between gap-3">
      <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">Available time <span aria-hidden="true" className="ml-0.5 text-destructive">*</span></span>
      {date && !loading ? <button type="button" onClick={() => setRevision((current) => current + 1)} className="inline-flex items-center gap-1 text-xs font-semibold text-brand"><RefreshCw className="size-3" aria-hidden="true" />Refresh</button> : null}
    </div>
    {!date ? <p className="rounded-xl border border-dashed border-hairline bg-surface/40 p-3 text-xs text-muted-foreground">Select a date to load real open slots.</p> : loading ? <p className="flex items-center gap-2 rounded-xl border border-hairline bg-surface/40 p-3 text-xs text-muted-foreground"><Loader2 className="size-4 animate-spin text-brand" aria-hidden="true" />Checking live availability…</p> : error ? <p role="alert" className="text-xs font-medium text-destructive">{error}</p> : result?.slots.length ? <div className="grid max-h-56 grid-cols-3 gap-2 overflow-y-auto pr-1 sm:grid-cols-4" role="group" aria-label="Available meeting times">{result.slots.map((slot) => <button key={slot.start_at} type="button" disabled={disabled} aria-pressed={value === slot.time} onClick={() => onChange(slot.time)} className={cn("inline-flex min-h-10 items-center justify-center gap-1.5 rounded-xl border px-2 text-xs font-semibold transition-colors disabled:opacity-50", value === slot.time ? "border-brand bg-brand text-primary-foreground" : "border-border/70 bg-surface/50 text-foreground hover:border-brand/50")}><Clock3 className="size-3.5" aria-hidden="true" />{formatTimeLabel(slot.time)}</button>)}</div> : <p className="rounded-xl border border-dashed border-hairline bg-surface/40 p-3 text-xs text-muted-foreground">No open slots remain for this date and duration. Choose another date.</p>}
  </div>;
}
