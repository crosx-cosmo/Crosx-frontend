import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { RefreshCw, WifiOff } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { ActionButton, Bone, CardsSkeleton, InlineSpinner, TableSkeleton } from "./kit";

/** Page-shaped placeholder: heading, number cards, then a table, at every screen width. */
function PageSkeleton({ header = true, cards = 3 }: { header?: boolean; cards?: number }) {
  return <div className="grid gap-5" aria-hidden="true">
    {header && <div className="mb-1 grid gap-4 sm:mb-3 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
      <div className="grid min-w-0 gap-2.5"><Bone className="h-3 w-20" /><Bone className="h-7 w-3/5 max-w-64 sm:h-8" /><Bone className="h-3.5 w-full max-w-md" /></div>
      <div className="flex gap-2"><Bone className="h-10 w-28 rounded-xl" /><Bone className="h-10 w-32 rounded-xl" /></div>
    </div>}
    <CardsSkeleton count={cards} />
    <div className="glass rounded-2xl p-4 sm:p-5">
      <div className="mb-5 grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
        <div className="grid gap-2"><Bone className="h-4 w-40" /><Bone className="h-3 w-3/4 max-w-xs" /></div>
        <Bone className="h-10 w-full rounded-xl sm:w-56" />
      </div>
      <TableSkeleton rows={6} />
    </div>
  </div>;
}

/** The panel frame (menu, top bar, page) drawn as placeholders while the account resolves. */
function ShellSkeleton({ label }: { label: string }) {
  return <div role="status" aria-label={label} className="min-h-dvh bg-background">
    <span className="sr-only">{label}</span>
    <div className="flex" aria-hidden="true">
      <aside className="hidden h-dvh w-[17rem] shrink-0 border-r border-hairline bg-surface/40 p-4 lg:block">
        <div className="flex h-16 items-center"><Logo /></div>
        <div className="mt-5 grid gap-3">{Array.from({ length: 9 }, (_, i) => <div key={i} className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3 px-2 py-1.5"><Bone className="size-5 rounded-md" /><Bone className="h-3.5" /></div>)}</div>
      </aside>
      <div className="min-w-0 flex-1">
        <div className="border-b border-hairline px-4 py-3 sm:px-6 lg:px-8">
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
            <div className="flex min-w-0 items-center gap-3">
              <Bone className="size-10 shrink-0 rounded-xl lg:hidden" />
              <span className="lg:hidden"><Logo /></span>
              <Bone className="hidden h-10 w-full max-w-md rounded-xl md:block" />
            </div>
            <div className="flex shrink-0 items-center gap-2"><Bone className="hidden h-10 w-24 rounded-xl sm:block" /><Bone className="size-10 rounded-xl" /><Bone className="size-10 rounded-full" /></div>
          </div>
          <Bone className="mt-3 h-10 rounded-xl md:hidden" />
        </div>
        <main className="px-4 py-6 sm:px-6 lg:px-8 lg:py-9"><PageSkeleton cards={6} /></main>
      </div>
    </div>
  </div>;
}

/** Real loading with the panel's own shape, without a timer or setup copy. */
export function PanelLoading() {
  return <ShellSkeleton label="Loading your workspace" />;
}

/** Layout-matched publisher entrance, shown immediately while session/data resolves. */
export function PublisherDashboardLoading() {
  return <ShellSkeleton label="Loading publisher dashboard" />;
}

/** In-page loading for one screen while the surrounding panel stays usable. */
export function SectionLoading({ header = true }: { header?: boolean }) {
  return <div role="status" aria-label="Loading this page">
    <span className="sr-only">Loading this page</span>
    <PageSkeleton header={header} />
  </div>;
}

/** A small notice for one block of a page whose data did not arrive; the rest of the page stays usable. */
export function BlockUnavailable({ retry }: { retry: () => Promise<void> }) {
  const [busy, setBusy] = useState(false);
  return <div className="glass grid place-items-center gap-3 rounded-2xl p-5 text-center" role="alert">
    <p className="text-sm text-muted-foreground">This part couldn’t be loaded.</p>
    <ActionButton icon={RefreshCw} disabled={busy} onClick={async () => {
      setBusy(true);
      try { await retry(); } finally { setBusy(false); }
    }}>{busy ? <InlineSpinner /> : null}Try again</ActionButton>
  </div>;
}

export function SectionUnavailable({ retry }: { retry: () => Promise<void> }) {
  const [busy, setBusy] = useState(false);
  return <div className="glass mx-auto w-full max-w-md rounded-3xl p-8 text-center">
    <span className="mx-auto grid size-12 place-items-center rounded-2xl bg-brand/12 text-brand"><WifiOff className="size-5" aria-hidden="true" /></span>
    <h2 className="mt-5 font-display text-lg font-black">This page is temporarily unavailable</h2>
    <p className="mt-2 text-sm leading-relaxed text-muted-foreground" role="alert">We couldn’t load this page. Please try again shortly.</p>
    <ActionButton className="mt-6" variant="solid" icon={RefreshCw} disabled={busy} onClick={async () => {
      setBusy(true);
      try { await retry(); } finally { setBusy(false); }
    }}>{busy ? <InlineSpinner /> : null}Try again</ActionButton>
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
/** Shown inside the panel when an address has no screen, so the menu and header stay usable. */
export function PanelPageNotFound({ home }: { home: "/admin/dashboard" | "/publisher/dashboard" }) {
  return (
    <div className="glass mx-auto mt-6 w-full max-w-md rounded-3xl p-8 text-center">
      <h1 className="font-display text-lg font-black">Page not available</h1>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
        This address does not open a screen in your workspace. Use the menu or go back to the dashboard.
      </p>
      <Link
        to={home}
        className="mt-6 inline-flex h-10 items-center rounded-xl bg-brand px-4 text-sm font-semibold text-primary-foreground transition-colors duration-300 hover:bg-brand-soft"
      >
        Back to dashboard
      </Link>
    </div>
  );
}
