# TransitBoard — Page Specification

The frontend shell contains these 12 sections. Navigation uses URL hashes so each section can be opened directly.

| # | Route | Purpose | Current state |
|---|---|---|---|
| 01 | #home | Global transport overview | UI preview |
| 02 | #search | Cross-network search | Search input UI; no search data |
| 03 | #route | Multi-modal route planner | Form UI; no route calculation |
| 04 | #train | Railway information | Module overview; no live feed |
| 05 | #bus | Bus information | Module overview; no live feed |
| 06 | #shinkansen | Shinkansen information | Module overview; no live feed |
| 07 | #flight | Flight information | Module overview; no live feed |
| 08 | #marine | Marine information | Module overview; no live feed |
| 09 | #map | Network map | Map placeholder; provider not configured |
| 10 | #board | Departure board | Board layout; no live feed |
| 11 | #favorites | Saved networks and places | Empty state; persistence not implemented |
| 12 | #settings | Language, time and theme preferences | Controls are visual previews |

## Data integration boundary
All real-time status, schedule, vehicle position, fare, gate and platform information must come from a suitable licensed provider. The UI must show source attribution and last-updated time after integration. Until then, use explicit pending or unavailable states.
