<!-- LOVABLE:BEGIN -->

> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

<!-- LOVABLE:END -->

- Publisher and admin dashboard data uses the existing standalone Express API through `VITE_CROSX_API_URL` and existing login tokens; do not restore mock-data fallbacks or duplicate the backend in this project.
- Admin AI X uses the workspace Gemini connector through admin-guarded server functions; keep credentials out of forms and browser storage to prevent exposure.
- Admin login verifies Turnstile once (missing secret fails closed), exchanges existing Supabase X credentials once, and revalidates the current admin bearer through Express `/auth/verify`; the encrypted cookie binds the challenge to a user, never grants a role. Admin-only function middleware must override the publisher bearer without changing publisher storage.
- Admin sign-in stays disabled until a challenge token arrives, consumes it on submit, and remounts the widget after failure; server diagnostics allowlist siteverify codes without logging payloads or credentials, so retries and production diagnosis remain safe.
- AI X non-secret preferences are encrypted admin-session settings, not shared organization settings; preserve that scope unless durable shared persistence is explicitly requested.
- Shared number formatting lives in a neutral module with legacy data-module re-exports, so neither dashboard loads the other's datasets for formatting.
- Public leaf metadata uses the shared SEO helper and origin, separate from auth redirects, to keep canonical, social, and sitemap URLs consistent.
- Campaign preview rendering is separate from the form's state ownership; preserve all fields and interactions when extracting sections.
- AI input validation lives in a browser-safe schema module with regression tests; dependency fixes must preserve its existing accepted values and boundaries.
- Dashboard actions without an Express route must show an honest "not available" notice, never a fake success toast; exports serialize already-loaded API rows client-side (`src/lib/csv-export.ts`).
- Admin account edits use the existing self-profile/settings API routes with admin tokens; these preferences never imply enforcement of network-wide payout or security policies.
- Meeting server functions call the standalone Express meeting routes through a server-only helper and a browser-safe mapping contract; forward the existing bearer token for creation/own-meeting lists and retain confirmation email delivery only after a successful booking.
- Panel API keys, payout policy, email management and webhook controls use the existing Express `/api/v1` panel routes with current login tokens; meeting pickers consume `/meetings/availability`, and booking/rescheduling still relies on backend collision checks. Never generate slots, metrics or credentials in the frontend.
- Use shared panel loading/retry states and instance-scoped concurrent refresh coalescing; never retain settled responses or tokens, so retries stay fresh and account scopes stay isolated.
- Publisher context refreshes preserve mounted screens; admin revision remounts remain required while legacy admin views read hydrated module exports, so refreshed data cannot silently stay stale.
- Index parent-child tracking records in one pass and ignore superseded tracking-link responses; this reduces repeated scans and prevents copying an outdated link.
