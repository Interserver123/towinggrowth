# TowingGrowth Design Book: Forest & Gold (condensed for builders)

The single source of truth for colors, type, layout, motion and interaction. The full illustrated version, with reference screenshots and live demos, lives in Claude as the artifact "TowingGrowth Design Book". Keep both in sync.

Essence: a private bank for towing owners, not a loud trades-marketing shop. **Grounded. Precise. Earned.**
Principles:
1. Forest first, gold is earned.
2. Type does the heavy lifting.
3. One signature moment per section.
4. Proof over decoration (never invent results).
5. Fast is premium.

## 1. Design tokens (copy exactly into :root in global.css)
```css
/* raw palette */
--forest-950:#0A1C06; --forest-900:#15370D; --forest-800:#1F4A15; --forest-700:#2C5E20; /* 700 = decorative only, never text */
--sage-300:#A9BBA5; --sage-500:#728E6D; --sage-700:#4A5F45;
--gold-400:#E5CD82; --gold-500:#D9BC62; --gold-800:#7A5F14;
--gold-cta:#EBC55E; /* CTA fills only (forest-950 text 10.7:1) */
--gold-cta-hover:#F2D27A; /* hover (12.1:1) */
--cream-200:#FFF2B4; --cream-50:#FFFBEA;
/* spacing */ --space-1:4px;--space-2:8px;--space-3:12px;--space-4:16px;--space-5:24px;--space-6:32px;--space-7:48px;--space-8:64px;--space-9:96px;--space-10:128px;--space-11:160px;
/* radius */ --radius-xs:6px;--radius-sm:10px;--radius-md:16px;--radius-lg:24px;--radius-xl:32px;--radius-pill:999px;
/* shadow */ --shadow-card:0 24px 48px -24px rgba(0,0,0,.55); --shadow-glow:0 0 0 1px rgba(235,197,94,.4),0 16px 48px -12px rgba(235,197,94,.35); --shadow-nav:0 12px 32px -12px rgba(0,0,0,.6);
/* motion */ --ease-out-expo:cubic-bezier(.16,1,.3,1); --ease-out-quart:cubic-bezier(.25,1,.5,1); --ease-in-out:cubic-bezier(.65,0,.35,1); --ease-snap:cubic-bezier(.34,1.56,.64,1);
--dur-instant:100ms;--dur-fast:180ms;--dur-base:280ms;--dur-slow:480ms;--dur-reveal:800ms;--dur-count:1600ms;--stagger-text:80ms;--stagger-items:60ms;
--font-display:"Bricolage Grotesque","Inter Tight",system-ui,sans-serif; --font-serif:"Instrument Serif",Georgia,serif;
```
Semantic tokens. Every `<section>` sets `data-theme="forest"` (default) or `data-theme="cream"`. Components use ONLY these:

| token | forest | cream |
|---|---|---|
| --bg | forest-950 | cream-50 |
| --bg-raised | forest-800 | #FFF6CC |
| --text | cream-50 | forest-900 |
| --text-muted | sage-300 | sage-700 |
| --accent (CTA fill) | gold-cta | forest-900 |
| --accent-hover | gold-cta-hover | forest-800 |
| --on-accent | forest-950 | cream-50 |
| --accent-text | gold-400 | gold-800 |
| --highlight | cream-200 | gold-400 |
| --border | rgba(255,251,234,.18) | rgba(21,55,13,.14) |
| --border-strong | rgba(229,205,130,.45) | rgba(21,55,13,.4) |
| --focus | gold-400 | forest-900 |

Rules:
- About 70% forest, 20% cream, 8% sage, 2% gold. Gold covers under 10% of any viewport.
- Never sage-500 text on cream (3.5:1, fails AA); use sage-700. Never gold text on cream; use gold-800.
- Never two cream sections in a row. Hero and footer are always forest.
- No gradients except a soft gold radial glow at 8–14% opacity behind a hero visual.

## 2. Typography
- Self-host woff2 subsets: Bricolage Grotesque (variable, wght 400–700, opsz) and Instrument Serif Italic.
- Scale:
  - display-xl: clamp(44px,9vw,96px)/0.95, −0.04em, 600 (hero H1 only)
  - display-l: clamp(38px,7vw,72px)/1, −0.035em
  - h2: clamp(32px,5.5vw,56px)/1.05, −0.03em
  - h3: 32px (mobile 24px)/1.15
  - h4: 22/1.3
  - numeral: 120px (mobile 64px)/0.9, −0.05em, tabular-nums
  - body-l: 20/1.55 (max 60ch)
  - body: 17/1.6 (max 68ch)
  - small: 14
  - eyebrow: 13px, 600, +0.14em, uppercase, with a 6px gold dot before it
- `.acc` = Instrument Serif italic, 400, 1.04em, color var(--accent-text). Exactly ONE accent phrase (1–3 words) per heading.
- Sentence case. `text-wrap: balance` on headings, `pretty` on paragraphs. Body never below 16px.

## 3. Layout and shape
- Container 1240px. Gutters 24px desktop, 16px mobile. 12-column grid. Breakpoints 480/768/1024/1280.
- Section padding: space-10 desktop, space-9 tablet, space-8 mobile. Heading block → content gap space-7.
- Boxed panel = `radius-xl` panel inset 12px from the viewport edge. Use it for the hero, a bento section and the final CTA only. The hero gets 1px var(--border) guide lines at the container edges.
- Bento grids: max 5 tiles, one featured tile spanning 2 columns.
- Radius: pill for buttons/pills, radius-lg for cards, radius-xl for panels and hero media, radius-md for media inside cards.
- CTA fills use gold-cta #EBC55E; all other gold uses #E5CD82.
- Depth = surface step plus a 1px border. Use shadow-glow only on primary CTA hover and the one featured card.
- Motifs:
  - Lane line: gold dashed, 2px, dash 24/gap 16. Use it as a divider (max 2 per page) and as a scroll-progress line.
  - Map grid: inline SVG street grid in forest-700 at 50% opacity, behind the hero/audit.
  - Map pin: a circle plus a point, gold. It marks #1 positions and process bullets.
  - Grain: 3% feTurbulence SVG overlay on forest grounds.
