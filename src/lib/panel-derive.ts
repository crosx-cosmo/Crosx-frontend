/** Browser-safe derivations shared by both panels: paging, month buckets, measurements and saved toggles. */
export const PAGE_SIZE = 200;
const MAX_PAGES = 25;

/** Loads every page of a `{ items, total }` list; later pages run together and duplicates are dropped. */
export async function loadAllPages<T>(fetchPage: (page: number) => Promise<{ items: T[]; total: number }>, keyOf: (row: T) => string, pageSize = PAGE_SIZE) {
  const first = await fetchPage(1);
  const pages = Math.min(MAX_PAGES, Math.ceil((Number(first.total) || 0) / pageSize));
  const rest = pages > 1 ? await Promise.all(Array.from({ length: pages - 1 }, (_, index) => fetchPage(index + 2))) : [];
  const seen = new Set<string>();
  const items: T[] = [];
  for (const row of [first, ...rest].flatMap((page) => page.items)) {
    const key = keyOf(row);
    if (seen.has(key)) continue;
    seen.add(key);
    items.push(row);
  }
  return { items, total: Math.max(Number(first.total) || 0, items.length) };
}

/** Loads a plain-array list page by page until a short page shows the end. */
export async function loadAllRows<T>(fetchPage: (page: number) => Promise<T[]>, pageSize = PAGE_SIZE) {
  const rows: T[] = [];
  for (let page = 1; page <= MAX_PAGES; page += 1) {
    const batch = await fetchPage(page);
    rows.push(...batch);
    if (batch.length < pageSize) break;
  }
  return rows;
}

/** Calendar month as YYYY-MM. Bare day keys keep their written month; timestamps use the viewer's local month. */
export function monthKey(value: unknown): string | null {
  if (value === null || value === undefined || value === "") return null;
  const text = String(value);
  const day = /^(\d{4})-(\d{2})-\d{2}$/.exec(text);
  if (day) return `${day[1]}-${day[2]}`;
  const date = new Date(text);
  if (!Number.isFinite(date.getTime())) return null;
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
}

export function monthLabel(key: string) {
  const [year, month] = key.split("-").map(Number);
  if (!year || !month) return key;
  return new Date(year, month - 1, 1).toLocaleDateString("en-IN", { month: "short", year: "numeric" });
}

/** Sums amounts into calendar months; rows without a usable date are left out rather than guessed. */
export function sumByMonth<T>(rows: readonly T[], dateOf: (row: T) => unknown, amountOf: (row: T) => number) {
  const totals = new Map<string, number>();
  for (const row of rows) {
    const key = monthKey(dateOf(row));
    if (!key) continue;
    totals.set(key, (totals.get(key) ?? 0) + (Number(amountOf(row)) || 0));
  }
  return totals;
}

/** A measurement the API actually returned; a missing value stays missing instead of becoming zero. */
export function measured(value: unknown): number | null {
  if (value === null || value === undefined || value === "") return null;
  const number = Number(value);
  return Number.isFinite(number) && number >= 0 ? number : null;
}

export function averageMeasured(values: readonly (number | null)[]): number | null {
  const known = values.filter((value): value is number => value !== null);
  return known.length ? Math.round(known.reduce((sum, value) => sum + value, 0) / known.length) : null;
}

export const unavailable = (value: number | null, format: (value: number) => string = String) => (value === null ? "Not available" : format(value));

/** Restores saved on/off choices for known keys only; anything else keeps its default. */
export function restoreToggles<K extends string>(defaults: Record<K, boolean>, saved: unknown): Record<K, boolean> {
  const next = { ...defaults };
  if (!saved || typeof saved !== "object") return next;
  for (const key of Object.keys(defaults) as K[]) {
    const value = (saved as Record<string, unknown>)[key];
    if (typeof value === "boolean") next[key] = value;
  }
  return next;
}

export function restoreChoice<T extends string>(allowed: readonly T[], saved: unknown, fallback: T): T {
  return allowed.includes(saved as T) ? (saved as T) : fallback;
}
