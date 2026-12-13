import { describe, expect, test } from "bun:test";
import { groupRows, singleFlight } from "../src/lib/panel-performance";

describe("panel refresh performance", () => {
  test("concurrent refreshes share one load and a later refresh loads new data", async () => {
    let calls = 0;
    const load = singleFlight(async () => ++calls);
    const first = load();
    expect(load()).toBe(first);
    expect(await first).toBe(1);
    expect(await load()).toBe(2);
    expect(calls).toBe(2);
  });
  test("failed refreshes are not cached and can be retried", async () => {
    let calls = 0;
    const load = singleFlight(async () => {
      if (++calls === 1) throw new Error("offline");
      return "fresh";
    });
    await expect(load()).rejects.toThrow("offline");
    expect(await load()).toBe("fresh");
  });
  test("refreshes for separate accounts never share work", async () => {
    const publisher = singleFlight(async () => "publisher");
    const admin = singleFlight(async () => "admin");
    expect(await Promise.all([publisher(), admin()])).toEqual(["publisher", "admin"]);
  });
});

describe("indexed tracking records", () => {
  test("indexes each row exactly once and preserves grouping and order", () => {
    const rows = Array.from({ length: 1000 }, (_, id) => ({ id, parent: String(id % 10) }));
    let visits = 0;
    const groups = groupRows(rows, (row) => { visits++; return row.parent; });
    expect(visits).toBe(1000);
    expect(groups.size).toBe(10);
    expect(groups.get("3")).toEqual(rows.filter((row) => row.parent === "3"));
    expect(groups.get("missing")).toBeUndefined();
  });
});