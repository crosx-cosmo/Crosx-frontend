/** The Express test response uses a numeric status and an explicit ok flag. */
export function postbackResult(result: { status?: unknown; ok?: boolean; response_status?: number | null; status_code?: number | null }) {
  const raw = typeof result.status === "number" ? result.status : result.response_status ?? result.status_code;
  const status = typeof raw === "number" && Number.isFinite(raw) ? raw : null;
  return { status, ok: result.ok !== false && status !== null && status >= 200 && status < 300 };
}
export function postbackStatus(status: number | null) { return status === null ? "No HTTP response" : `Tracker responded ${status}.`; }
