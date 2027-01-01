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

**STEP 15 — personal timetable registration mode**

The TRAIN workspace now uses a provider-neutral personal timetable only. Users can register a timetable name, station/stop/location, direction/platform, departure time, destination, note/type, and operating-day category (daily, weekdays, or weekends/holidays). Entries are stored in the current browser's localStorage and are used to show upcoming departures based on Japan local time. Users can delete individual entries, clear all entries, and export/import their personal data as JSON. A large departure-board view uses the same saved entries. This is user-entered schedule information only: it does not verify real-world operations, detect delays/cancellations, or synchronize across devices. Weekend/weekday selection is automatic for the current day, but Japanese public holidays and special schedules must be represented by the user's selected category. No operator timetable values are bundled or copied. The previous line-specific JR Nambu / Tokyu Den-en-toshi selectors and PDF import panel have been removed from TRAIN. The BUS workspace and other transport concepts remain separate and are not connected to the personal timetable.

The application shell also includes desktop and mobile navigation, local category search, theme and clock preferences, a reusable provider-neutral search engine, and a canonical transport-data contract. A separate Node.js API contains an ODPT adapter foundation, but no key is configured and no live railway data is connected. See `docs/personal-timetable.md`, `docs/provider-research.md`, and `docs/backend-api.md`.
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
