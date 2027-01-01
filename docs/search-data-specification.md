# TransitBoard — Search Data Specification

## STEP 04 — Search foundation

The search layer is provider-neutral. The frontend must not assume that every network exposes the same fields or that a live feed exists for every operator.

### Canonical search record

A provider adapter may normalize an available, licensed source into this shape:

| Field | Required | Meaning |
|---|---:|---|
| `id` | Yes | Stable provider-scoped record identifier |
| `type` | Yes | station, stop, airport, port, route, service, etc. |
| `name` | Yes | Display name |
| `nameKana` | No | Kana / alternate searchable name |
| `network` | Yes | train, bus, shinkansen, flight, marine |
| `location` | No | Human-readable locality |
| `provider` | No | Data provider / operator |
| `sourceUrl` | No | Provider information page |
| `updatedAt` | No | Source update timestamp |

### Search behavior

- Normalize Unicode using NFKC.
- Ignore whitespace and common separators for matching.
- Search names, kana, type, and locality.
- Allow filtering by transport network.
- Escape provider-supplied text before inserting it into the interface.
- Keep provider records separate from network-category shortcuts.
- Never create fictional station, stop, trip, departure, delay, or cancellation records to fill empty results.

### Current implementation boundary

The browser now has a reusable search engine interface and canonical record validation. Its live place/service dataset is intentionally empty until a source is selected and its terms, coverage, attribution requirements, and update behavior are reviewed.

### Planned provider adapter pipeline

1. Select a source with suitable coverage and permitted use.
2. Fetch or import the provider dataset through an adapter.
3. Normalize records into the canonical shape.
4. Attach provider attribution and source update timestamps.
5. Expose only supported records to the frontend search index.
6. Show a clear unavailable state when a provider has no data.

Potential formats include GTFS / GTFS-JP and provider-specific APIs, subject to actual availability and licensing. GTFS-Realtime is relevant to live vehicle and service updates, not a universal source for every operator.
