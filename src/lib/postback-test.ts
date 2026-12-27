/** Admin postback tests: request bodies, result types and this-session totals. Nothing here is persisted. */
export type TestCampaign = { id: string; offer_number: number | string | null; title: string };
export type DeliveryResult = {
  postback_id: string;
  name: string | null;
  scope: "global" | "campaign";
  is_active: boolean;
  method: string;
  request_url: string;
  status_code: number | null;
  ok: boolean;
  latency_ms: number | null;
  response_body: string | null;
  error: string | null;
};
export type PublisherTestResult = {
  test: true;
  saved: false;
  ok: boolean;
  message: string;
  campaign: TestCampaign;
  publisher: { id: string; publisher_number: number | string | null; full_name: string | null };
  sample: { click_id: string; event: string; payout: number | null };
  results: DeliveryResult[];
};
export type CheckStatus = "pass" | "fail" | "warn" | "skipped";
export type InboundCheck = { key: string; status: CheckStatus; message: string };
export type InboundTestResult = {
  dry_run: true;
  saved: false;
  ok: boolean;
  campaign: TestCampaign;
  checks: InboundCheck[];
  resolved: { event: string | null; status: string | null; payout: number | null; click_id: string | null; publisher_id: string | null; event_recognised: boolean | null };
  postback_url_template: string | null;
  secret_required: boolean;
};

type Fields = Record<string, string | undefined>;
const text = (value: string | undefined) => value?.trim() ?? "";

/** A blank amount is left out so the server applies its default; anything else must be a real number. */
function amount(value: string | undefined) {
  const raw = text(value);
  if (!raw) return undefined;
  const parsed = Number(raw);
  if (!Number.isFinite(parsed) || parsed < 0) throw new Error("Payout must be a number of zero or more.");
  return parsed;
}

function body(required: Record<string, string>, optional: Fields, payout: string | undefined) {
  const out: Record<string, string | number> = { ...required };
  for (const [key, value] of Object.entries(optional)) if (text(value)) out[key] = text(value);
  const parsed = amount(payout);
  if (parsed !== undefined) out["payout"] = parsed;
  return out;
}

export function publisherTestBody(input: { campaignId: string; publisherId: string; event?: string; payout?: string; clickId?: string; postbackId?: string }) {
  if (!text(input.campaignId)) throw new Error("Choose a campaign.");
  if (!text(input.publisherId)) throw new Error("Choose a publisher.");
  return body(
    { campaign_id: text(input.campaignId), publisher_id: text(input.publisherId) },
    { event: input.event, click_id: input.clickId, postback_id: input.postbackId },
    input.payout,
  );
}

/** The secret travels only inside this JSON body, never in an address. */
export function inboundTestBody(input: { campaignId: string; clickId?: string; event?: string; status?: string; payout?: string; secret?: string }) {
  if (!text(input.campaignId)) throw new Error("Choose a campaign.");
  const out = body({ campaign_id: text(input.campaignId) }, { click_id: input.clickId, event: input.event, status: input.status }, input.payout);
  if (input.secret) out["secret"] = input.secret;
  return out;
}

export type SessionRun = { ok: boolean; latencies: (number | null)[] };
/** Totals from the tests actually run on this visit; a latency the server did not measure is not counted as zero. */
export function sessionTotals(runs: SessionRun[]) {
  const measured = runs.flatMap((run) => run.latencies).filter((value): value is number => typeof value === "number" && Number.isFinite(value));
  const passed = runs.filter((run) => run.ok).length;
  return {
    total: runs.length,
    passed,
    failed: runs.length - passed,
    avgLatency: measured.length ? Math.round(measured.reduce((sum, value) => sum + value, 0) / measured.length) : null,
  };
}

export function testFailureMessage(status: number, message: string) {
  if (status === 429) return "Too many tests in a short time. Wait a few minutes and try again.";
  if (status === 404) return "That campaign or publisher could not be found.";
  if (status === 403) return "Only an admin account can run postback tests.";
  return message || "The test could not be run. Please try again.";
}
