# Separate CrosX frontend data from the backend

## What changes

- Add one authenticated API connection for a separately deployed backend. Configure its public base URL with `VITE_CROSX_API_URL`; no backend implementation or database schema is added.
- Replace the hardcoded publisher and admin datasets with backend responses. Dashboards will show real loading, connection-error and empty states instead of invented records.
- Connect publisher/admin actions to REST endpoints and refresh returned data after successful changes. Remove simulated success messages, demo profiles, generated reports and local-only postback behavior.
- Preserve the current design, public website, sign-in flows, meeting booking integration and Gemini configuration.

## Backend contract

- Initial data: `GET /v1/publisher/bootstrap` and `GET /v1/admin/bootstrap`.
- Actions use resource routes under `/v1/publisher/*` and `/v1/admin/*`.
- Publisher requests reuse the current login bearer token; admin requests reuse the existing admin session. No API-key authentication system or browser-stored secret is introduced.
- The exact deployed URL remains pending; until configured, dashboards will honestly report that the backend is not connected rather than showing demo data.

## Verification

- Add focused tests for URL validation, allowed API paths, authentication boundaries and empty-data behavior.
- Run existing regression tests, type checking and production build checks.
- Exercise configured and unconfigured states in the browser. Live data verification requires the separate backend URL and credential.
