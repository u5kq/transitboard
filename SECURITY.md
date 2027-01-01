# TransitBoard Security Policy

## Security-first release rule

TransitBoard is not considered production-ready merely because the interface loads or the API process returns HTTP 200. A release that exposes live transport information must pass the checks below. No absolute security guarantee is possible; the goal is to reduce risk, verify controls, and respond safely when dependencies or providers fail.

## Protected assets

- ODPT and other provider credentials.
- Provider datasets and their license/attribution requirements.
- API availability and integrity.
- User preferences and any future saved locations or favorites.
- The accuracy and freshness of displayed transport information.

## Mandatory controls

### Secrets
- Store provider keys only in the backend host's secret manager or an ignored local environment file.
- Never place credentials in HTML, browser JavaScript, source maps, public build artifacts, logs, screenshots, issue reports, or Git history.
- If a credential is exposed, revoke/rotate it immediately and review access logs.

### Network and API
- HTTPS is mandatory for public deployment.
- Configure exact CORS origins; wildcard CORS is prohibited.
- Keep provider requests server-side and restrict upstream resources to a fixed allowlist.
- Validate query parameters and impose length limits.
- Apply request timeouts, bounded caches, rate limits, and safe generic error responses.
- Do not trust forwarded client-IP headers unless a specific trusted reverse proxy is configured.
- Do not expose stack traces, credentials, or upstream response bodies to clients.

### Data integrity
- Keep static schedules separate from real-time status.
- Display source and retrieval/update timestamps.
- Treat missing, stale, malformed, or conflicting data as unknown/unavailable, never as normal.
- Do not invent departures, platforms, delays, cancellations, or route availability.
- Verify each operator dataset's license, coverage, attribution, update cadence, and redistribution/display terms before enabling it.

### Privacy
- Do not collect precise location or personal identifiers unless a documented feature requires them and the user explicitly opts in.
- Do not log search keywords or location history by default.
- Define retention and deletion behavior before adding accounts, cloud favorites, or analytics.
- Keep browser storage limited to non-sensitive preferences.

### Browser security
- Render provider strings as text, not executable HTML.
- Avoid unsafe HTML insertion and dynamic code execution.
- Add a restrictive Content Security Policy and other appropriate security headers at the production hosting layer.
- Keep dependencies minimal, pinned, and regularly audited.

## Release gates

A public live-data release is blocked until all applicable checks are complete:

1. Automated unit and integration tests pass on the supported Node.js version.
2. CORS, rate limiting, malformed input, upstream timeout, invalid JSON, and provider outage cases are tested.
3. A dependency and secret scan is clean; repository history is reviewed for accidentally committed credentials.
4. The selected provider dataset's terms and attribution are documented.
5. HTTPS, security headers, secrets management, logging, backups, and monitoring are configured on the chosen host.
6. The public frontend is tested against the deployed API, including mobile and large-board views.
7. A rollback and credential-rotation procedure is documented.

## Current known limitations

- The ODPT adapter is a foundation only. No key or operator feed is configured.
- The backend has not been deployed to a public HTTPS host.
- The test suite has been expanded but has not yet been executed in a verified environment.
- CORS is intentionally closed to browser origins unless explicitly configured.
- The in-memory rate limiter is suitable only as a basic single-process guard; production multi-instance deployment needs a shared limiter and trusted proxy configuration.
- A production Content Security Policy and hosting-layer security headers remain to be configured.
- No security review can certify the application as invulnerable.

## Reporting a vulnerability

Do not publish credentials, personal information, or exploit details in a public issue. Ask the repository maintainer for a private reporting channel and share only the minimum information needed to reproduce the issue safely.