- Imagery: real towing trucks at dusk/night, phones on Google Maps, the founder. Grade shadows toward forest. UI proof (map pack, GBP, rank charts) is built in HTML/SVG. Never stock handshakes, headset agents, 3D emoji or AI trucks. Use AVIF; hero image under 120 KB.
- Icons: inline SVG, 24 grid, 1.5px stroke, round caps, currentColor. Lead icons sit in a 44px circle with a 1px border. No emoji, no 3D icons.

## 4. Motion (CSS-first; total JS under 15 KB; no GSAP, Lenis or preloader)
- Animate only transform, opacity and clip-path (plus grid-template-rows for the accordion). Enter distance 24px on Y (16px mobile). Fire once at threshold 0.2. Order: eyebrow → heading lines → body → CTA → visual.
- **M1 Headline mask:** `.line{display:block;overflow:clip}`. The inner span rises from translateY(105%) over dur-reveal with ease-out-expo, stagger-text between lines. Lines are split in HTML. Pure CSS, plays on load.
- **M2 Fade-up:** `[data-reveal]`, with an `.in` class added by IntersectionObserver. Children use `style="--i:n"` × stagger-items (max 6).
- **M3 Odometer:** each digit is a 0–9 strip; translateY(−N×0.9em) over dur-count with ease-out-expo, 60ms stagger right to left. Add aria-label with the final value. Real numbers only.
- **M4 Map-pack climb (signature):** a recreated map pack with a search pill "towing near me", 3 competitor rows, and "Your Towing Co." at #7. On view, the client row moves to #1 (dur-count, ease-in-out), its badge counts 7→1, the other rows shift down, then a gold pin lands (dur-slow, ease-snap). Label it "Illustration". Once per page. Under reduced motion, show the final state.
- **M5 Lane line:** a gold dashed line fills with scroll via `animation-timeline: view()` inside `@supports`; otherwise show it fully drawn.
- **M6 Sticky stack:** step cards use `position:sticky; top:120px`. The covered card goes to scale .96 and opacity .6.
- **M7 Marquee:** the track is duplicated and moves translateX(−50%) over 40s, linear, pausing on hover, with a mask-image edge fade. Mark it aria-hidden and add a real list for screen readers. Pause it off-screen. Service types or real cities only; no fake logos.
- **M8 Glow-follow:** on bento cards, a radial-gradient(320px at var(--x) var(--y)) in gold at 12%. Only under `@media (hover:hover)`.
- **M9 Nav:** a floating centred pill (bg-raised at 80%, blur 16px, shadow-nav). Hide on scroll down past 400px, show on scroll up.
- **M10 FAQ:** `<details>`; animate grid-template-rows 0fr→1fr; the plus icon rotates 45°.
- **M11 Marker sweep:** a --highlight bar scales in on X behind 2–4 words, once per section at most.
- Reduced motion: every effect shows its final state; the marquee becomes a wrapped static list.
- Don't: parallax text, scroll-jacking, custom cursors, typewriter effects, autoplay carousels, bouncing icons.

Base JS (about 1.5 KB):
```js
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.2});
document.querySelectorAll('[data-reveal],[data-count],[data-climb],[data-mark]').forEach(el=>io.observe(el));
let y=scrollY;const nav=document.querySelector('[data-nav]');
addEventListener('scroll',()=>{const d=scrollY-y;if(Math.abs(d)>8){nav?.classList.toggle('hide',d>0&&scrollY>400);y=scrollY}},{passive:true});
document.querySelectorAll('[data-glow]').forEach(c=>c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();c.style.setProperty('--x',e.clientX-r.left+'px');c.style.setProperty('--y',e.clientY-r.top+'px')}));
```

## 5. Interaction
- **Primary button:** accent fill, on-accent text, 52px tall, pill, plus a 36px arrow circle. On hover: accent-hover, shadow-glow, and the arrow swaps (out top-right, in bottom-left). Active: scale .98. One per viewport.
- **Magnetic pull:** max 6px, desktop only, not under reduced motion.
- **Secondary button:** 1px border-strong; on hover the border goes to accent and the fill to bg-raised.
- **Text link:** a 1px underline grows from the left.
- **Cards:** hover translateY(−4px) and border-strong. Use one stretched `<a>` per card.
- **Focus:** 2px var(--focus) ring, offset 3px, everywhere. Touch targets ≥ 44px. Skip link first.
- **Mobile menu:** full-screen forest-950 sheet with links at h3 size; supports Esc and locks scroll.
- **Sticky mobile CTA bar:** appears after the hero leaves view.
- **Audit form:**
  - Fields: Business name on Google, City, Email. Visually hidden labels, autocomplete attributes, 52px inputs, 16px text, a single row on desktop that stacks on mobile.
  - Validate on blur; errors in plain words.
  - Submit → "Checking…" → `role=status` success panel. Cloudflare Turnstile.
- Button labels are verb + outcome. Never "Submit" or "Learn more".

## 6. Quality gates (every page)
- Contrast is AA in both themes; focus visible; keyboard works; reduced motion is clean.
- No layout shift from fonts or counters. JS under 15 KB. No external requests except the self-hosted fonts.
- Lighthouse 95+; LCP < 2.0s; CLS < 0.05; INP < 200ms.
- No invented stats, logos, testimonials or results. Placeholders are clearly marked.
