import { describe, expect, test } from "bun:test";
import { inr, num } from "../src/lib/format";
import { EMPTY_DRAFT, newDraftEvent } from "../src/lib/admin-campaign-draft";
import { buildCalendarFile, formatTimeLabel } from "../src/lib/meeting-booking";
import { DEFAULT_AI_CONFIG } from "../src/lib/ai-config";
import { configSchema } from "../src/lib/ai-config-schema";
import { GLOBAL_POSTBACK_URL } from "../src/lib/admin-data";

describe("advertiser postback contract", () => {
  test("uses the real inbound endpoint with every required placeholder and no secret value", () => {
    expect(GLOBAL_POSTBACK_URL).toBe("https://crosx-api.crosx.in/api/v1/track/postback?c={c}&event={event}&secret={secret}");
    expect(GLOBAL_POSTBACK_URL.endsWith("secret={secret}")).toBe(true);
  });
});

describe("behavior-preserving cleanup", () => {
  test("Indian currency formatting retains grouping and rounding", () => {
    expect(inr(123456.7)).toBe("₹1,23,457");
    expect(inr(0)).toBe("₹0");
  });
  test("number formatting retains US grouping", () => {
    expect(num(1234567)).toBe("1,234,567");
  });
  test("new campaigns contain no sample advertiser, payouts or events", () => {
    expect(EMPTY_DRAFT.name).toBe("");
    expect(EMPTY_DRAFT.advertiser).toBe("");
    expect(EMPTY_DRAFT.payout).toBe("");
    expect(EMPTY_DRAFT.trackingUrl).toBe("");
    expect(EMPTY_DRAFT.events).toEqual([]);
  });
  test("new events have unique identifiers and preserve editable defaults", () => {
    const first = newDraftEvent();
    expect(newDraftEvent().id).not.toBe(first.id);
    expect(first).toMatchObject({ enabled: true, payable: true, alert: false, payout: "", cap: "" });
  });
  test("meeting time labels retain noon and midnight handling", () => {
    expect(formatTimeLabel("00:30")).toBe("12:30 AM");
    expect(formatTimeLabel("12:30")).toBe("12:30 PM");
  });
  test("calendar generation retains duration and ticket identity", () => {
    const calendar = buildCalendarFile({ ticketId: "CX-TEST", date: "2026-11-09", time: "23:45", duration: 30, meetingType: "strategy", purpose: "Growth\nreview" });
    expect(calendar).toContain("UID:CX-TEST@crosx.in\r\n");
    expect(calendar).toContain("DTEND:20261110T001500Z\r\n");
    expect(calendar).toContain("DESCRIPTION:Ticket CX-TEST. Growth review\r\n");
  });
});

describe("AI validation compatibility", () => {
  test("accepts existing defaults and strips unrecognized configuration", () => {
    const result = configSchema.parse({ ...DEFAULT_AI_CONFIG, unexpected: "discard" });
    expect(result.model).toBe(DEFAULT_AI_CONFIG.model);
    expect(result).not.toHaveProperty("unexpected");
  });
  for (const patch of [
    { provider: "other" }, { model: "unsupported" }, { baseUrl: "https://example.com" },
    { timeoutMs: 999 }, { timeoutMs: 600001 }, { timeoutMs: 1000.5 },
    { temperature: -0.1 }, { temperature: 2.1 }, { maxOutputTokens: 0 }, { maxOutputTokens: 65537 },
  ]) {
    test(`rejects invalid configuration ${JSON.stringify(patch)}`, () => {
      expect(configSchema.safeParse({ ...DEFAULT_AI_CONFIG, ...patch }).success).toBe(false);
    });
  }
  test("accepts existing upper and lower validation boundaries", () => {
    expect(configSchema.safeParse({ ...DEFAULT_AI_CONFIG, timeoutMs: 1000, temperature: 0, maxOutputTokens: 1 }).success).toBe(true);
    expect(configSchema.safeParse({ ...DEFAULT_AI_CONFIG, timeoutMs: 600000, temperature: 2, maxOutputTokens: 65536 }).success).toBe(true);
  });
});