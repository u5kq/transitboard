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

**Phase 02 — Design system & frontend structure**

The responsive application shell now includes all 12 planned sections with hash-based navigation, shared page layouts, transport modules, search and route-planning previews, a map placeholder, departure-board layout, favorites and settings screens. The local Japan Standard Time clock works in the browser. Live transportation data is **not connected yet**; screens clearly identify pending data rather than displaying fabricated service information.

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
- A server-side integration layer for protected API credentials and data normalization when live feeds are added
- GTFS / GTFS-Realtime and provider-specific APIs, subject to availability and licensing

## Run locally

Open `index.html` in a modern browser, or serve the repository directory with a local static HTTP server.

## Credits

© folio. | TransitBoard
