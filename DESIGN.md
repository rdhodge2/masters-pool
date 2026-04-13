# Design Brief: The Fellas Masters Pool

## Tone
Exclusive Augusta National club meets modern sports analytics — refined, premium, interactive.

## Palette

| Token | Light | Dark |
| --- | --- | --- |
| Primary (Forest Green) | L:28 C:8.3 H:158 | L:69 C:26 H:67 |
| Secondary (Gold) | L:69 C:26 H:67 | L:22 C:6 H:158 |
| Background | L:98 | L:12 |
| Card | L:98 | L:16 |
| Foreground | L:15 | L:93 |
| Accent (Gold) | L:69 C:26 H:67 | L:69 C:26 H:67 |

## Typography
- Display: Fraunces (serif, 600–900 weight for headings)
- Body: Lora (serif, 400–700, refined readable)
- Accent: Instrument Serif (italic, decorative flourish)

## Elevation & Depth
- Subtle shadow: `0 4px 12px rgba(18,64,56,0.08)` (light text on dark)
- Elevated shadow: `0 12px 28px rgba(18,64,56,0.12)` (cards, modals)
- Card shadow: `0 2px 8px rgba(18,64,56,0.06)` (score cards)
- Border radius: 8px (cards, inputs), 4px (buttons, small elements), 0px (structured sections)

## Structural Zones
- **Header**: Dark forest green background with cream text, gold accent border-bottom. Animated leaderboard ticker (top 5 in motion).
- **Main Content**: Dark forest green background with cream card foreground, layered zones for leaderboard & standings.
- **Footer**: Dark forest green with azalea floral motif border-top, team entry CTA button in gold.
- **Cards**: Cream foreground on dark green background, subtle shadows, score color-coding (red under par, black even, grey over par).

## Spacing & Rhythm
- Padding: 16px (cards), 24px (sections), 32px (page margins)
- Gap: 12px (grid items), 16px (rows)
- Type scale: 12px (caption) → 14px (body) → 16px (lead) → 20px (subheading) → 32px (display)

## Motion
- Fade-in: 300ms ease-out on page load & route transitions
- Score updates: Flash shimmer (3s animation, infinite loop) on leaderboard ticker & standings
- Hover states: Color transition 300ms on buttons, dropdowns, team cards
- Parallax: Subtle 20px depth shift on scorecard hero on initial load

## Component Patterns
- Buttons: Gold background, forest green text, smooth hover darken (300ms)
- Inputs: Cream background, forest green text, gold focus ring (2px)
- Dropdowns: Cream options, forest green text, gold accent on selection
- Score badges: Color-coded (red/black/grey), rounded corners (4px), subtle shadow

## Score Color-Coding (Golf Convention)
- Under par: Red (`oklch(0.55 0.25 22)`)
- Even par (E): Black/cream foreground (`oklch(0.15 0 0)` / `oklch(0.93 0.04 52)`)
- Over par: Grey muted (`oklch(0.5 0 0)` / `oklch(0.55 0 0)`)

## Signature Detail
Azalea floral motifs as subtle SVG borders/accents in header, footer, and card edges. Draws visual connection to Augusta National's iconic azaleas. Implemented as repeating SVG pattern (8px height, high opacity in light mode, low opacity in dark).

## Constraints
- Mobile-first responsive (320px–1400px+)
- Dark mode only (no light mode toggle; designed for exclusive club ambiance)
- 60-second API polling acceptable for live scores
- Smooth transitions on all interactive elements
