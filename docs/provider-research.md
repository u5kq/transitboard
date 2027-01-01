# TransitBoard — Initial Provider Research

Research snapshot: 2027-01-01. This is an initial documentation review; it is not a confirmation that any particular dataset is currently available for every route or operator.

## 1. GTFS / GTFS-JP

**Finding:** GTFS Schedule is a static public-transport data standard for agencies, routes, trips, stops, stop times, and calendars. GTFS Realtime is a separate dynamic feed format for trip updates, vehicle positions, and service alerts. A realtime feed is not a replacement for the static schedule feed; the two are used together.

**Japan-specific update:** MLIT published the GTFS-JP v4 public-transport operational-information standard in March 2026 as part of the COMmmmONS regional transport DX project. The project page provides the specification, technical explanation, and a v3-to-v4 change document.

**Implication for TransitBoard:** implement static schedule import and realtime ingestion as separate adapters and data pipelines. Do not assume every operator publishes both.

Sources:
- GTFS overview: https://gtfs.org/ja/documentation/overview/
- GTFS-JP format guide: https://www.gtfs.jp/developpers-guide/format-reference.html
- GTFS-JP v4 / MLIT COMmmmONS: https://www.mlit.go.jp/commmmons/document/007/
- GTFS Realtime guide: https://www.gtfs.jp/developpers-guide/gtfs-realtime_guidelines.html

## 2. ODPT — Public Transportation Open Data Center

**Finding:** ODPT describes a one-stop API service for data from participating operators. Its overview identifies railway, bus, airline and passenger-ship data, including real-time data in some cases; it also describes REST API delivery in common JSON and GTFS-format data, especially for bus and passenger-ship datasets.

**Access condition:** the developer site states that users must register and use an issued API key. Data must be used according to the developer-site rules and guidelines. Coverage, fields, and permitted use must be checked dataset by dataset.

**Implication for TransitBoard:** ODPT is the strongest initial candidate for investigating multi-network Japan data, but do not treat it as a universal feed. Keep credentials on a server-side integration layer; never commit an API key or put it in browser JavaScript.

Sources:
- ODPT overview: https://www.odpt.org/overview/
- ODPT developer site: https://developer.odpt.org/

## 3. Network coverage decision

| Network | Initial direction | Current conclusion |
|---|---|---|
| Train | ODPT participating-operator datasets; operator feeds; GTFS where published | Candidate identified; coverage and terms need per-feed review |
| Bus | GTFS-JP static feeds plus GTFS Realtime where published; ODPT datasets | Standards and candidate source identified; regional coverage varies |
| Shinkansen | Authorized operator-specific data | No universal source established in this review |
| Flight | ODPT participating airline datasets and airport/operator sources | Candidate identified; airports, airlines, fields and latency need verification |
| Marine | ODPT passenger-ship datasets and ferry/operator sources | Candidate identified; route coverage and timetable/realtime availability need verification |

## 4. Integration order

1. Start with a narrowly scoped GTFS-JP static bus dataset whose license and source are clear.
2. Add its matching GTFS Realtime feed only if the same operator publishes one and terms permit use.
3. Investigate ODPT access and select one documented operator dataset.
4. Expand to rail, aviation, and passenger ships only after coverage and terms are documented.
5. Treat Shinkansen as a separate operator-authorized integration track.

## 5. Stop conditions

Do not ingest or display a feed if its origin, license/terms, update timestamp, coverage, or attribution requirements are unclear. Do not infer realtime status from a static timetable. Do not display stale data as live. Do not put API credentials in the static site.
