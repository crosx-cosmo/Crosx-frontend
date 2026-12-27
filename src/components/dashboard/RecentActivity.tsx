import { BadgeIndianRupee, CheckCircle2, MousePointerClick, Plus } from "lucide-react";
import { motion } from "motion/react";
import { Panel, Bone } from "./kit";
import { EASE_LUX } from "@/lib/motion-presets";
import type { Activity } from "@/lib/publisher-data";
import { usePublisherCore, usePublisherData, usePublisherResources } from "./mock-store";

const ICONS = {
  conversion: CheckCircle2,
  click: MousePointerClick,
  payout: BadgeIndianRupee,
  join: Plus,
} as const;

export function RecentActivity({ items: supplied }: { items?: Activity[] }) {
  const records = usePublisherResources(["conversions", "withdrawals"], !supplied);
  // Each row names its campaign, so the feed also waits for the campaign list.
  const names = usePublisherCore(supplied ? [] : ["campaigns"]);
  const ready = records.ready && names.ready;
  const error = records.error || names.failed;
  const retry = () => (names.failed ? names.retry() : records.retry());
  const { activity } = usePublisherData();
  const items = supplied ?? activity;
  const loading = !supplied && !ready;
  return (
    <Panel
      title="Recent Activity"
      description="Live feed of conversions, clicks and payouts on your account."
    >
      {loading && error ? (
        <p className="text-[13px] text-muted-foreground" role="alert">
          Recent activity couldn’t be loaded.{" "}
          <button type="button" onClick={() => void retry()} className="font-semibold text-brand underline-offset-4 hover:underline">Try again</button>
        </p>
      ) : loading ? (
        <div role="status" aria-label="Loading recent activity" className="grid gap-4 motion-reduce:[&_*]:animate-none">
          {[0, 1, 2, 3].map((row) => <div key={row} className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3"><Bone className="size-8 rounded-full" /><div className="grid gap-2"><Bone className="h-3.5 w-4/5" /><Bone className="h-3 w-2/5" /></div></div>)}
        </div>
      ) : items.length === 0 ? (
        <p className="text-[13px] text-muted-foreground">No conversions or withdrawals yet.</p>
      ) : (
      <ol className="relative grid gap-4 pl-6">
        <span aria-hidden="true" className="absolute bottom-2 left-[9px] top-2 w-px bg-hairline" />
        {items.map((a, i) => {
          const Icon = ICONS[a.type];
          return (
            <motion.li
              key={a.id}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.2, delay: i * 0.02, ease: EASE_LUX }}
              className="relative"
            >
              <span className="absolute -left-6 top-0.5 grid size-[19px] place-items-center rounded-full border border-hairline bg-surface-2 text-brand">
                <Icon className="size-3" aria-hidden="true" />
              </span>
              <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
                <div className="min-w-0">
                  <p className="truncate text-[13px] font-semibold">{a.title}</p>
                  <p className="truncate text-xs text-muted-foreground">
                    {a.campaign} • {a.meta}
                  </p>
                </div>
                <p className="shrink-0 text-[11px] text-muted-foreground">{a.time}</p>
              </div>
            </motion.li>
          );
        })}
      </ol>
      )}
    </Panel>
  );
}
