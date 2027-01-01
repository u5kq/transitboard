# TransitBoard — Page Specification

The frontend shell contains these 12 sections. Navigation uses URL hashes so each section can be opened directly.

| # | Route | Purpose | Current state |
|---|---|---|---|
| 01 | #home | Global transport overview | UI preview |
| 02 | #search | Cross-network search | Keyword search with five-network filter; place and service dataset not connected |
| 03 | #route | Multi-modal route planner | Form UI; no route calculation |
| 04 | #train | 鉄道情報 | 日本語の6画面構成・大画面発車案内を実装。実データ未接続 |
| 05 | #bus | Bus information | Module overview; no live feed |
| 06 | #shinkansen | Shinkansen information | Module overview; no live feed |
| 07 | #flight | Flight information | Module overview; no live feed |
| 08 | #marine | Marine information | Module overview; no live feed |
| 09 | #map | Network map | Map placeholder; provider not configured |
| 10 | #board | Departure board | Board layout; no live feed |
| 11 | #favorites | Saved networks and places | Empty state; persistence not implemented |
| 12 | #settings | Language, time and theme preferences | Theme and 12/24-hour clock preferences persist locally; language and notification settings remain previews |

## Interaction milestone (STEP 03)\n- Mobile bottom navigation is available for the five primary destinations.\n- Search matches the five built-in transport categories locally; it does not search live stations, trips or departures.\n- Dark theme and 12/24-hour clock preference are saved in the current browser.\n- No live operational data is fabricated.\n\n## Data integration boundary
All real-time status, schedule, vehicle position, fare, gate and platform information must come from a suitable licensed provider. The UI must show source attribution and last-updated time after integration. Until then, use explicit pending or unavailable states.


## STEP 04 — Search foundation

- Added `assets/js/search-engine.js` as a reusable, provider-neutral search layer.
- Added Unicode normalization, whitespace/separator-insensitive matching, network filtering support, and safe rendering of provider-supplied text.
- Defined a canonical record shape for stations, stops, airports, ports, routes, and services.
- The place/service dataset remains empty until a suitable source is selected and its coverage and licensing are reviewed.
- Search results distinguish network-category shortcuts from actual provider-backed place/service records.


## STEP 05 — Search interface integration

- Connected the search page to the reusable provider-neutral search engine.
- Added a five-network filter (all, Train, Bus, Shinkansen, Flight, Marine).
- Search results update as the user types and when the network filter changes; form submission is also supported.
- Removed the previous duplicate category-search listener so one search engine owns result rendering.
- Added responsive styling for the filter control and retained explicit no-data messaging.
- No station, stop, airport, port, route, timetable, or live-status records have been added. Search results must not imply that live data is available.


## STEP 06 — Data architecture foundation

- Added `docs/architecture.md` describing the static frontend, future server-side integration layer, provider adapters, normalized contract, freshness, and deployment boundaries.
- Added `docs/data-source-matrix.md` as a provider research checklist for all five networks. It intentionally makes no claim that a candidate feed is available or licensed.
- Added `assets/js/data/transport-data.js` with supported network/type/status vocabularies, record and response-envelope validation, and a provider adapter registry.
- Loaded the data foundation module before the app scripts.
- No providers are registered and no live feed is connected. The module returns an explicit disconnected state until a provider adapter is implemented and configured.


## STEP 07 — Initial provider research

- Reviewed the official GTFS / GTFS Realtime overview, GTFS-JP format guidance, the MLIT GTFS-JP v4 page, and ODPT overview/developer documentation.
- Identified GTFS-JP static feeds and matching GTFS Realtime feeds as the preferred standards-based bus integration path where an operator publishes them.
- Identified ODPT as a multi-network candidate for participating rail, bus, airline, and passenger-ship operators; API access requires developer registration and an issued key.
- Documented network-by-network coverage unknowns, access conditions, integration order, and stop conditions in `docs/provider-research.md`.
- No API credentials, external datasets, or live feeds have been added.


## STEP 09 — TRAIN module interface foundation

- Replaced the generic Train overview with a dedicated railway workspace in `assets/js/train.js`.
- Added six screen tabs: Overview, Lines, Stations, Timetable, Operations, and Trains.
- Added responsive desktop/mobile layouts, railway dashboard hierarchy, module navigation, station/line search form shells, timetable filters, status vocabulary, and explicit data-availability messaging.
- Connected the Train module script before the main app renderer.
- All railway data controls remain unavailable until a licensed and verified provider is connected. No fictional lines, stations, departure times, train positions, or operational statuses are displayed.
- This milestone completes the first UI foundation only; it does not mean the Train data integration or production validation is complete.


## STEP 10 — Japanese railway interface and large departure-board mode

- Replaced visible English labels in the dedicated TRAIN module with Japanese labels, including navigation, dashboard metrics, search controls, status legend, empty states, and information notes.
- Added a dedicated large-screen departure-board view with a high-contrast dark display, large digital clock, and columns for departure time, destination, train type, platform, and operational information.
- Added a toggle to enter and leave large-screen mode; Escape also exits the mode.
- The board shows an explicit data-not-connected state and does not invent departure rows, platform numbers, or operational status.
- The clock is local Japan time; it is a display clock, not a train departure estimate.
- Full-screen mode is a browser-page presentation mode, not a guarantee of operating-system kiosk lock or true fullscreen permission.


## STEP 11 — Large departure-board rendering correction

- Connected the large-display toggle to the dedicated departure-board renderer. Entering large-display mode now actually replaces the current Train subpage with the departure-board layout.
- The large display retains the explicit unavailable-data state, source label, update label, and Japan-time clock.
- The return control restores the previously selected Train subpage; Escape also exits the large-display mode.
- This remains a browser-page presentation mode. Actual train rows will only appear after a verified provider integration.


## STEP 12 — TRAIN provider integration foundation

- Added a server-side ODPT adapter for station master, railway master, station timetable, train position, and train information resources.
- Added read-only railway API endpoints with strict resource allowlisting, filter length validation, required station validation for timetable lookups, upstream timeouts, and bounded per-resource cache windows.
- Added an environment-only `ODPT_CONSUMER_KEY`; the browser and static GitHub Pages assets never receive the credential.
- Missing credentials return `disconnected`; upstream failures return `unavailable` or `error`. No unavailable or unknown state is converted to normal operation.
- Added API tests for disconnected behavior and request validation. Tests have not yet been executed in this environment.
- No provider key, selected operator feed, live data, or public backend deployment is configured. Frontend-to-API integration remains pending deployment and dataset/terms validation.


## STEP 14 — Kawasaki / Tokyu operator expansion

- TRAIN timetable view now includes an official-reference section for Tokyu Den-en-toshi Line, with the 27-station route list and Tokyu's official station timetable page.
- BUS now has a dedicated operator workspace for Kawasaki City Bus and Tokyu Bus.
- Added official operator search links and ODPT catalog links for each bus operator.
- Documented that Kawasaki City Bus GTFS/GTFS-JP is listed with January 2027 calendar data and requires developer-site registration; its Basic License and specific terms must be reviewed.
- Documented that Tokyu Bus has route, stop, bus timetable, and stop timetable JSON datasets under the Basic License plus specific terms.
- Documented that Tokyu Railway station timetable is marked Challenge 2026 limited; no timetable values are copied.
- No API keys, GTFS archives, JSON schedule values, or realtime feeds have been added. Operator cards clearly show that TransitBoard's own data is not connected.
