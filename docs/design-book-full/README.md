# TowingGrowth Design Book

> Full version, exported from the Claude design-system artifact: https://claude.ai/artifact/9LjEttwWztUXJ9RYMxUJ8G (private; sign in to view). Live component demos: open `components/<Name>/preview.html` in a browser. The condensed builder version is `../design-book.md`.

The visual, motion and interaction rules for **towinggrowth.com**, a towing-only SEO agency. Every page Claude builds follows this book. Tokens live in `tokens.json` and compile to CSS custom properties (`var(--gold-400)`, `var(--space-6)`, `var(--ease-out-expo)` and so on).

**Read order for builders:** this page → *Motion system* → *Interaction & states* → *Home page blueprint* → *Reference analysis* (screenshots).

---

## 1. Brand essence

**Forest & Gold.** TowingGrowth should feel like a private bank for towing owners, not another loud trades-marketing shop. Deep forest green says *grounded, established, trustworthy*; gold says *earned results, rank #1, premium*. The towing DNA comes through motifs (lane lines, map pins, the climb to #1), never through clip-art trucks.

Three words: **Grounded. Precise. Earned.**

## 2. Design principles

1. **Forest first, gold is earned.** Dark forest grounds dominate. Gold covers under 10% of any viewport: CTA, key numeral, one accent word. If everything is gold, nothing is.
2. **Type does the heavy lifting.** Huge, tight Bricolage Grotesque headlines with one Instrument Serif italic accent. Few images, all purposeful.
3. **One signature moment per section.** Each section gets a single motion or visual idea (a counter, a climb, a reveal), never three.
4. **Proof over decoration.** Every visual should show something real: a map pack, a GBP panel, a ranking change, the founder. Never invent numbers; use `[REAL RESULT NEEDED]` placeholders.
5. **Fast is premium.** LCP under 2.0s, no preloaders, CSS-first motion. A slow, luxurious site is not luxurious.

## 3. Colour

| Token | Hex | Role | Contrast note |
|---|---|---|---|
| `forest-950` | #0A1C06 | Default page ground (dark) | — |
| `forest-900` | #15370D | **Brand green** (palette 1) | cream-50 on it 12.8:1 |
| `forest-800` | #1F4A15 | Raised cards, nav, inputs on dark | cream-50 on it 9.9:1 |
| `sage-500` | #728E6D | Palette 2: muted/decor | 4.9:1 on forest-950 ✅ · **3.5:1 on cream ❌ (text 24px+ only)** |
| `sage-300` | #A9BBA5 | Secondary text on dark | 8.8:1 on forest-950 |
| `gold-400` | #E5CD82 | **Accent** (palette 3) | forest-950 on it 11.3:1 |
| `cream-200` | #FFF2B4 | Highlight (palette 4) | forest-900 on it 11.8:1 |
| `cream-50` | #FFFBEA | Light ground / text on dark | 17.1:1 on forest-950 |

**Ratio per page:** 70% forest grounds · 20% cream sections and text · 8% sage (secondary text, lines) · 2% gold.

**Themes.** Every section sets `data-theme="forest"` (default) or `data-theme="cream"`. Semantic tokens (`bg`, `text`, `text-muted`, `accent`, `border`…) flip automatically, so components never hard-code hex. Rhythm: forest → forest → cream → forest… Never two cream sections in a row; hero and footer are always forest.

**Do**
- Gold CTA on forest (`accent` + `on-accent`).
- On cream sections the CTA becomes forest-900 with cream text (the `accent` token does this for you).
- Use `cream-200` as a marker sweep behind 2–4 words, once per page section at most.

**Don't**
- Sage text on cream (fails AA). Use `sage-700`.
- Gold text on cream. Use `gold-800`.
- Gradients between palette colours. The only allowed gradient is a soft radial glow of gold at 8–14% opacity behind a hero visual.

## 4. Typography

**Pairing:** *Bricolage Grotesque* (display, UI and body; variable, use the `opsz` axis automatically) + *Instrument Serif Italic* (accent words only). Both are free on Google Fonts; self-host as subset woff2 in production.

| Style | Desktop | Mobile | Use |
|---|---|---|---|
| `display-xl` | 96 / 0.95, −0.04em | clamp(44px, 9vw, 96px) | Hero H1 only |
| `display-l` | 72 / 1.0, −0.035em | clamp(38px, 7vw, 72px) | Big section openers |
| `h2` | 56 / 1.05, −0.03em | clamp(32px, 5.5vw, 56px) | Standard H2 |
| `h3` | 32 / 1.15 | 24px | Card titles |
| `h4` | 22 / 1.3 | 20px | Small titles, FAQ |
| `numeral` | 120 / 0.9, −0.05em | 64px | Stats, rank "#1" |
| `body-l` | 20 / 1.55 | 18px | Intros (max 60ch) |
| `body` | 17 / 1.6 | 16px | Paragraphs (max 68ch) |
| `eyebrow` | 13, +0.14em, uppercase | 12px | Labels above headings |

