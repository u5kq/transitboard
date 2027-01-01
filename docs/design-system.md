# TransitBoard — Design System

## Brand
- Product: TransitBoard.
- Parent brand: folio.
- Primary message: MOVE WITHOUT LIMITS.
- Japanese message: 移動のすべてを、ひとつに。

## Visual principles
1. Monochrome first: black, white and neutral gray form the foundation.
2. Timetable clarity: compact labels, aligned columns and strong typographic hierarchy take inspiration from station and airport departure boards.
3. Minimal surfaces: whitespace and subtle borders separate information groups.
4. Digital precision: use monospaced typography for times, codes, statuses and metadata.
5. Honest data states: never imply live status when a provider is not connected.

## Tokens
- Ink: #111111
- Paper: #FFFFFF
- Muted: #777777
- Border: #E8E8E8
- Soft surface: #F5F5F3
- Sans: Inter with Noto Sans JP fallback
- Mono: DM Mono

## Layout
- Desktop: fixed left navigation and fluid content area.
- Mobile: compact top brand bar and single-column content.
- Main content uses a restrained max width and responsive horizontal padding.
- Cards use thin neutral borders, clear labels and restrained hover motion.

## Status language
- NORMAL: confirmed normal operation from a data source.
- DELAY: delayed according to the source.
- CANCELLED: cancelled service.
- SUSPENDED: suspended service.
- UNKNOWN: source does not provide a reliable status.
- DATA PENDING: no live source connected.

## Accessibility
- Use semantic headings and labels.
- Preserve keyboard focus visibility.
- Keep controls labelled.
- Respect prefers-reduced-motion.
- Do not communicate status by color alone.
