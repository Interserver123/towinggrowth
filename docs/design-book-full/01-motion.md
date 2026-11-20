# Motion system

Motion has three jobs on TowingGrowth: **reveal hierarchy** (what to read first), **show progress** (a business climbing to #1), and **confirm actions** (hover, press, open). If an animation does none of these, delete it.

## Tokens

| Token | Value | Use |
|---|---|---|
| `dur-instant` | 100ms | Press feedback |
| `dur-fast` | 180ms | Hover colour/border |
| `dur-base` | 280ms | Buttons, nav show/hide, accordion |
| `dur-slow` | 480ms | Card lift, toggles |
| `dur-reveal` | 800ms | Scroll reveals, headline masks |
| `dur-count` | 1600ms | Counters, map-pack climb |
| `ease-out-expo` | cubic-bezier(0.16, 1, 0.3, 1) | **Default** for all enters |
| `ease-out-quart` | cubic-bezier(0.25, 1, 0.5, 1) | Hovers |
| `ease-in-out` | cubic-bezier(0.65, 0, 0.35, 1) | A→B moves (accordion, climb) |
| `ease-snap` | cubic-bezier(0.34, 1.56, 0.64, 1) | Pin landing and toggle knob only |
| `stagger-text` / `stagger-items` | 80ms / 60ms | Sibling delays (max 6 items) |

## Choreography rules

1. **Animate only `transform` and `opacity`** (plus `clip-path` for masks). Never animate width, height, top or margin, except the accordion's `grid-template-rows`.
2. **Enter distance:** 24px on Y (16px on mobile). No X slides, no scale above 1.04, no rotation (except the pin).
3. **Once only.** Reveals fire the first time an element enters (threshold 0.2) and never replay on scroll up.
4. **Hierarchy order:** eyebrow → heading lines → body → CTA → visual, each `stagger-text` apart.
5. **Above the fold paints instantly.** The hero headline mask may play, but text must be in the HTML and visible to crawlers; use CSS only, with no JS dependency for first paint.
6. **One signature per section** (see the Home page blueprint).

## Pattern catalogue

### M1 · Line-mask headline reveal
*Ref: SEOX (GSAP split text, 14 split elements measured).* Each headline line sits in an `overflow: clip` wrapper; the inner span rises from `translateY(105%)` to 0 over `dur-reveal`, `ease-out-expo`, `stagger-text` between lines. Split by line in the HTML (`<span class="line"><span>…</span></span>`), not with a JS library.

```css
.line{display:block;overflow:clip}
.line>span{display:inline-block;transform:translateY(105%);animation:rise var(--dur-reveal) var(--ease-out-expo) forwards}
.line:nth-child(2)>span{animation-delay:var(--stagger-text)}
.line:nth-child(3)>span{animation-delay:calc(var(--stagger-text)*2)}
@keyframes rise{to{transform:none}}
```

### M2 · Fade-up on scroll
The default reveal for sections and cards. Prefer native scroll-driven animation; fall back to a 10-line IntersectionObserver that adds `.in`.

```css
[data-reveal]{opacity:0;transform:translateY(24px);transition:opacity var(--dur-reveal) var(--ease-out-expo),transform var(--dur-reveal) var(--ease-out-expo);transition-delay:calc(var(--i,0)*var(--stagger-items))}
[data-reveal].in{opacity:1;transform:none}
```
`--i` is set inline (`style="--i:2"`) for grid children.

### M3 · Odometer counter
*Ref: Stuxen and Marke (digit columns rolling, visible mid-roll in our screenshots).* Each digit is a vertical strip 0–9; it translates to `-N × 1em` over `dur-count`, `ease-out-expo`, digits staggered 60ms right-to-left. Better than a JS number tick: no layout shift, and it reads as premium. Only show real numbers.

### M4 · Map-pack climb (signature)
The brand's own moment. A recreated Google map pack (3 listings plus a "Your towing company" card) where the client card climbs from position 7 to 1 as it enters view: the rank badge counts down 7→1, the card translates up through the list (`ease-in-out`, `dur-count`), then the gold pin lands on top with `ease-snap`. Use it once, in the hero visual or the "Map pack first" step. It's the whole promise in two seconds.

### M5 · Lane-line progress (signature)
A 2px gold dashed line (dash 24 / gap 16) runs down the left of the 3-step promise and fills as the user scrolls: `animation-timeline: view()` on `stroke-dashoffset` or `scaleY`. Without scroll-driven animation support, show it fully drawn.

### M6 · Sticky stacked steps
*Ref: Ritoze (sticky horizontal tilted service cards).* Ours: the 3-step promise (Map pack → Rankings → Ads) as vertical cards with `position: sticky; top: 120px`, each later card covering the previous one. The card underneath scales to 0.96 and dims to 60% opacity. No tilt (too playful for this brand).

### M7 · Marquee
*Ref: Fundory logo marquee, Ritoze (71 marquee nodes).* A slow, infinite row of **service types** ("Light-duty · Heavy-duty · Flatbed · Roadside · Lockout · Winch-out · Impound") or real cities served. Don't use client logos until they're real. CSS only: duplicate the track, `translateX(-50%)` over 40s linear, pause on hover, edge fade with `mask-image`. Show it as a static wrapped list under reduced motion.

### M8 · Glow-follow cards
*Ref: Fundory bento cards with blue glow.* Ours is gold at 12% opacity: a radial gradient under the cursor (`--x`, `--y` set on `pointermove`, throttled with rAF). Use it only on the bento grid, desktop only (`@media (hover:hover)`).

### M9 · Floating nav
*Ref: Fundory floating pill nav.* The nav is a centred `radius-pill` bar on `bg-raised` at 80% with `backdrop-filter: blur(16px)` and `shadow-nav`. It hides (translateY −120%) on scroll down past 400px and returns on scroll up (`dur-base`, `ease-out-expo`).

### M10 · Accordion (FAQ)
*Ref: Fundory FAQ with arrow icons.* Animate `grid-template-rows: 0fr → 1fr` (`dur-base`, `ease-in-out`); the arrow rotates 45° → 0. Use native `<details>` for accessibility and progressive enhancement.

### M11 · Marker sweep
A `cream-200`/`gold-400` highlight scales in on X from the left behind a key phrase (`dur-slow`, `ease-out-expo`) when the paragraph enters view. Once per section at most.

## The only JS you need (~1.5 KB)

```js
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.2});
document.querySelectorAll('[data-reveal],[data-count],[data-climb],[data-mark]').forEach(el=>io.observe(el));
let y=scrollY;const nav=document.querySelector('[data-nav]');
addEventListener('scroll',()=>{const d=scrollY-y;if(Math.abs(d)>8){nav?.classList.toggle('hide',d>0&&scrollY>400);y=scrollY}},{passive:true});
document.querySelectorAll('[data-glow]').forEach(c=>c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();c.style.setProperty('--x',e.clientX-r.left+'px');c.style.setProperty('--y',e.clientY-r.top+'px')}));
```

## Reduced motion

```css
@media (prefers-reduced-motion: reduce){
  *,*::before,*::after{animation-duration:1ms!important;animation-iteration-count:1!important;transition-duration:1ms!important;scroll-behavior:auto!important}
  [data-reveal]{opacity:1;transform:none}
  .marquee-track{animation:none;flex-wrap:wrap}
}
```
Counters show their final value; the map pack shows the client at #1; the lane line is fully drawn.

## Performance rules

- **No preloader, ever.** SEOX still showed its loading spinner 4 seconds after navigation in our test. That delay lands directly on LCP and on the owner's patience.
- **No GSAP, Lenis or smooth-scroll libraries.** Everything above is CSS plus about 1.5 KB of JS. Native scrolling feels faster on phones.
- Use `will-change` only during an active animation, and remove it after.
- Pause off-screen loops (the marquee) with `animation-play-state` toggled by IntersectionObserver.
- Test on a mid-range Android: 60fps or cut the effect.

## Don't

Parallax on text, scroll-jacking, custom cursors, cursor trails, typewriter effects, bouncing icons, auto-playing carousels, anything that loops in the hero besides the marquee.
