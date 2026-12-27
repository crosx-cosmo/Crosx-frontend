import { createFileRoute } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { Check, FlaskConical, Send, Timer, X, Zap } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/dashboard/DashboardShell";
import { dashboardHead } from "@/components/dashboard/head";
import {
  ActionButton,
  type BadgeTone,
  InlineSpinner,
  KpiCard,
  Panel,
  Segmented,
  Select,
  StatusBadge,
  TextField,
} from "@/components/dashboard/kit";
import { CAMPAIGNS, PUBLISHERS } from "@/lib/admin-data";
import { ApiError } from "@/lib/api-client";
import { runInboundPostbackTest, runPublisherPostbackTest } from "@/lib/panel-api";
import {
  inboundTestBody,
  publisherTestBody,
  sessionTotals,
  testFailureMessage,
  type CheckStatus,
  type InboundTestResult,
  type PublisherTestResult,
  type SessionRun,
} from "@/lib/postback-test";

type Tab = "publisher" | "inbound";

export const Route = createFileRoute("/admin/dashboard/postback/test")({
  validateSearch: (search: Record<string, unknown>): { tab?: "inbound" } =>
    search["tab"] === "inbound" ? { tab: "inbound" } : {},
  component: Page,
  head: () =>
    dashboardHead(
      "Test Postback — CrosX Admin",
      "Send a real test postback to a publisher or check an advertiser postback before a campaign goes live.",
    ),
});

const TABS: { key: Tab; label: string }[] = [
  { key: "publisher", label: "Publisher Postback" },
  { key: "inbound", label: "Advertiser Postback" },
];

const failure = (error: unknown) =>
  error instanceof ApiError
    ? testFailureMessage(error.status, error.message)
    : error instanceof Error
      ? error.message
      : "The test could not be run. Please try again.";

function Page() {
  const tab: Tab = Route.useSearch().tab ?? "publisher";
  const navigate = Route.useNavigate();
  const [runs, setRuns] = useState<SessionRun[]>([]);
  const record = (run: SessionRun) => setRuns((prev) => [...prev, run]);
  const totals = sessionTotals(runs);

  return (
    <>
      <PageHeader
        eyebrow="Postback"
        title="Test Postback"
        description="Run a real test before a campaign goes live. Nothing is saved to reports, earnings or logs."
      />

      <div className="grid gap-5">
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          <KpiCard label="Tests This Session" value={totals.total} icon={Zap} trendTone="neutral" support="Run on this visit" delay={0} />
          <KpiCard label="Passed" value={totals.passed} icon={Check} trendTone="neutral" support="Every check or URL succeeded" delay={0.05} />
          <KpiCard label="Failed" value={totals.failed} icon={X} trendTone="neutral" support="At least one problem found" delay={0.1} />
          <KpiCard
            label="Avg Response Time"
            value={totals.avgLatency ?? "Not available"}
            suffix=" ms"
            icon={Timer}
            trendTone="neutral"
            support="Publisher URLs tested this visit"
            delay={0.15}
          />
        </div>

        <div>
          <Segmented
            options={TABS}
            value={tab}
            onChange={(next) => void navigate({ to: ".", search: next === "inbound" ? { tab: "inbound" } : {}, replace: true })}
          />
        </div>

        <div hidden={tab !== "publisher"}>
          <PublisherTest onRun={record} />
        </div>
        <div hidden={tab !== "inbound"}>
          <InboundTest onRun={record} />
        </div>
      </div>
    </>
  );
}

/* ----------------------------------------------------------------- shared */

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="grid gap-1.5">
      <span className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">{label}</span>
      {children}
    </label>
  );
}

function CampaignPicker({ value, onChange }: { value: string; onChange: (id: string) => void }) {
  return (
    <Field label="Campaign">
      <Select value={value} onChange={(e) => onChange(e.target.value)} aria-label="Campaign" disabled={CAMPAIGNS.length === 0}>
        {CAMPAIGNS.length === 0 ? <option value="">No campaigns yet</option> : null}
        {CAMPAIGNS.map((c) => (
          <option key={c.id} value={c.id}>
            {c.offerNumber ? `#${c.offerNumber} — ${c.name}` : c.name}
          </option>
        ))}
      </Select>
    </Field>
  );
}

