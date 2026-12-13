# CrosX AWS deployment — crosx-api.crosx.in

This guide matches the existing **CrosX Affiliate Network `/backend`** Express application, inspected on 3 December 2026. Deploy that folder, not this frontend repository, as the API. No second backend or demo database is required.

## What is connected

- Publisher/admin dashboard reads, campaigns, approvals, payouts and configured webhook endpoints use the existing Express routes.
- Admin name, phone and company save with `PATCH /api/v1/publishers/me`. That route explicitly permits admins.
- Admin console preferences save with `PUT /api/v1/publishers/me/settings`. They are **account preferences**, not network-wide payout rules.
- Booking, finding, cancelling, rescheduling and own-meeting lists use `/api/v1/meetings`. Date/time inputs are preferred times, not a claim of available calendar slots.
- Meeting confirmation email still uses the existing deployed email-delivery function after Express confirms the booking. Express itself has no email sender. Email delivery and compatibility with the API's returned meeting references still require live verification. It does not undo a successful booking if delivery fails.
- Sample campaign values and artificial loading have been removed. Unsupported statistics are not presented as measured results.

## 1. AWS services and access

Use **EC2, Ubuntu 24.04, an Elastic IP, Nginx, HTTPS and PM2**. One API process is the existing repository's deployment setup. Keep the frontend on its existing host.

1. Create an EC2 instance (at least 2 GB RAM is a practical starting point), attach an Elastic IP, and give it an IAM role with access only to its own deployment secrets.
2. Security group: allow TCP **80/443** for the public API; SSH **22** only from your own IP, or use AWS Systems Manager Session Manager. **Do not expose 4000 or 5432 publicly.**
3. Set an **A record** for `crosx-api.crosx.in` to the Elastic IP. If DNS already points to your instance, keep it. `api.crosx.in` belongs to a different project (CrosX RCA) and must not be used for this backend.
4. Use the existing accessible PostgreSQL database that contains the CrosX tables and profiles. Keep database access private/restricted and TLS enabled as required by the database provider. Do not create a fresh empty database and expect existing users to appear.

**Database credential limitation:** Lovable Cloud does not provide its database password or service-role key. If the Express backend does not already have an accessible PostgreSQL connection, `DATABASE_URL` is a deployment blocker. Do not invent credentials, substitute a public browser key, or silently move users to a different database.

## 2. Backend variables on AWS

Store confidential values in **AWS Secrets Manager or Systems Manager Parameter Store**; make them available only to the API service at runtime. The current backend loads environment variables with dotenv. If provisioning a local `.env` file, restrict it to the service user (`chmod 600`), keep it outside Git and do not print it or paste its contents into logs/chat.

### Non-secret production configuration

```dotenv
NODE_ENV=production
HOST=127.0.0.1
PORT=4000
TRUST_PROXY=1
CORS_ORIGINS=https://crosx.in,https://www.crosx.in,https://crosx-luxury-launch.lovable.app,https://id-preview--4d5a856b-102c-4142-a74b-33dde9d1a4e2.lovable.app
LOG_LEVEL=info
PG_POOL_MAX=20
ALLOW_DEV_TOKENS=false
TRACKING_BASE_URL=https://crosx-api.crosx.in
OUTBOUND_POSTBACK_TIMEOUT_MS=5000
RATE_LIMIT_WINDOW_MS=60000
RATE_LIMIT_MAX=300
TRACK_RATE_LIMIT_MAX=3000
UPLOAD_DIR=./uploads
MAX_UPLOAD_MB=10
MIN_WITHDRAWAL_AMOUNT=500
```

`HOST=127.0.0.1` and `TRUST_PROXY=1` assume **one local Nginx proxy**, not an ALB plus Nginx topology. For ECS/ALB, the bind address and proxy trust must be reviewed before using this configuration.

`CORS_ORIGINS` is a comma-separated list of exact origins, with no trailing paths and no wildcard. Remove preview origins once preview access is no longer needed.

### Required confidential/provider values

| Variable | What to supply |
| --- | --- |
| `DATABASE_URL` | The existing database's valid PostgreSQL connection string, with its TLS settings and schema configured for Prisma. Both Prisma and the native pg driver use this value. |
| `SUPABASE_URL` | The existing login provider's origin, matching the auth project already used by both publisher and admin logins. This is a provider configuration value, not a service-role key. |
| `POSTBACK_SECRET` | A shared advertiser postback secret of at least **32 characters**, securely provisioned to AWS and the advertiser. Do not use the example `change_me` or a browser token. Alternatively configure a validated `POSTBACK_IP_WHITELIST`. |

The variable name `SUPABASE_URL` is retained because that is what the existing Express backend expects. Do not change the frontend's login provider or create new accounts as part of deployment.

### Optional variables — only when actually needed

