import { BadgeIndianRupee, CheckCircle2, XCircle } from "lucide-react";
import { Panel, StatusBadge } from "@/components/dashboard/kit";
import type { CampaignDraft } from "@/lib/admin-campaign-draft";

export function CampaignLivePreview({ form }: { form: CampaignDraft }) {
  const liveEvents = form.events.filter((event) => event.enabled);
  return (
        <Panel
          title="Live Preview"
          description="Exactly how publishers will see this campaign in the Marketplace."
        >
          <div className="grid gap-3">
            <div className="rounded-2xl border border-hairline bg-surface-2/35 p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3">
                  {form.logoUrl ? (
                    <img
                      src={form.logoUrl}
                      alt={`${form.name || "Campaign"} logo`}
                      className="size-10 shrink-0 rounded-xl border border-hairline object-cover"
                    />
                  ) : (
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-hairline bg-brand/10 font-display text-sm font-black text-brand">
                      {(form.name || "C").slice(0, 2).toUpperCase()}
                    </span>
                  )}
                  <div className="min-w-0">
                    <p className="truncate font-display text-base font-bold">
                      {form.name || "Untitled Campaign"}
                    </p>
                    <p className="truncate text-xs text-muted-foreground">
                      {form.tagline || "Campaign tagline"}
                    </p>
                  </div>
                </div>
                <StatusBadge tone={form.status === "Active" ? "success" : "warn"} dot>
                  {form.status}
                </StatusBadge>
              </div>

              <p className="mt-3 text-[13px] leading-relaxed text-muted-foreground">
                {form.description || "Campaign description shown to publishers."}
              </p>

              <dl className="mt-4 grid grid-cols-2 gap-3">
                {[
                  { label: "Offer ID", value: form.offerId || "—" },
                  { label: "Advertiser", value: form.advertiser || "—" },
                  { label: "Category", value: form.category },
                  { label: "Model", value: form.model },
                  { label: "Payout", value: form.payout ? `₹${form.payout}` : "—" },
                  { label: "EPC", value: form.epc ? `₹${form.epc}` : "—" },
                  { label: "Geo", value: form.geo },
                  { label: "Devices", value: form.devices },
                  { label: "Daily Cap", value: form.dailyCap || "—" },
                  { label: "Monthly Cap", value: form.monthlyCap || "—" },
                  { label: "Approval Rate", value: form.approvalRate ? `${form.approvalRate}%` : "—" },
                  { label: "Confirm Time", value: `${form.conversionDays || "—"} days` },
                ].map((s) => (
                  <div key={s.label} className="rounded-xl border border-hairline bg-surface/60 p-3">
                    <dt className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                      {s.label}
                    </dt>
                    <dd className="mt-1 truncate text-sm font-bold">{s.value}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-4 rounded-xl border border-hairline bg-surface/60 p-3">
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                  KPI
                </p>
                <p className="mt-1 text-[13px] leading-relaxed">{form.kpi || "—"}</p>
              </div>
            </div>

            <div className="rounded-2xl border border-hairline bg-surface-2/35 p-4">
              <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                Conversion Events ({liveEvents.length})
              </p>
              <ul className="mt-2 grid gap-2">
                {liveEvents.map((ev) => (
                  <li key={ev.id} className="rounded-xl border border-hairline bg-surface/60 p-3">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="truncate text-[13px] font-bold">{ev.name || "Untitled event"}</p>
                        <p className="font-mono text-[11px] text-muted-foreground">
                          {ev.slug || "event_slug"}
                        </p>
                      </div>
                      <p className="inline-flex shrink-0 items-center gap-1 text-[13px] font-bold tabular-nums">
                        <BadgeIndianRupee className="size-3.5 text-brand" aria-hidden="true" />
                        {ev.payout || "0"}
                      </p>
                    </div>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      <StatusBadge tone={ev.payable ? "success" : "neutral"}>
                        {ev.payable ? "Payable" : "Non-payable"}
                      </StatusBadge>
                      {ev.alert && <StatusBadge tone="brand">Alert on</StatusBadge>}
                      {ev.cap && <StatusBadge tone="neutral">Cap {ev.cap}</StatusBadge>}
                    </div>
                  </li>
                ))}
                {liveEvents.length === 0 && (
                  <li className="text-[12.5px] text-muted-foreground">No enabled events yet.</li>
                )}
              </ul>
            </div>

            <div className="rounded-2xl border border-hairline bg-surface-2/35 p-4">
              <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                Traffic Rules
              </p>
              <ul className="mt-2 flex flex-wrap gap-1.5">
                {form.allowed.map((a) => (
                  <li key={a}>
                    <StatusBadge tone="success">
                      <CheckCircle2 className="size-3" aria-hidden="true" />
                      {a}
                    </StatusBadge>
                  </li>
                ))}
                {form.disallowed.map((d) => (
                  <li key={d}>
                    <StatusBadge tone="danger">
                      <XCircle className="size-3" aria-hidden="true" />
                      {d}
                    </StatusBadge>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-hairline bg-surface-2/35 p-4">
              <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                Terms sections
              </p>
              <ul className="mt-2 grid gap-1.5">
                {[
                  { label: "KPI Rules", n: form.kpiRules.length },
                  { label: "Traffic Rules", n: form.trafficRules.length },
                  { label: "Conversion Rules", n: form.conversionRules.length },
                  { label: "Publisher Requirements", n: form.publisherRequirements.length },
                  { label: "KYC Requirements", n: form.kycRequirements.length },
                  { label: "Brand Guidelines", n: form.brandGuidelines.length },
                  { label: "Terms & Conditions", n: form.terms.length },
                ].map((s) => (
                  <li
                    key={s.label}
                    className="flex items-center justify-between gap-2 text-[13px] text-muted-foreground"
                  >
                    <span>{s.label}</span>
                    <span className="rounded-full bg-brand/12 px-2 py-0.5 text-[11px] font-bold text-brand">
                      {s.n}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-hairline bg-surface-2/35 p-4">
              <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                Tracking · {form.trackingType}
              </p>
              <p className="mt-2 break-all font-mono text-[12px] text-brand">
                {form.trackingUrl || "https://track.crosx.in/click?cmp=campaign-slug"}
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {form.supportedParams.map((p) => (
                  <StatusBadge key={p} tone="neutral">
                    {p}
                  </StatusBadge>
                ))}
              </div>
              <ul className="mt-3 grid gap-1.5 text-xs text-muted-foreground">
                {form.landingPages.map((lp) => (
                  <li key={lp} className="flex items-center gap-2">
                    <CheckCircle2 className="size-3.5 text-brand" aria-hidden="true" />
                    {lp}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Panel>
  );
}
