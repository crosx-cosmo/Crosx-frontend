type Cell = string | number | boolean | null | undefined;

/** RFC 4180 CSV with spreadsheet-formula neutralising. */
export function toCsv(rows: Record<string, Cell>[], columns?: string[]) {
  const keys = columns ?? [...new Set(rows.flatMap((row) => Object.keys(row)))];
  const escape = (value: Cell) => {
    let text = value === null || value === undefined ? "" : String(value);
    if (/^[=+\-@\t\r]/.test(text)) text = `'${text}`;
    return /[",\r\n]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
  };
  return [keys.map(escape).join(","), ...rows.map((row) => keys.map((key) => escape(row[key])).join(","))].join("\r\n");
}

/** Downloads loaded rows as CSV; returns false when nothing to export. */
export function downloadCsv(name: string, rows: object[]) {
  if (!rows.length) return false;
  const blob = new Blob([`\uFEFF${toCsv(rows as Record<string, Cell>[])}`], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${name}-${new Date().toISOString().slice(0, 10)}.csv`;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 0);
  return true;
}
