import { describe, expect, test } from "bun:test";
import { campaignMapping, deductionRatio, validateCampaignLogo } from "../src/lib/campaign-contract";
import { EMPTY_DRAFT, draftToCampaignPayload } from "../src/lib/admin-campaign-draft";
import { campaignEditPayload } from "../src/lib/campaign-edit";
const base = { ...EMPTY_DRAFT, name: "New campaign", payout: "10", trackingUrl: "https://advertiser.example/offer" };
describe("ready campaign contract", () => {
  test("preserves parameter order and normalizes allowed macros", () => {
    expect(campaignMapping(["cid", "affid", "source"], ["{click_id}", "publisher_number", "{sub1}"])).toEqual({ advertiser_parameters: ["cid", "affid", "source"], crosx_parameters: ["{click_id}", "{publisher_number}", "{sub1}"] });
  });
  test("short CrosX names are accepted and saved names keep working", () => {
    expect(campaignMapping(["aff_click", "s1", "uid"], ["{c}", "{x1}", "x2"]).crosx_parameters).toEqual(["{c}", "{x1}", "{x2}"]);
    expect(campaignMapping(["cid"], ["{click_id}"]).crosx_parameters).toEqual(["{click_id}"]);
  });
  test("all shared click and sub names save in the admin-selected order", () => {
    const macros = ["{c}", "{x}", ...Array.from({ length: 10 }, (_, i) => `{x${i + 1}}`)];
    expect(campaignMapping(macros.map((_, i) => `aff${i}`), macros).crosx_parameters).toEqual(macros);
    expect(campaignMapping(["click", "referral"], ["{c}", "{x1}"]).crosx_parameters).toEqual(["{c}", "{x1}"]);
  });
  test("empty mappings save empty arrays without appending anything to target URL", () => {
    expect(draftToCampaignPayload(base, "Active")).toMatchObject({ target_url: "https://advertiser.example/offer", advertiser_parameters: [], crosx_parameters: [], expected_deduction_ratio: null });
  });
  test("unequal arrays and invalid names or macros are rejected before saving", () => {
    expect(() => campaignMapping(["cid"], [])).toThrow();
    expect(() => campaignMapping(["cid=value"], ["{click_id}"])).toThrow();
    expect(() => campaignMapping(["cid"], ["{unknown}"])).toThrow();
    expect(() => campaignMapping(["cid"], ["{click_id"])).toThrow();
    expect(() => campaignMapping(Array(51).fill("cid"), Array(51).fill("{click_id}"))).toThrow();
  });
  test("deduction ratio is nullable, bounded and limited to two decimals", () => {
    for (const value of ["0", "12.25", "100"]) expect(deductionRatio(value)).toBe(Number(value));
    expect(deductionRatio(" ")).toBeNull();
    for (const value of ["-1", "100.01", "12.251", "NaN", "Infinity"]) expect(() => deductionRatio(value)).toThrow();
  });
  test("campaign update always sends both arrays including explicit clearing", () => {
    const edit = { title: "New campaign", description: "", category: "Manual", payout: "10", payoutType: "CPS", targetUrl: base.trackingUrl, countries: "", dailyCap: "", deductionRatio: "12.25", advertiserParams: ["cid"], crosxParams: ["{click_id}"] };
    expect(campaignEditPayload(edit)).toMatchObject({ expected_deduction_ratio: 12.25, advertiser_parameters: ["cid"], crosx_parameters: ["{click_id}"] });
    expect(campaignEditPayload({ ...edit, advertiserParams: [], crosxParams: [] })).toMatchObject({ advertiser_parameters: [], crosx_parameters: [] });
  });
  test("logo accepts only supported non-empty images up to 5 MB", () => {
    for (const type of ["image/png", "image/jpeg", "image/webp"]) expect(() => validateCampaignLogo({ type, size: 5 * 1024 * 1024 })).not.toThrow();
    for (const file of [{ type: "image/svg+xml", size: 100 }, { type: "image/png", size: 0 }, { type: "image/png", size: 5 * 1024 * 1024 + 1 }]) expect(() => validateCampaignLogo(file)).toThrow();
  });
});
