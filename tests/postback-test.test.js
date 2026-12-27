import { describe, expect, test } from "bun:test";
import { inboundTestBody, publisherTestBody, sessionTotals, testFailureMessage } from "../src/lib/postback-test";
describe("admin postback tests", () => {
  test("publisher test sends only the campaign and publisher when the rest is blank", () => {
    expect(publisherTestBody({ campaignId: "3", publisherId: "7", event: " ", payout: "", clickId: "" })).toEqual({ campaign_id: "3", publisher_id: "7" });
  });
  test("publisher test sends the entered event, payout, click ID and postback", () => {
    expect(publisherTestBody({ campaignId: "3", publisherId: "7", event: "conversion", payout: "150", clickId: "cxsample123", postbackId: "abc" }))
      .toEqual({ campaign_id: "3", publisher_id: "7", event: "conversion", click_id: "cxsample123", postback_id: "abc", payout: 150 });
  });
  test("a campaign and a publisher are required, and payout must be a number", () => {
    expect(() => publisherTestBody({ campaignId: "", publisherId: "7" })).toThrow("Choose a campaign.");
    expect(() => publisherTestBody({ campaignId: "3", publisherId: "" })).toThrow("Choose a publisher.");
    expect(() => publisherTestBody({ campaignId: "3", publisherId: "7", payout: "abc" })).toThrow("Payout");
  });
  test("inbound dry-run needs only the campaign and keeps the secret in the body", () => {
    expect(inboundTestBody({ campaignId: "3" })).toEqual({ campaign_id: "3" });
    expect(inboundTestBody({ campaignId: "3", event: "registration", status: "approved", payout: "50", secret: "s3" }))
      .toEqual({ campaign_id: "3", event: "registration", status: "approved", payout: 50, secret: "s3" });
  });
  test("session totals count only real runs and ignore unmeasured latency", () => {
    expect(sessionTotals([])).toEqual({ total: 0, passed: 0, failed: 0, avgLatency: null });
    expect(sessionTotals([{ ok: true, latencies: [100, null] }, { ok: false, latencies: [300] }, { ok: false, latencies: [] }]))
      .toEqual({ total: 3, passed: 1, failed: 2, avgLatency: 200 });
  });
  test("rate limit and missing records get plain messages", () => {
    expect(testFailureMessage(429, "x")).toContain("Too many tests");
    expect(testFailureMessage(404, "x")).toContain("could not be found");
    expect(testFailureMessage(400, "campaign_id is invalid")).toBe("campaign_id is invalid");
  });
});