| Variable | When to set it |
| --- | --- |
| `SUPABASE_JWT_SECRET` | Only for legacy HS256 tokens from the existing auth provider, if that credential is already available to you. `SUPABASE_URL` is also required for issuer validation. Modern ES256/RS256 tokens use the provider's public signing keys instead. Never use the publishable key here. |
| `JWT_SECRET` | Only if you already use independently issued CrosX service tokens; at least 32 characters in production. Not needed for the normal provider-token flow. |
| `JWT_ISSUER`, `JWT_AUDIENCE`, `JWT_EXPIRES_IN` | Only for independently issued service tokens; defaults are `crosx-api`, `crosx-api`, `1h`. These do not change the login provider's tokens. |
| `POSTBACK_IP_WHITELIST` | Comma-separated validated advertiser IP addresses. The current backend allows listed IPs as an alternative to a matching secret; configure with care. |

**Do not add:** `VITE_`-prefixed private keys, an invented admin password/JWT key, or a service-role key for ordinary API requests. **Never enable `ALLOW_DEV_TOKENS` in production.**

If your current auth tokens are legacy HS256 and no signing secret is available, the public-signing-key option will not verify those tokens; provider signing configuration is an additional blocker, not something to bypass.

## 3. Install and start the existing backend

On the EC2 instance, install Node.js **24 LTS** (Node 20+ is the repository minimum), Bun, PM2, Nginx, `psql`, Certbot and the Nginx Certbot plugin. Use the official Node/Bun installation instructions and a dedicated unprivileged service user for the API.

Upload/check out the **existing backend source** to `/srv/crosx/backend`, including `package.json`, `bun.lock`, `src/`, `prisma/`, `sql/`, `scripts/`, `deploy/` and `ecosystem.config.js`. Do not upload `.git` metadata, dependencies, old builds, secrets or demo seed data as production configuration.

From `/srv/crosx/backend`:

```bash
bun install --frozen-lockfile
bun run build
mkdir -p logs uploads
```

Provide the environment from step 2 to the service. Back up the existing database and review the numbered SQL migrations before running:

```bash
bun run db:migrate
```

The migration runner requires `psql` and stops on SQL failures. **Do not run `db:seed` in production**: it inserts sample data. Never use Prisma reset or drop an existing database to fix a deployment error.

Start under PM2 as the service user:

```bash
pm2 start ecosystem.config.js
pm2 save
pm2 startup
```

Follow the system command PM2 prints to enable reboot startup; do not run the application itself as root. If PM2 is not installed, install its CLI before these commands.

Local health check:

```bash
curl --fail --max-time 10 http://127.0.0.1:4000/api/v1/health
```

Expected: HTTP 200, `status: "ok"` and `db: "up"`. A 503 with `db: "down"` means the API runs but its database connection fails.

## 4. HTTPS and Nginx

The repository already contains `deploy/nginx-crosx.conf`. Its `server_name` was written for the old hostname and must be set to **crosx-api.crosx.in** before it is installed. Its final HTTPS configuration references certificates that must exist first.

1. Create a temporary HTTP-only Nginx server for `crosx-api.crosx.in`, pointing to `http://127.0.0.1:4000` and passing the standard Host and forwarding headers.
2. Enable it and check `sudo nginx -t`, then reload Nginx.
3. Once DNS resolves to the instance and port 80 is reachable, issue the certificate:

```bash
sudo certbot --nginx -d crosx-api.crosx.in
```

4. Now install the repository's final `deploy/nginx-crosx.conf` as the active site, replacing—not duplicating—the temporary site. It includes tracking proxy settings and the correct certificate paths.
5. Run `sudo nginx -t` and reload Nginx. Check certificate renewal with `sudo certbot renew --dry-run`.

Public check:

```bash
curl --fail --max-time 10 https://crosx-api.crosx.in/api/v1/health
```

**Verified on 8 December 2026:** `https://crosx-api.crosx.in/api/v1/health` returns HTTP 200 with `status: "ok"` and `db: "up"`. The old `api.crosx.in` hostname is unreachable from this workspace and belongs to a different project.

## 5. Frontend variables — NOT backend secrets

On the existing frontend host, set the build-time value and redeploy/publish:

```dotenv
VITE_CROSX_API_URL=https://crosx-api.crosx.in/api/v1
```

The default is already this address. Meeting server functions use the same build value; if setting a server-runtime override, use:

```dotenv
CROSX_API_URL=https://crosx-api.crosx.in/api/v1
```

Keep both addresses aligned. Backend AWS credentials and `DATABASE_URL` do not belong in the frontend. Keep the existing frontend auth, admin-session and Gemini-connector settings unchanged.

### Administrator login security

