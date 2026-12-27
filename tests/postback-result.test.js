import { describe, expect, test } from "bun:test";
import { postbackResult } from "../src/lib/postback-result";
describe("real postback test responses", () => {
  test("preserves numeric HTTP 204 rather than fabricating HTTP 200 or failure", () => { expect(postbackResult({ status: 204, ok: true })).toEqual({ status: 204, ok: true }); });
  test("a missing HTTP response remains unavailable rather than becoming 500", () => { expect(postbackResult({ status: null, ok: false })).toEqual({ status: null, ok: false }); });
  test("non-2xx or explicitly failed responses cannot become successful tests", () => { expect(postbackResult({ status: 503, ok: false })).toEqual({ status: 503, ok: false }); expect(postbackResult({ status: 200, ok: false }).ok).toBe(false); });
});
