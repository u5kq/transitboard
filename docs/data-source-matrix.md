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


## 2027-01 — Kawasaki / Tokyu operator expansion

| Operator / line | Catalog finding | Format / license shown in catalog | Integration decision |
|---|---|---|---|
| JR East Nambu Line | Station timetable catalog exists, but current reviewed listing is Challenge 2026 limited | Challenge-only license | Do not bundle timetable values until exact public-display and redistribution permission is confirmed |
| Tokyu Railway — Den-en-toshi Line | Tokyu station timetable dataset exists; marked Challenge 2026 only | Public Transport Open Data Challenge Limited License | Do not copy station times into the public repository. Official Tokyu timetable page may be linked as an external reference |
| Kawasaki City Bus | Official ODPT dataset lists GTFS/GTFS-JP; current listed resource reflects January 2027 calendar data and requires developer-site registration | Public Transportation Open Data Basic License plus specific terms | Candidate for future backend integration after registration, terms review, and verification of display/cache/redistribution obligations |
| Tokyu Bus | ODPT organization catalog lists route, stop, bus timetable, and stop timetable JSON datasets | Public Transportation Open Data Basic License plus specific terms | Candidate for future backend integration after terms, API access and resource freshness review |

### Verified official references

**Tokyu Railway**
- Line and station overview: https://www.tokyu.co.jp/railway/dt/
- Official station timetable PDFs: https://www.tokyu.co.jp/railway/timetable/
- ODPT station timetable dataset (Challenge 2026 limited): https://ckan.odpt.org/dataset/r_station_timetable-tokyu

**Kawasaki City Bus**
- ODPT timetable dataset: https://ckan.odpt.org/dataset/transportation_bureau_city_of_kawasaki_all_lines
- City Bus Navi: https://kcbn.bus-navigation.jp/wgsys/wgp/search.htm
- City of Kawasaki guidance: https://www.city.kawasaki.jp/820/page/0000000518.html

**Tokyu Bus**
- ODPT organization datasets: https://ckan.odpt.org/ja/dataset/?license_id=odpt-ptodbl&organization=tokyu_bus
- Official fare / route / timetable search: https://transfer.navitime.biz/tokyubus/pc/map/Top
- Official route information: https://www.tokyubus.co.jp/route/

### Important distinction

A public timetable page or a catalog entry is evidence that the information is available to view or that a dataset exists; it is not, by itself, permission to copy that information into a public GitHub repository. The Basic License datasets explicitly refer users to additional specific terms. The Tokyu Railway station timetable dataset is explicitly marked Challenge 2026 only. Do not scrape official pages or retype their timetable values into the public JSON as a workaround.

The current UI adds operator-specific official links and data-source status. No operator API key, GTFS archive, JSON timetable payload, or live feed has been committed. All data states remain clearly marked as not connected.
