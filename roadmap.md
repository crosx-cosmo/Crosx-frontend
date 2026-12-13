# Panel experience and frontend performance

- [x] Replace technical loading/setup messages throughout both panels with shared branded skeletons and plain-language failures, preserving intentional integration tools and real data.
- [x] Coalesce concurrent refreshes, preserve publisher screen state, index campaign/webhook logs in linear passes, defer admin table search and prevent superseded tracking links; backend and authentication contracts unchanged. Admin remounts retained for legacy hydrated-data views.
- [x] 62 regression tests and preview build pass; desktop/phone publisher loading, retry recovery, marketplace and tracking-link races verified with synthetic session/API fixtures; existing admin challenge rejection/retry browser checks pass. Real account performance/persistence remains unverified without valid credentials.

# Separate frontend data from backend

- [x] Confirm both admin secrets are saved in Lovable; prevent unfinished Turnstile submissions, consume submitted tokens, reset failed attempts, and verify allowlisted diagnostics with 56 regression tests and two real RPC rejection/retry checks.
- [ ] Confirm admin secrets on the live crosx.in Vercel deployment and complete a real administrator sign-in: Vercel settings/logs and valid admin credentials are not accessible here; Lovable's saved secrets do not prove Vercel configuration.
- [x] Make admin Turnstile fail closed and save its server secret through the secure form; browser rejects an invalid challenge without opening the console.
- [x] Replace standalone admin-password authorization with the existing Supabase X login token and backend-validated admin role; current bearer and challenge-cookie identity must match. Regression tests cover failure modes and token forwarding.
- [ ] Verify successful live admin sign-in and persisted admin actions: crosx-api.crosx.in health is 200 with db up, but this external Supabase project does not provide a sandbox sign-in session.

- [x] Remove sample campaign defaults and obsolete mock-loading hook; connect admin profile/settings to supported self-account routes without pretending they are network-wide policies.
- [x] Connect meeting CRUD and real availability to the existing Express routes, retain post-booking email delivery and remove fabricated panel metrics.
- [x] Document verified AWS EC2 deployment variables for crosx-api.crosx.in; 38 regression tests and phone/desktop connection-error checks pass, with no overflow or browser runtime errors.
- [x] Connect admin/publisher API keys, network payout policy, email templates/tests/logs, global and per-event webhook controls, delivery logs, and real meeting availability to the new Express routes; remove their disabled states and synthetic metrics.

- [x] Replace hardcoded publisher/admin records with real backend responses and honest loading, error and empty states.
- [x] Connect core dashboard reads and publisher/admin status actions to the separately deployed API using existing login tokens; no backend implementation added.
- [x] Read the existing Express backend in the CrosX Affiliate Network project (`/backend`, routes mounted under `/api/v1`) and map the frontend to its actual endpoints.
- [x] Exports download real loaded rows as CSV; campaign create, approval decisions and webhook endpoint creation call existing API routes; unsupported actions do not fake success. No frontend-generated meeting availability remains.
- [x] API-client, CSV and campaign-payload regression tests added; deployment guide in docs/DEPLOYMENT.md.
- [ ] Live persisted admin/publisher/meeting flows wait on valid accounts with backend profiles and a sandbox sign-in session; the API itself is reachable (crosx-api.crosx.in health 200, db up). Email delivery compatibility also remains unverified.

# SEO screenshot fixes

# Responsive sizing guidelines

- [x] Save the uploaded guidelines as a standing project rule.
- [x] Normalize shared public/auth/panel typography, radius offsets, document columns and textarea height using rem; retain precise borders, effects, pointer coordinates and existing dynamic viewport heights. Keep existing breakpoint typography rather than viewport-scaled fonts.
- [x] Verify five public pages at 375, 768, 1366 and 1920px, plus 125% root text on the payment policy; correct the clipped mobile header with an accessible compact proposal link and verify proposal/menu navigation. All 18 existing behavior tests pass and preview build is OK. Authenticated panel layouts were not visually exercised; this is a shared-layer update, not a bulk rewrite of every existing unit.

# Code cleanup, security, and SEO review

- [x] Remove project README files as requested.
- [x] Run basic database security checks and dependency scan.
- [x] Review completed deep scan: no findings reported; scanner marks results stale and connector scan remains incomplete, so no claim of full protection.
- [x] Implement approved cleanup: neutral formatting, shared public metadata and AI schema, extracted campaign preview, compacted repeated rule editors; 18 regression tests pass.
- [x] Implement confirmed SEO corrections: align eleven public pages, sitemap and robots with the verified www redirect; retain private noindex metadata, add organization identity/social references, remove mismatched homepage-only share image tags.
- [x] Apply compatible dependency fixes: production dependency scan reports no known vulnerabilities; AI validation boundaries tested after Zod upgrade.
- [x] Verify eleven server-rendered public pages and sitemap, desktop/mobile homepage, authenticated campaign edits across all four steps, AI configuration save and reload; no browser errors and preview build OK. Publisher signed-in screens and production changes after publishing were not exercised.

- [x] Shorten the homepage search and social description.
- [x] Align the homepage introduction with its main heading naturally.
- [x] Align homepage canonical and social URL with the live site's www redirect; response-time warning needs repeated production measurements, not a speculative code change.
- [x] Verify server-rendered metadata, a single canonical, visible introduction and error-free preview build.

# Admin Gemini connection

- [x] Securely link Gemini credentials and verify Argon is available.
- [x] Wire existing AI Configuration status, Argon model selection, encrypted session-scoped save and real model-access testing without exposing credentials.
- [x] Verify authenticated admin model-access test and settings readback after reload; preview build passes with no browser runtime errors.