Set `TURNSTILE_SECRET_KEY` securely on the **frontend server host**, using the secret for the existing CrosX Cloudflare Turnstile widget. It is not a browser variable. Missing configuration, failed verification, and provider errors block admin login. Keep `ADMIN_SESSION_SECRET` for encrypted challenge/session and AI-preference cookies. `ADMIN_EMAIL` and `ADMIN_PASSWORD` are no longer used for authentication and can be removed from the host's secrets.

The public Turnstile site key is `0x4AAAAAAD-t1YVyLPsyslw2`; use its matching secret from Cloudflare Dashboard → Turnstile and allow the actual live website hostname there. After changing server secrets in Lovable, publish the app to deploy them; a saved secret alone does not confirm the published app has it. On a separately hosted frontend, configure those secrets on that host and redeploy instead.

Admin Sign In remains disabled until the widget returns a token. Each submitted token is single-use; a failed request remounts the widget for a fresh challenge. Server logs prefixed `[Admin Turnstile]` distinguish missing configuration, unfinished challenges, provider failures, and allowlisted siteverify `errorCodes` (for example `invalid-input-secret` or `timeout-or-duplicate`). No tokens, secrets, full provider payloads, or thrown provider errors are logged.

Sign in with an existing **Supabase X (`xtprixndtsnctglngxwl`)** account. The backend must use that same project's issuer and existing database, with the account's profile and an admin row in `crosx_user_roles`. No frontend cookie or hardcoded password grants an admin role. The frontend forwards the same Supabase access token to the API and rechecks `/api/v1/auth/verify` for its protected server functions; an unreachable backend blocks admin access rather than bypassing the check. Existing cookie-only admins must sign in again. Publisher storage and login are unchanged.

## 6. Verify real sessions and persistence

After health is reachable:

1. Sign in with an existing publisher and an existing admin. The API verifies the same provider token and reads the role from `crosx_user_roles`, joined to the existing profile. A frontend admin cookie alone cannot grant API admin access.
2. Confirm both dashboards load real records. Do not add demo fallbacks for an empty database or failed API request.
3. Save the admin name/phone/company, reload and confirm the values return from the API.
4. Save console preferences and verify after a fresh session. They must not be presented as network-wide enforcement.
5. Create a campaign from the empty form, reload it and confirm the backend row exists; approve an existing request and read its saved status back.
6. Make a booking with your own real email and a slot returned by `/meetings/availability`; confirm the returned backend meeting ID can be looked up with that email, rescheduled and cancelled. Verify confirmation email separately.
7. Generate, copy, rotate and revoke publisher and admin API keys. Confirm revoked credentials no longer authenticate.
8. Save the network payout policy, then verify the publisher withdrawal form reads the same limits, methods, invoice rule and withdrawal switch.
9. Edit an email template, send a test to your own address and verify the real email log. Configure `SMTP_HOST` and `SMTP_FROM` on AWS first.
10. Create a webhook endpoint, change the global and per-event switches, then inspect actual delivery attempts. Saving configuration alone does not prove event delivery.
11. Export a visible report and check the CSV matches the loaded rows.

Frontend tests: `bun test tests/`. Tests use controlled responses for contract verification and are **not a substitute** for this production checklist.

## 7. Panel feature deployment requirements

The frontend now consumes the panel routes added to the existing CrosX Affiliate Network backend. Deploy that backend revision (or a newer compatible one) and apply its reviewed `backend/sql/004_panel_features.sql` schema changes through the existing database migration process before using these controls.

- API keys: `/admin/api-keys` and `/publishers/me/api-key`, including rotation and revocation.
- Payout policy: `/admin/payout-policy` and `/publishers/me/payout-policy`.
- Email: `/admin/email/templates`, `/admin/email/test` and `/admin/email/logs`; real test delivery requires `SMTP_HOST` and `SMTP_FROM` on AWS.
- Webhooks: `/admin/webhooks/settings`, `/admin/webhooks/events` and `/admin/webhooks/deliveries`.
- Meetings: `/meetings/availability`; booking and rescheduling retain transactional collision checks.

Do not substitute frontend-generated credentials, availability or delivery metrics when these routes fail. Surface the connection error and fix the deployed API or its schema instead.

## Updates and troubleshooting

After deploying reviewed code changes: install using the lockfile, build, apply reviewed migrations when needed, and run `pm2 reload ecosystem.config.js --update-env`. Recheck health and authenticated flows.

- **Timeout:** check EC2 status, Elastic IP/DNS, ports 80/443, Nginx and whether the service is listening on 127.0.0.1:4000.
- **502:** check PM2 and the local health endpoint before changing frontend code.
- **CORS failure:** add the exact frontend origin, then restart/reload the API with the updated environment.
- **401:** check login provider, token issuer/signing configuration and that the corresponding profile exists.
- **403:** check the protected database role and account status; never fix this by disabling authorization.
- **503 / database down:** check the real connection string, network access and database health. Do not expose database ports publicly.
