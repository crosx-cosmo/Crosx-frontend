# Panel loading experience

- [x] Shape-matched responsive skeletons replace the "Loading…" text and plain bars across admin and publisher panels.
- [x] Admin panel shows the menu, top bar and each dashboard block as soon as its own data arrives; a failed part shows a notice instead of a zero.
- [x] Checked at phone and desktop width against a stand-in server with deliberately slow and failing lists; 117 tests pass. Not checked against the live backend.
- [ ] Publisher panel still opens after its first six requests together (later groups already load per screen); splitting those needs the owner's go-ahead.

# Admin postback IP whitelist

- [x] Add the real admin-only IP whitelist screen under the Postback menu.
- [x] Verify add/label-update, confirmed IPv4/IPv6 removal, environment read-only entries, missing dates and failure states in desktop/mobile browser fixtures.
- [x] Production build and 115 regression tests pass; no backend files edited or ZIP created. The live route returns 401 without an admin token; authenticated live changes remain part of real-account verification.

# Final admin checks and deployment pass

- [x] AI Configuration tested in a browser against the real session code: saved preferences were lost on reload (cookie limited to /admin); fixed, save, reload and connection test verified.
- [x] Meeting rescheduling tested: empty slot refused, a taken slot keeps the dialog open with the reason, a free slot saves and the row updates.
- [x] Label re-run: paid-publisher count, "1 approval request waiting", two-factor "Status not available".
- [x] Final sweep of 29 admin and 17 publisher addresses with sample data: no errors, no leftover fake data; unknown addresses show the in-panel notice.
- [ ] Live verification still waits for a real administrator and publisher sign-in on the deployed site.

# Admin browser run

- [x] Test-browser run of all 29 admin pages with sample data: no errors, no missing pages.
- [x] Campaign create with logo upload, edit, logo replacement, pause, resume and confirmed delete verified; publisher suspend/view, approval decision, webhook endpoint and event switch, API key rotation, payout policy, settings, meeting completion, menu navigation and search verified. Admin Test Postback was later made real (see below).
- [x] Fixed: dashboard cards stuck at zero; blank profile details; empty Team and Recent Activity panels; made-up "Next Cycle" payout date; earnings list labelled by advertiser instead of campaign; save confirmations vanishing after a refresh; long campaign ID shown instead of the short Offer ID (admin list and publisher campaign page); wrong payment-method names; outdated "preview only" label; an unknown panel address now shows an in-panel notice instead of the full-site 404.
- [x] Stale publisher campaign link re-run in the browser: in-panel "Campaign not available" notice, menu stays usable.
- [x] 105 regression tests pass; build OK.
- [x] AI Configuration and meeting rescheduling exercised (see top section); the real sign-in remains part of live verification.
- [ ] Live verification waits for the backend on AWS and a valid account.

# Publisher first load and browser verification

- [x] Publisher first load cut from 16 requests to 6 (plus 2 after first paint for Recent Activity); each screen, the search box and the Today/Last month ranges load their own data on first use; duplicate profile and postback requests removed.
- [x] Test-browser run of all 15 publisher pages with sample data: no errors; dashboard totals, range switch, menu navigation, search, short tracking link and withdrawal submission verified.
- [x] A stale campaign link now shows an in-panel notice instead of the full-site 404 page (verified in the browser).
- [ ] Live verification waits for the backend on AWS and a valid account.

# Logo unblock and remaining corrections

- [x] Logo upload enabled in campaign create and edit; only Supabase X storage URLs are accepted, replacing a logo asks for confirmation.
- [x] Withdrawals grouped by calendar month; unmeasured counts/latencies show as unavailable; saved publisher preferences restored; all campaign pages loaded; postback logs attributed to their campaign; admin first load reduced from 21 to 12 requests with per-screen groups; Withdraw panel shares the account snapshot.
- [x] 97 regression tests pass.
- [ ] Live verification waits for backend 0728753 on AWS and a valid account.

# Ready campaign contract and panel audit

- [x] Connect numeric server tracking links, saved deduction ratio, paired advertiser/CrosX parameters, dedicated pause/resume and campaign updates.
- [x] Regression checks: 83 tests pass; latest preview build OK.
- [ ] Browser fixtures for cold direct visits, tracking races, report refreshes and postback failures: credits ran out before runtime verification.
- [x] Broad source audit completed; corrected false first-load campaign lookup, stale report/chart/search arrays, fabricated report trends, fake retry success, conversion financial displays, invented campaign terms, statement labels/downloads, stuck postback tests and unawaited event-postback deletion. Admin Test Postback remains untouched.
- [ ] Live persistence waits for deployment of backend ba688d7 on AWS and a valid account.

# Current frontend corrections

- [x] Update publisher role to Live, use dashboard-shaped publisher skeletons, remove fabricated sidebar badges and redundant header wallet fetches.
- [x] Revise campaign fields; prepare device logo selection and structured parameter drafts with explicit preview-only warnings.
- [x] Connect campaign detail editing, pause/activate and confirmed archive/delete to existing admin PATCH/DELETE routes.
- [x] Preview build OK; 71 regression tests pass; isolated browser fixtures verify publisher loading, category filtering, campaign controls/edit/pause/activate/delete, no runtime errors. Sidebar route audit found no missing targets. Live account persistence is not verified.
- [ ] Backend contracts pending: backend-assigned numeric tracking IDs/link response, authenticated logo upload to X and saved logo field, advertiser/CrosX redirect mappings, deduction ratio, advertiser name, tracking preference and extended campaign/event metadata. Device files are selected only, not uploaded. Existing backend accepts but ignores approval-rate estimate.
- [ ] Broad all-page performance/glitch and remaining mock audit unfinished: credits ran out; continue when credits are available.

# Remove remaining panel mock behavior

- [x] Replace admin Global Postback's placeholder endpoint, fabricated statistics and non-persisting Save with the real inbound postback URL and existing backend logs/statistics.
- [ ] Complete the publisher/admin mock audit: removed fake trends and replaced lead/payout/earning views with real aggregates, but remaining pages and postback actions still need review when credits are available.
- [x] TypeScript and 63 regression tests pass after the partial cleanup; targeted signed-in browser checks and the remaining page audit are still pending.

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
# Real Admin Test Postback
- [x] Test Postback page now runs the two real admin tests in separate tabs (publisher postback test, advertiser postback dry-run); simulated results removed; session cards count only real runs; browser-checked against a stand-in server. A run against the live backend is still unchecked.

# Publisher block-by-block loading
- [x] Publisher panel opens at once; each dashboard card, chart, list and the header balance fills when its own request lands, other screens wait only for the data they read; browser-checked on phone and desktop with stand-in slow and failing data. Real publisher login against the live backend is unchecked.

# Publisher postback macros
- [x] Allow valid postback URLs without a click-ID macro; update publisher macros and examples.
- [x] Verify backend-owned pretty/legacy tracking URLs and publisher forms on desktop/phone with isolated browser network fixtures; 123 tests pass. Live backend macro replacement remains unverified.

# Unified CrosX macro naming
- [x] Use c = CrosX Click ID, x = Sub ID and x1–x10 = Sub1–Sub10 in publisher/admin postbacks, campaign parameter options and publisher tracking inputs; preserve returned tracking URLs and legacy campaign names.
- [x] Verify campaign mapping and publisher sub-value forwarding with regression tests; real parameter editor and Macro Help checked at desktop/phone sizes without API fixtures.
- [ ] Live replacement and tracking persistence wait for the parallel backend update and a valid signed-in account.