function Empty({ children }: { children: ReactNode }) {
  return (
    <p className="rounded-2xl border border-dashed border-hairline bg-surface-2/35 p-6 text-center text-sm text-muted-foreground">
      {children}
    </p>
  );
}

function Detail({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div className="min-w-0">
      <dt className="text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-muted-foreground">{label}</dt>
      <dd className="mt-0.5 break-words text-sm font-semibold">{value}</dd>
    </div>
  );
}

const shown = (value: string | number | null | undefined) => (value === null || value === undefined || value === "" ? "—" : String(value));

/* -------------------------------------------------------- publisher test */

function PublisherTest({ onRun }: { onRun: (run: SessionRun) => void }) {
  const [campaignId, setCampaignId] = useState(CAMPAIGNS[0]?.id ?? "");
  const [publisherId, setPublisherId] = useState(PUBLISHERS[0]?.id ?? "");
  const [event, setEvent] = useState("");
  const [payout, setPayout] = useState("");
  const [clickId, setClickId] = useState("");
  const [postbackId, setPostbackId] = useState("");
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<PublisherTestResult | null>(null);

  const run = async () => {
    let body: Record<string, string | number>;
    try {
      body = publisherTestBody({ campaignId, publisherId, event, payout, clickId, postbackId });
    } catch (error) {
      toast.error(failure(error));
      return;
    }
    setBusy(true);
    try {
      const response = await runPublisherPostbackTest(body);
      const results = Array.isArray(response.results) ? response.results : [];
      setResult({ ...response, results });
      onRun({ ok: response.ok === true, latencies: results.map((r) => r.latency_ms) });
      response.ok === true ? toast.success(response.message || "Test postback delivered.") : toast.error(response.message || "The test postback did not succeed.");
    } catch (error) {
      toast.error(failure(error));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
      <Panel
        title="Publisher postback test"
        description="Sends a sample conversion to the publisher's saved postback URLs. The publisher's server receives a real request."
      >
        <div className="grid gap-4">
          <CampaignPicker value={campaignId} onChange={setCampaignId} />
          <Field label="Publisher">
            <Select value={publisherId} onChange={(e) => setPublisherId(e.target.value)} aria-label="Publisher" disabled={PUBLISHERS.length === 0}>
              {PUBLISHERS.length === 0 ? <option value="">No publishers yet</option> : null}
              {PUBLISHERS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </Select>
          </Field>
          <div className="grid gap-4 sm:grid-cols-2">
            <TextField label="Event (optional)" value={event} onChange={(e) => setEvent(e.target.value)} placeholder="conversion" />
            <TextField label="Payout (optional)" value={payout} onChange={(e) => setPayout(e.target.value)} inputMode="decimal" placeholder="Campaign payout" />
          </div>
          <TextField label="Click ID (optional)" value={clickId} onChange={(e) => setClickId(e.target.value)} placeholder="A test click ID is created for you" />
          <TextField label="Postback ID (optional)" value={postbackId} onChange={(e) => setPostbackId(e.target.value)} placeholder="Leave blank to test every saved URL" />
          <div>
            <ActionButton variant="solid" icon={Send} onClick={() => void run()} disabled={busy || !campaignId || !publisherId}>
              {busy ? "Sending..." : "Send Test Postback"}
            </ActionButton>
          </div>
        </div>
      </Panel>

      <Panel title="Result" description="The latest publisher test, exactly as the publisher's server answered.">
        {busy ? (
          <p className="mb-3 inline-flex items-center gap-2 text-sm text-muted-foreground">
            <InlineSpinner /> Sending test postback...
          </p>
        ) : null}
        {!result ? (
          busy ? null : <Empty>Send a test to see the response here.</Empty>
        ) : (
          <div className="grid gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <StatusBadge tone={result.ok ? "success" : "danger"} dot>
                {result.ok ? "Passed" : "Failed"}
              </StatusBadge>
              <span className="text-sm text-muted-foreground">{result.message}</span>
            </div>
            <dl className="grid grid-cols-2 gap-3 rounded-2xl border border-hairline bg-surface-2/35 p-3.5 sm:grid-cols-3">
              <Detail label="Campaign" value={shown(result.campaign?.title)} />
              <Detail label="Publisher" value={shown(result.publisher?.full_name)} />
              <Detail label="Event" value={shown(result.sample?.event)} />
              <Detail label="Payout" value={shown(result.sample?.payout)} />
              <Detail label="Click ID" value={<span className="font-mono text-[0.8125rem]">{shown(result.sample?.click_id)}</span>} />
            </dl>
            {result.results.length === 0 ? (
              <Empty>This publisher has no saved postback URL for this campaign, so nothing was sent.</Empty>
            ) : (
              <ul className="grid gap-3">
                {result.results.map((r, i) => (
                  <li key={`${r.postback_id}-${i}`} className="rounded-2xl border border-hairline bg-surface-2/35 p-3.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <StatusBadge tone={r.ok ? "success" : "danger"} dot>
                        {r.status_code === null ? "No response" : `HTTP ${r.status_code}`}
                      </StatusBadge>
                      <StatusBadge tone="neutral">{r.latency_ms === null ? "Time not measured" : `${r.latency_ms} ms`}</StatusBadge>
                      <StatusBadge tone="neutral">{r.method}</StatusBadge>
                      <StatusBadge tone="neutral">{r.scope === "campaign" ? "Campaign URL" : "Global URL"}</StatusBadge>
                      {r.is_active ? null : <StatusBadge tone="warn">Switched off</StatusBadge>}
                    </div>
                    {r.name ? <p className="mt-2 text-sm font-semibold">{r.name}</p> : null}
                    <p className="mt-1.5 break-all font-mono text-[0.78rem] text-brand">{r.request_url}</p>
                    {r.error ? <p className="mt-2 text-sm text-brand">{r.error}</p> : null}
                    <pre className="mt-2.5 max-h-64 overflow-auto whitespace-pre-wrap break-all rounded-xl border border-hairline bg-surface/60 p-3 font-mono text-[0.75rem]">
                      {r.response_body ? r.response_body : "No response body"}
                    </pre>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </Panel>
    </div>
  );
}

/* ---------------------------------------------------------- inbound test */

const CHECK: Record<CheckStatus, { tone: BadgeTone; label: string }> = {
  pass: { tone: "success", label: "Pass" },
  fail: { tone: "danger", label: "Fail" },
  warn: { tone: "warn", label: "Warning" },
  skipped: { tone: "neutral", label: "Skipped" },
};
const CHECK_NAMES: Record<string, string> = {
  secret: "Secret",
  event: "Event",
  status: "Status",
  click_id: "Click ID",
  payout: "Payout",
  duplicate: "Duplicate",
  daily_cap: "Daily cap",
};

function InboundTest({ onRun }: { onRun: (run: SessionRun) => void }) {
  const [campaignId, setCampaignId] = useState(CAMPAIGNS[0]?.id ?? "");
  const [clickId, setClickId] = useState("");
  const [event, setEvent] = useState("");
  const [status, setStatus] = useState("");
  const [payout, setPayout] = useState("");
  const [secret, setSecret] = useState("");
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<InboundTestResult | null>(null);

  const run = async () => {
    let body: Record<string, string | number>;
    try {
      body = inboundTestBody({ campaignId, clickId, event, status, payout, secret });
    } catch (error) {
      toast.error(failure(error));
      return;
    }
    setBusy(true);
    try {
      const response = await runInboundPostbackTest(body);
      setResult({ ...response, checks: Array.isArray(response.checks) ? response.checks : [] });
      onRun({ ok: response.ok === true, latencies: [] });
      response.ok === true ? toast.success("Every check passed.") : toast.error("One or more checks failed.");
    } catch (error) {
      toast.error(failure(error));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
      <Panel
        title="Advertiser postback check"
        description="Checks what would happen if the advertiser sent this postback to CrosX. It is a dry run: no conversion is recorded."
      >
        <div className="grid gap-4">
          <CampaignPicker value={campaignId} onChange={setCampaignId} />
          <TextField label="Click ID (optional)" value={clickId} onChange={(e) => setClickId(e.target.value)} placeholder="A real click ID from this campaign" />
          <div className="grid gap-4 sm:grid-cols-3">
            <TextField label="Event (optional)" value={event} onChange={(e) => setEvent(e.target.value)} placeholder="conversion" />
            <TextField label="Status (optional)" value={status} onChange={(e) => setStatus(e.target.value)} placeholder="approved" />
            <TextField label="Payout (optional)" value={payout} onChange={(e) => setPayout(e.target.value)} inputMode="decimal" />
          </div>
          <TextField
            label="Secret (optional)"
            type="password"
            value={secret}
            onChange={(e) => setSecret(e.target.value)}
            autoComplete="off"
            spellCheck={false}
            placeholder="The campaign's postback secret"
          />
          <p className="text-xs text-muted-foreground">The secret is used for this check only and is never stored or shown.</p>
          <div>
            <ActionButton variant="solid" icon={FlaskConical} onClick={() => void run()} disabled={busy || !campaignId}>
              {busy ? "Checking..." : "Run Check"}
            </ActionButton>
          </div>
        </div>
      </Panel>

      <Panel title="Result" description="The latest check, one line for each rule CrosX applies.">
        {busy ? (
          <p className="mb-3 inline-flex items-center gap-2 text-sm text-muted-foreground">
            <InlineSpinner /> Running the check...
          </p>
        ) : null}
        {!result ? (
          busy ? null : <Empty>Run a check to see each rule here.</Empty>
        ) : (
          <div className="grid gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <StatusBadge tone={result.ok ? "success" : "danger"} dot>
                {result.ok ? "Would be accepted" : "Would be rejected"}
              </StatusBadge>
              <span className="text-sm text-muted-foreground">
                {shown(result.campaign?.title)} · {result.secret_required ? "Secret required" : "No secret required"}
              </span>
            </div>
            <ul className="grid gap-2">
              {result.checks.map((check, i) => {
                const style = CHECK[check.status] ?? CHECK.skipped;
                return (
                  <li key={`${check.key}-${i}`} className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3 rounded-2xl border border-hairline bg-surface-2/35 p-3.5">
                    <div className="min-w-0">
                      <p className="text-sm font-semibold">{CHECK_NAMES[check.key] ?? check.key}</p>
                      <p className="mt-0.5 break-words text-sm text-muted-foreground">{check.message}</p>
                    </div>
                    <StatusBadge tone={style.tone} dot className="shrink-0">
                      {style.label}
                    </StatusBadge>
                  </li>
                );
              })}
            </ul>
            <dl className="grid grid-cols-2 gap-3 rounded-2xl border border-hairline bg-surface-2/35 p-3.5 sm:grid-cols-3">
              <Detail label="Event" value={shown(result.resolved?.event)} />
              <Detail label="Event recognised" value={result.resolved?.event_recognised == null ? "—" : result.resolved.event_recognised ? "Yes" : "No"} />
              <Detail label="Status" value={shown(result.resolved?.status)} />
              <Detail label="Payout" value={shown(result.resolved?.payout)} />
              <Detail label="Click ID" value={<span className="font-mono text-[0.8125rem]">{shown(result.resolved?.click_id)}</span>} />
              <Detail label="Publisher" value={<span className="font-mono text-[0.8125rem]">{shown(result.resolved?.publisher_id)}</span>} />
            </dl>
            {result.postback_url_template ? (
              <div className="rounded-2xl border border-dashed border-hairline bg-surface-2/35 p-3.5">
                <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-muted-foreground">Advertiser postback URL</p>
                <p className="mt-1.5 break-all font-mono text-[0.78rem] text-brand">{result.postback_url_template}</p>
              </div>
            ) : null}
          </div>
        )}
      </Panel>
    </div>
  );
}
