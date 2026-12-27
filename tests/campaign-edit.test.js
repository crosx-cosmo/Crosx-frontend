import { describe, expect, test } from "bun:test";
import { campaignEditPayload } from "../src/lib/campaign-edit";
const base = { title: "Travel campaign", description: "Details", category: "Travel", payout: "12.345", payoutType: "CPS", targetUrl: "https://advertiser.example/track?oid=1", countries: "in, ae, IN", dailyCap: "", deductionRatio: "", advertiserParams: [], crosxParams: [] };
describe("persisted campaign edits", () => {
  test("preserves manual category, exact tracking URL and supported model without replacing IDs", () => {
    expect(campaignEditPayload(base)).toEqual({ title: "Travel campaign", description: "Details", category: "Travel", payout: 12.35, payout_type: "CPS", target_url: "https://advertiser.example/track?oid=1", allowed_countries: ["IN", "AE"], daily_cap: null, expected_deduction_ratio: null, advertiser_parameters: [], crosx_parameters: [] });
  });
  test("blank cap clears it rather than silently preserving the previous value", () => {
    expect(campaignEditPayload(base).daily_cap).toBeNull();
    expect(campaignEditPayload({ ...base, dailyCap: "100" }).daily_cap).toBe(100);
  });
  test("rejects invalid cap instead of changing limits", () => {
    expect(() => campaignEditPayload({ ...base, dailyCap: "-2" })).toThrow();
    expect(() => campaignEditPayload({ ...base, dailyCap: "1.5" })).toThrow();
  });
  test("rejects invalid payout before issuing a write", () => {
    expect(() => campaignEditPayload({ ...base, payout: "" })).toThrow();
    expect(() => campaignEditPayload({ ...base, payout: "NaN" })).toThrow();
    expect(() => campaignEditPayload({ ...base, payout: "-1" })).toThrow();
  });
  test("rejects unsafe target URL and invalid country codes", () => {
    expect(() => campaignEditPayload({ ...base, targetUrl: "javascript:alert(1)" })).toThrow();
    expect(() => campaignEditPayload({ ...base, countries: "India" })).toThrow();
  });
});
