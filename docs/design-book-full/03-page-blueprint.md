# Home page blueprint

How the system comes together on the home page. Every section lists its theme, layout, **one** signature moment, and the reference it borrows from. Inner pages reuse these same sections.

| # | Section | Theme | Layout | Signature moment | Borrowed from |
|---|---|---|---|---|---|
| 1 | **Nav** | forest | Floating centred pill | Hide on scroll down / show on up (M9) | Fundory |
| 2 | **Hero** | forest + map-grid motif + grain | 7/5 split inside a `radius-xl` boxed panel with guide lines | H1 line-mask reveal (M1) + map-pack climb in the right column (M4) | SEOX split text, Stuxen boxed panel, Fundory serif accent |
| 3 | **Service-type marquee** | forest | Full-bleed strip, edge fade | Slow marquee (M7) | Fundory, Ritoze |
| 4 | **The problem** (motor-club dependency, missed after-hours calls) | cream | Centred `display-l` statement, max 18ch | Marker sweep on "your phone stays quiet" (M11) | Marke centred statement |
| 5 | **3-step promise** (Map pack → Rankings → Ads) | forest | Sticky stacked cards + lane line on the left | Lane-line progress (M5) + sticky stack (M6) | Ritoze sticky cards |
| 6 | **Towing SEO process** | forest | Bento: 1 featured 8-col tile + 4 tiles | Glow-follow (M8); mini UI inside tiles (GBP panel, rank chart, review stars) | Fundory and Dexon bento cards |
| 7 | **Services** | cream | 3 columns; Towing SEO card featured and larger, add-ons smaller | Card hover lift | SEOX numbered cards |
| 8 | **Results** | forest | 3 stat tiles with `numeral` | Odometer counters (M3), **real numbers only** or `[REAL RESULT NEEDED]` | Stuxen and Marke counters, SEOX stat cards |
| 9 | **Why a towing-only specialist** | forest | 2 columns: statement left, 4 numbered points right | Fade-up stagger (M2) | SEOX "Why choose us" |
| 10 | **Founder** | cream | Portrait (`radius-xl`, forest-graded) + quote in `h3` with serif accent | Fade-up | Marke CEO quote block |
| 11 | **FAQ** | forest | Centred 8-col accordion | Accordion (M10) | Fundory FAQ |
| 12 | **Final CTA** | forest-900 panel inside forest-950 | Big `display-l` + inline audit form | Primary CTA glow; lane line leads into the form | SEOX audit input |
| 13 | **Footer** | forest-950 | 4 columns + giant wordmark "TowingGrowth" at 12vw in `forest-800` | None (calm ending) | — |

## Hero spec

- **Eyebrow:** "TOWING SEO SPECIALISTS"
- **H1** (`display-xl`): "Towing SEO that puts your trucks at the top of *Google Maps*". "Google Maps" is set in `accent-italic`, `accent-text`.
- **Sub** (`body-l`, `text-muted`): one sentence on calls from the map pack.
- **CTAs:** primary "Get your free map pack audit" plus a secondary text link "See how towing SEO works".
- **Trust line** (`small`): "Towing-only · Local SEO since 2020 · Founder-led". Verify every claim before launch.
- **Right column:** the map-pack climb card on `bg-raised`, `radius-xl`, with a soft gold radial glow behind it (8% opacity).
- **LCP:** the H1 text. Load no hero image above the fold unless it's under 60 KB.

## Section transitions

- Forest → cream: a straight cut, no curves or waves.
- A lane-line divider (gold dashes) may separate two forest sections. Use it at most twice per page.
- Boxed panels (`radius-xl`, 12px inset) are for the hero, the process bento and the final CTA only.
