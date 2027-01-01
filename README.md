# TransitBoard.

**MOVE WITHOUT LIMITS.**  
あらゆる移動情報を、ひとつのプラットフォームへ。

TransitBoard is an original transportation information platform concept by **folio.** It brings five transportation networks into one consistent experience.

## Transportation networks

- Train — railway services
- Bus — local and highway buses
- Shinkansen — high-speed rail
- Flight — aviation
- Marine — ferries and passenger ships

## Design direction

Monochrome × Futuristic Digital

The interface combines a restrained black-and-white visual system, split-flap departure-board inspiration, white minimal layouts, and data-focused digital elements.

## Project status

**STEP 08 — Backend foundation**

The responsive application shell includes all 12 planned sections, desktop and mobile navigation, local category search, theme and clock preferences, a reusable provider-neutral search engine, a five-network search filter, and a canonical transport-data contract with record/envelope validation and a provider-adapter registry. A separate Node.js API foundation now provides health and search endpoints, explicit disconnected states, origin allowlisting, basic rate limiting, and endpoint tests. Architecture, provider research, and backend API documentation are in `docs/`. No live station, stop, route, schedule, or operational dataset is connected yet; the interface does not fabricate transport information.

## Planned sections

1. Overview
2. Search
3. Route
4. Train
5. Bus
6. Shinkansen
7. Flight
8. Marine
9. Network map
10. Departure board
11. Favorites
12. Settings

## Technology direction

- HTML, CSS, JavaScript
- GitHub Pages for the static frontend preview
- A separate Node.js API service for protected credentials and data normalization when live feeds are added
- GTFS / GTFS-Realtime and provider-specific APIs, subject to availability and licensing

## Run locally

Open `index.html` in a modern browser, or serve the repository directory with a local static HTTP server.

To run and test the backend locally, see [docs/backend-api.md](docs/backend-api.md).

## Credits

© folio. | TransitBoard
