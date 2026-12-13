import { useState } from "react";
import { RefreshCw, WifiOff } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { ActionButton, CardsSkeleton, InlineSpinner, TableSkeleton } from "./kit";

/** Real loading with the established panel skeletons, without a timer or setup copy. */
export function PanelLoading() {
  return <div className="grid min-h-dvh place-items-center bg-background px-4 py-8" role="status" aria-label="Loading your workspace">
    <div className="grid w-full max-w-5xl gap-6 motion-reduce:[&_*]:animate-none">
      <div className="flex items-center justify-between gap-4"><Logo /><span className="text-xs font-semibold text-muted-foreground">Loading…</span></div>
      <CardsSkeleton count={3} />
      <TableSkeleton rows={6} />
    </div>
  </div>;
}

export function PanelUnavailable({ retry }: { retry: () => Promise<void> }) {
  const [busy, setBusy] = useState(false);
  return <div className="grid min-h-dvh place-items-center bg-background px-4">
    <div className="glass w-full max-w-md rounded-3xl p-8 text-center">
      <span className="mx-auto grid size-12 place-items-center rounded-2xl bg-brand/12 text-brand"><WifiOff className="size-5" aria-hidden="true" /></span>
      <h1 className="mt-5 font-display text-xl font-black">Your workspace is temporarily unavailable</h1>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground" role="alert">We couldn’t load your account. Please try again shortly.</p>
      <ActionButton className="mt-6" variant="solid" icon={RefreshCw} disabled={busy} onClick={async () => {
        setBusy(true);
        try { await retry(); } catch { /* The provider retains the retry state. */ } finally { setBusy(false); }
      }}>{busy ? <InlineSpinner /> : null}Try again</ActionButton>
    </div>
  </div>;
}