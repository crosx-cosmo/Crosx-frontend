/** Publisher tracker URLs do not require any particular macro. */
export function isValidPostbackUrl(url: string) {
  const value = url.trim();
  if (!/^https?:\/\//i.test(value)) return false;
  try { new URL(value); return true; } catch { return false; }
}