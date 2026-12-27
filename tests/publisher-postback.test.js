import { describe, expect, test } from "bun:test";
import { isValidPostbackUrl } from "../src/lib/publisher-postback";

describe("publisher postback URL validation", () => {
  test("accepts a tracker URL without any click-ID macro", () => {
    expect(isValidPostbackUrl("https://tracker.example/postback?event={event}")).toBe(true);
    expect(isValidPostbackUrl("https://tracker.example/postback")).toBe(true);
  });
  test("accepts publisher c and x macros", () => {
    expect(isValidPostbackUrl("https://tracker.example/postback?c={c}&x={x}")).toBe(true);
  });
  test("still rejects malformed URLs and non-HTTP schemes", () => {
    for (const url of ["", "not a URL", "https://", "javascript:alert(1)", "ftp://tracker.example/pb"]) {
      expect(isValidPostbackUrl(url)).toBe(false);
    }
  });
});