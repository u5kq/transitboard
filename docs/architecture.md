# TransitBoard — System Architecture

## 1. Architecture goals

TransitBoard is a static-first, multi-modal transportation information interface. The architecture separates presentation, normalized transport records, provider adapters, and server-side integration so that a provider can be replaced without rewriting page components.

## 2. Runtime layers

```text
Browser UI (GitHub Pages)
  ├─ Pages / components
  ├─ Search and view state
  └─ Transport data client
          │ same-origin JSON contract
          ▼
Server-side API / integration layer (future)
  ├─ Provider adapters
  ├─ Normalization and validation
  ├─ Cache / rate-limit handling
  └─ Source attribution and freshness
          │
          ├─ Licensed open data / GTFS feeds
          ├─ Provider-specific transport APIs
          └─ Operator feeds
```

GitHub Pages can host the static frontend only. Secrets, private API credentials, scheduled ingestion, and server-side caching must never be placed in browser JavaScript or committed to this repository.

## 3. Frontend boundaries

- `assets/js/app.js`: page rendering and interface behavior.
- `assets/js/search-engine.js`: provider-neutral local search.
- `assets/js/data/transport-data.js`: canonical record contract, validation, status constants, and provider registry.
- Future `assets/js/data-client.js`: fetches normalized responses from a configured backend endpoint.
- Provider-specific ingestion belongs on the server, not in page rendering code.

## 4. Canonical data contract

Every provider-backed record must include:
- `id`: stable provider-qualified identifier.
- `type`: station, stop, airport, port, route, service, or departure.
- `name`: display name.
- `network`: train, bus, shinkansen, flight, or marine.
- `provider`: source identifier.
- `updatedAt`: ISO-8601 timestamp for the record or feed snapshot.

Optional fields include `nameKana`, `location`, `sourceUrl`, `status`, `scheduledAt`, and `estimatedAt`. Missing values must remain missing; do not synthesize a departure time or status.

## 5. Operational status vocabulary

- `normal`
- `delayed`
- `cancelled`
- `suspended`
- `unknown`

Unknown, stale, unavailable, and disconnected are distinct states. A missing feed must never be rendered as normal service.

## 6. API response envelope

Future backend responses should use this envelope:

```json
{
  "data": [],
  "meta": {
    "provider": "provider-id",
    "sourceUrl": "https://example.invalid/feed-info",
    "fetchedAt": "2027-01-01T00:00:00Z",
    "updatedAt": "2027-01-01T00:00:00Z",
    "status": "available",
    "license": "license identifier or terms URL"
  }
}
```

The example is a contract illustration, not a live endpoint or a real provider.

## 7. Reliability and safety

- Validate provider payloads before display.
- Escape all provider-supplied text before inserting into HTML.
- Apply request timeouts, caching, and rate-limit handling in the backend.
- Display provider name and last-updated time alongside live information.
- Mark stale feeds as stale; do not silently keep presenting them as current.
- Keep provider coverage limitations visible.
- Respect provider terms, attribution requirements, and redistribution restrictions.

## 8. Deployment

- Preview frontend: GitHub Pages.
- Future API: separately deployed server/service with environment-managed credentials.
- Production activation requires a configured API base URL, health check, source coverage review, and end-to-end tests.
