import { describe, expect, test } from "bun:test";
import { publisherTrackingUrl } from "../src/lib/tracking-link";
import { publisherSubQuery } from "../src/lib/crosx-parameters";

describe("publisher tracking URL selection", () => {
  const tracking_url = "https://crosx-api.crosx.in/api/v1/track/click?offer_id=5&pub_id=2";
  test("prefers the returned short URL unchanged", () => {
    const short_tracking_url = "https://link.crosx.in/Bajaj_broking/5/2?x=upi%40bank&x1=ref123";
    expect(publisherTrackingUrl({ tracking_url, short_tracking_url })).toBe(short_tracking_url);
  });
  test("passes any publisher sub value unchanged without overriding CrosX c", () => {
    const values = { x: "upi@bank", x1: "ref123", c: "publisher-click", sub1: "obsolete", x11: "outside-contract" };
    for (let i = 2; i <= 10; i++) values[`x${i}`] = `custom-${i}`;
    const query = publisherSubQuery(values);
    expect(query).toEqual({ x: "upi@bank", x1: "ref123", ...Object.fromEntries(Array.from({ length: 9 }, (_, i) => [`x${i + 2}`, `custom-${i + 2}`])) });
    expect(publisherSubQuery({ x2: "upi@bank", x10: "ref123" })).toMatchObject({ x: "", x1: "", x2: "upi@bank", x10: "ref123" });
  });
  test("falls back when the backend cannot supply numeric identifiers", () => {
    expect(publisherTrackingUrl({ tracking_url, short_tracking_url: null })).toBe(tracking_url);
  });
  test("preserves compatibility when the short URL is omitted or empty", () => {
    expect(publisherTrackingUrl({ tracking_url })).toBe(tracking_url);
    expect(publisherTrackingUrl({ tracking_url, short_tracking_url: "" })).toBe(tracking_url);
  });
});