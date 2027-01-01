# TransitBoard — Data Source Evaluation

No live provider is connected. This matrix is a research checklist, not a claim of feed availability.

| Network | Candidate data format / source family | Information to verify before integration |
|---|---|---|
| Train | GTFS / GTFS-JP, GTFS-Realtime, operator APIs, ODPT datasets where available | Operator and geographic coverage, update frequency, realtime availability, license, attribution, redistribution |
| Bus | GTFS / GTFS-JP, GTFS-Realtime, operator APIs | Stop and route coverage, realtime vehicle/trip updates, service calendars, license |
| Shinkansen | Operator-specific timetable and service information | Authorized access, train identifiers, station coverage, delay/cancellation fields, display and redistribution terms |
| Flight | Airport / airline / aviation data providers | Airport and airline coverage, departure/arrival fields, gate data availability, latency, commercial-use terms |
| Marine | Ferry and port operator feeds / maritime data providers | Route and port coverage, schedule changes, cancellation status, vessel position availability, license |

## Evaluation checklist

For each candidate, record:
1. Official provider and documentation URL.
2. Supported transport operators and geographic coverage.
3. Available entities and fields.
4. Static timetable vs real-time update capability.
5. Typical and maximum update latency.
6. Authentication and rate limits.
7. Attribution and license obligations.
8. Whether caching, display, and redistribution are permitted.
9. Operational reliability and fallback behavior.
10. Estimated maintenance cost.

## Integration decision

Do not implement a provider adapter until the official documentation and terms have been reviewed. Start with one narrow, well-documented network and region, then expand coverage. Do not expose API keys in GitHub Pages assets.


## Research findings

- GTFS and GTFS Realtime are separate static and dynamic data specifications. Realtime supports trip updates, vehicle positions, and service alerts, and is used alongside a static GTFS feed.
- MLIT published the GTFS-JP v4 standard in March 2026.
- ODPT describes datasets from participating railway, bus, airline, and passenger-ship operators, but access requires developer registration and an issued API key. Coverage and usage conditions must be checked per dataset.
- The initial detailed findings and source links are recorded in [provider-research.md](provider-research.md).

Official references:
- https://gtfs.org/ja/documentation/overview/
- https://www.gtfs.jp/developpers-guide/format-reference.html
- https://www.gtfs.jp/developpers-guide/gtfs-realtime_guidelines.html
- https://www.mlit.go.jp/commmmons/document/007/
- https://www.odpt.org/overview/
- https://developer.odpt.org/
