# TransitBoard Backend API

Status: STEP 12 — server-side ODPT railway adapter foundation added; no ODPT credentials or operator feeds are configured, so no live railway data is currently available.

## Runtime

- Node.js 24.18 LTS or a later supported LTS release.
- Native `node:http` server; no third-party runtime dependencies.
- GitHub Pages remains the static frontend host. This API must run on a separate Node-capable host when deployed.

## Local setup

From the repository root:

```sh
cd server
cp .env.example .env
# Add ODPT_CONSUMER_KEY to .env only after authorized developer registration.
npm test
npm start
```

The local server listens on `http://127.0.0.1:8787` by default.

## Endpoints

### GET /health

Returns service health and provider connection state. HTTP 200 means the API process is responding; it does not mean transport feeds are available.

### GET /api/v1/search

Query parameters:

- `q`: optional keyword, up to 100 characters.
- `network`: optional `all`, `train`, `bus`, `shinkansen`, `flight`, or `marine`.

Until a provider is registered, the endpoint returns `status: "disconnected"` with an empty `data` array. This is intentional and prevents invented schedules or operational states.

## Response conventions

- Successful health check: HTTP 200.
- Search with no connected provider: HTTP 200 with `status: "disconnected"`.
- Invalid query: HTTP 400.
- Disallowed browser origin: HTTP 403.
- Unknown route: HTTP 404.
- Unsupported method: HTTP 405.
- Rate limit exceeded: HTTP 429.

## Security baseline

- No API keys or credentials belong in this repository or browser code.
- CORS is disabled for browser origins unless exact origins are configured in `CORS_ORIGINS`.
- Wildcard CORS is rejected.
- Basic in-memory per-IP rate limiting is enabled. A production multi-instance deployment will need a shared limiter and trusted-proxy configuration.
- Request and header timeouts are configured.
- This initial service accepts GET and OPTIONS only; no write endpoints exist.

## Deployment boundary

Do not point the public GitHub Pages frontend at localhost. A deployed frontend needs a separately deployed HTTPS API URL and an exact CORS origin entry. Hosting provider selection and deployment are intentionally deferred until the API is reviewed and tested.


## Railway endpoints (STEP 12)

All endpoints below use the server-side ODPT adapter. They return an explicit `disconnected` state while `ODPT_CONSUMER_KEY` is unset.

- `GET /api/v1/train/stations?q=` — station master data, optionally filtered by keyword and `operator`.
- `GET /api/v1/train/railways?q=` — railway master data, optionally filtered by keyword and `operator`.
- `GET /api/v1/train/timetable?station=<ODPT station id>` — station timetable; station identifier is required. Optional filters: `railway`, `operator`, `calendar`.
- `GET /api/v1/train/trains?railway=<ODPT railway id>` — train-position dataset where published by the selected operator.
- `GET /api/v1/train/status?operator=<ODPT operator id>` — train information/status dataset where published by the selected operator.

The adapter uses a fixed upstream resource allowlist. It does not provide a general-purpose proxy. Search keyword filtering is applied server-side to the returned provider dataset. Returned provider records are preserved alongside a small normalized envelope so source-specific fields are not silently discarded.

Cache policy:
- Station and railway masters: 6 hours.
- Station timetables: 1 hour.
- Train positions: 30 seconds.
- Train information: 60 seconds.

These are application cache windows, not guarantees about the upstream source's own update frequency. The API reports fetch time separately from timestamps contained in provider records. Data coverage and usage rights must be verified for each operator/dataset.

### Credential handling

Set `ODPT_CONSUMER_KEY` only in the private environment of the backend host or a local ignored `.env` file. Never put it in `assets/`, frontend JavaScript, HTML, GitHub Pages configuration, screenshots, or committed files. Do not share the key in chat. The example file intentionally leaves it blank.

### Current integration boundary

- The ODPT adapter and API routes are committed.
- No key is configured, so responses remain disconnected.
- No specific operator dataset has been approved or selected.
- The frontend still needs a deployed HTTPS API origin before it can call these endpoints.
- No live-data claim should be made until the API host, credentials, dataset terms, and actual upstream response have been validated.
