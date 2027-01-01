# TransitBoard Backend API

Status: STEP 08 foundation — no external transport provider is connected.

## Runtime

- Node.js 24.18 LTS or a later supported LTS release.
- Native `node:http` server; no third-party runtime dependencies.
- GitHub Pages remains the static frontend host. This API must run on a separate Node-capable host when deployed.

## Local setup

From the repository root:

```sh
cd server
cp .env.example .env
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
