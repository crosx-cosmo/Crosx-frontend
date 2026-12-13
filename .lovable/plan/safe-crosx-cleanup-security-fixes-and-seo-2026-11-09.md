# Safe CrosX cleanup, security fixes, and SEO

## Already completed
- Removed both README files as requested.
- Basic database security checks reported no issues. The dependency scan reported high- and moderate-severity vulnerabilities; these are not yet fixed.
- Started the requested deep security scan. Its findings are pending and will need review when available.
- Homepage verification: HTTP 200, one main heading, one canonical link, no browser errors, and preview build OK.

## What the review confirmed
- Admin and Publisher data modules contain about 1,015 and 877 lines. Admin formatting helpers are imported from the entire Publisher data module, coupling the two areas unnecessarily.
- Campaign creation is about 694 lines, making changes harder to isolate and verify. No substantial safely removable module was confirmed; shrinking everything indiscriminately could break working functionality.
- There is no established automated behavior-test suite. The file named `admin.dashboard.postback.test.tsx` is an application page, not an automated test.
- Homepage metadata uses `www.crosx.in`, while other public canonicals, sitemap entries, and the robots sitemap directive use `crosx.in`. These inconsistent signals need alignment, not keyword stuffing.
- Dashboard pages already use a shared `noindex` metadata helper; preserve it rather than claiming private indexing is currently broken.

## Ordered implementation
1. **Protect existing behavior first.** Establish small regression checks for formatting, campaign configuration, and important pure validation helpers. Capture representative public, Admin, and Publisher screens before changes.
2. **Apply compatible dependency fixes.** Address the scanner's vulnerable dependency chains incrementally. Avoid an untested Zod major-version replacement or unrelated framework upgrade. Re-run the dependency scan and test affected validation and rendering after each group.
3. **Compact without redesign.** Move shared formatting into a neutral module while preserving existing exports. Extract cohesive campaign-form sections without changing state, fields, defaults, or interactions. Delete only code proven unused; do not remove needed UI-kit components or migrations just to reduce file count.
4. **Unify public SEO metadata.** Establish the correct production canonical origin before changing URLs; keep authentication redirect configuration separate. Use one browser-safe metadata helper for repeated public tags, preserve unique titles/descriptions, keep canonicals on leaf pages, and align sitemap and robots URLs. Verify all content-route metadata, including the homepage. Preserve existing dashboard indexing exclusions and working registration/login behavior.
5. **Address deep-scan findings once available.** Fix confirmed findings using the existing access-control architecture. Add focused regression checks for each changed permission or validation rule. Do not suppress unresolved findings or promise immunity from attackers.

## Verification after each step
- Preview build must remain clean; run focused tests for changed behavior.
- Check public pages on desktop and mobile, plus the affected signed-in Admin and Publisher flows where a usable session is available.
- Inspect server-rendered metadata: one title, description and canonical per indexable page; page-specific social tags; valid sitemap with reachable URLs.
- Re-run relevant security checks after fixes and report remaining findings accurately.

## Boundaries
- Keep the current design, data, routes, interfaces, authentication, and AI credential/session scope unchanged.
- Preserve the existing backend and image-storage rules; no duplicate systems or speculative migrations.
- Hosting already compresses HTTP responses. Do not add application-level gzip; improve source structure and shipped payloads instead.
- SEO changes reach the live website after publishing; rankings and complete hacker protection cannot be guaranteed.

## Technical approach
- Preserve existing module exports through re-exports when extracting helpers or sections.
- Use TanStack route `head()` and semantic design tokens, not a new framework or styling system.
- Measure actual reductions and verify behavior rather than making source code unreadably short.

Approval is required before applying the review's refactors, dependency updates, and SEO corrections. The deep scan is independently running; its completion is the remaining external dependency.