**Rules**
- **The accent word:** one Instrument Serif italic phrase (1–3 words) per heading, in `accent-text`, at 1.04em. Example: *Towing SEO that puts your trucks at the top of* ***Google Maps***. Pattern from Fundory, made ours with gold.
- Headings use sentence case. Only eyebrows are uppercase.
- Numerals use `font-variant-numeric: tabular-nums` so counters don't jitter.
- Never set body copy below 16px or lighter than 400.
- Balance headlines with `text-wrap: balance`; paragraphs with `text-wrap: pretty`.

## 5. Layout & grid

- **Container:** 1240px max, centred. Side gutters `space-5` (24px) on desktop and `space-4` (16px) on mobile.
- **Grid:** 12 columns, 24px gutter. Common splits: 7/5 (hero), 6/6, 4/4/4 (cards), bento 8+4 / 4+4+4.
- **Section rhythm:** padding `space-10` (128px) desktop, `space-9` tablet, `space-8` mobile. Heading block → content gap `space-7`.
- **Boxed panels** (from Stuxen): important sections sit in a `radius-xl` panel inset 12–16px from the viewport edge, on a slightly darker ground. It makes the page feel crafted, like pages in a book.
- **Guide lines:** 1px `border` hairlines at the container edges and the centre column in the hero only, so the grid is visible and precise.
- **Bento grids:** max 5 tiles per bento; one tile is featured (2× wide, `shadow-glow` on hover).
- Breakpoints: 480 / 768 / 1024 / 1280.

## 6. Shape, depth & texture

- **Radius:** `radius-pill` for every button and pill; `radius-lg` for cards; `radius-xl` for panels and hero media; `radius-md` for images inside cards.
- **Depth:** step the surface (`bg` → `bg-raised`) and add a `border` hairline. Use `shadow-card` only on floating elements and `shadow-glow` only on the primary CTA hover and the featured card.
- **Motif 1, the lane line:** a gold dashed line (dash 24, gap 16, 2px) used as a section divider and as the scroll-progress line. It's the towing DNA without a truck.
- **Motif 2, the map grid:** a faint street-grid / topo pattern (inline SVG, `forest-700` at 40–60% opacity) behind hero and audit sections.
- **Motif 3, the pin:** a map-pin glyph built from a circle plus a point, gold fill. It marks "#1" positions and list bullets in the SEO process.
- **Grain:** 3% SVG noise overlay on forest grounds (inline `feTurbulence`, no image request). It adds richness on large dark areas.

## 7. Imagery

- **Subjects:** real towing trucks (flatbeds, wreckers, heavy-duty) at dusk or night, roadside lights, dispatch screens, phones showing Google Maps, and the founder. Everything should look like it belongs to a real operator.
- **Grade:** shadows pushed toward forest, highlights warm. Apply it when exporting or with a forest overlay at 35% using `mix-blend-mode: multiply`.
- **UI proof:** map packs, GBP panels and rank trackers shown in clean device frames with `radius-md`. Recreate them in HTML/SVG where possible: lighter and sharper than screenshots.
- **Never:** stock handshakes, smiling headset agents, 3D emoji icons (a weakness in Dexon and SEOX), AI-looking trucks.
- **Format:** AVIF with WebP fallback via `<Image>`; hero image under 120 KB; explicit width and height.

## 8. Iconography

- Line icons, 24px grid, **1.5px stroke**, round caps and joins, drawn as inline SVG using `currentColor`.
- Colour: `text` by default; `accent-text` for the one highlighted icon in a group.
- Icons sit in a 44px circle with a `border` hairline when they lead a card.
- Set: pin, route, phone-call, star, search, chart-up, shield, clock, truck (simple side view, line only), arrow-up-right.

## 9. Voice in the interface

Short, owner-to-owner, about calls and jobs. Buttons are verbs plus outcome: "Get your free map pack audit", "See how towing SEO works". No "Learn more", no "Submit".

## 10. Quality gates (every page)

- Text contrast 4.5:1 (3:1 for 24px+ and UI boundaries) in both themes. Focus ring 2px `focus`, offset 3px.
- Respect `prefers-reduced-motion` (see Motion system).
- Lighthouse 95+ in all four categories, LCP < 2.0s, CLS < 0.05, INP < 200ms, JS under 15 KB.
- No invented stats, logos, testimonials or results.
