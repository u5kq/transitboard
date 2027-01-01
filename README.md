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

**STEP 14 — local text-based PDF timetable import (review preview)**

The responsive application shell includes all 12 planned sections, desktop and mobile navigation, local category search, theme and clock preferences, a reusable provider-neutral search engine, a five-network search filter, and a canonical transport-data contract with record/envelope validation and a provider-adapter registry. A separate Node.js API now includes a server-side ODPT railway adapter foundation for station/railway masters, station timetables, train positions, and train information, with fixed upstream resource allowlists, per-data-type caching, timeouts, input validation, and explicit disconnected/unavailable states. The ODPT key is server-only. No key is configured, no operator dataset has been approved, and no live railway data is connected yet. The TRAIN timetable view now includes a browser-local PDF import panel powered by pinned PDF.js 3.11.174. Text-based PDF files (maximum 20 MB / 100 pages) are parsed in the browser; no PDF file is sent to the TransitBoard server. Extracted time strings are shown as unverified candidates alongside extracted text for manual comparison. The current date selects weekday vs Saturday/Sunday by default, with manual override. This is not yet a full timetable-table parser: station, direction, destination, and weekday/holiday column relationships are not automatically verified, and national holidays / special schedules are not reliably detected. Imported candidates are not saved as operational timetable data or treated as authorized public data. The TRAIN timetable view also includes a 26-station JR Nambu Line selector, a local JSON loader (`assets/data/nambu-timetable.json`), and an official-reference section for Tokyu Den-en-toshi Line (27 stations). The BUS workspace now identifies Kawasaki City Bus and Tokyu Bus, links to their official timetable/search services and data catalogs, and outlines stop search, timetable, route, and approach-information modules. The JSON currently contains the station master and an empty service list; no departure times are fabricated. The loader validates the schema and time format and displays no times unless source, license, and redistribution permission are explicitly recorded. This avoids an external API dependency for the static timetable. The 2027-01-01 licensing review found no confirmed permission to bundle JR Nambu or Tokyu Railway timetable values in the public repository. Kawasaki City Bus GTFS/GTFS-JP and Tokyu Bus JSON datasets are available as catalog candidates under the Public Transportation Open Data Basic License plus specific terms; integration remains pending registration and terms review. The official JR East timetable remains linked as an external reference; no timetable values are copied. See `docs/nambu-timetable.md`, `docs/provider-research.md`, and `docs/backend-api.md`.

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
