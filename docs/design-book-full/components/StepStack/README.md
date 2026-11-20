# StepStack
The 3-step promise (Map pack → Rankings → Ads): numbered step cards beside a gold dashed **lane line** that draws as you scroll (Motion M5). On the live site the cards are `position: sticky` and stack on top of each other (Motion M6).

- Lane line: 2px `accent`, dash 14/10. On the site, drive it with `animation-timeline: view()`; without support, show it fully drawn.
- Cards: `bg-raised`, `radius-lg`, eyebrow-style step number in `accent-text`, `h3` title, `text-muted` body.
- Sticky version: `top: 120px`, each later card covers the previous one, and the covered card scales to 0.96 at 60% opacity.
- The demo plays on load; on the site each card reveals as it enters view.
