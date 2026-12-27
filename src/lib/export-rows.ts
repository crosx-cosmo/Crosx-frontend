import { toast } from "sonner";
import { downloadCsv } from "./csv-export";

/** Exports rows already loaded from the CrosX API and reports the outcome. */
export function exportRows(label: string, file: string, rows: object[]) {
  if (downloadCsv(file, rows)) toast.success(`${label} exported (${rows.length} rows)`);
  else toast.info(`No ${label.toLowerCase()} rows to export yet`);
}
