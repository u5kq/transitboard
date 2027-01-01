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
