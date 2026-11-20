# Reference analysis

Six reference sites studied on 20 Nov 2026 at a 1440×900 desktop viewport. For each: what we measured, what we **take** (reshaped into Forest & Gold), and what we **avoid**. All screenshots are in the `references/` folder. They are inspiration only: never copy their layouts, copy or imagery.

## The palette
![Colour palette](references/palette.png)

Source: Color Hunt palette #15370D · #728E6D · #E5CD82 · #FFF2B4.
![Color Hunt palette page](references/palette-colorhunt.jpg)

---

## 1. Stuxen (stuxen.webflow.io)
**Measured:** Poppins throughout (H1 42px/600, H2 up to 60px/500); light grey canvas #F5F5F5; 121 Webflow interactions; page height about 10,800px.

![Stuxen hero](references/stuxen-1.jpg)
![Stuxen bento stats with rolling numbers](references/stuxen-2.jpg)
![Stuxen project cards](references/stuxen-3.jpg)

- **Take:** the **boxed panel** (content in a rounded card inset from the page edge), **visible guide lines** in the hero, **rolling odometer numbers** in bento stat cards, and work cards with a clean meta row (name ··· year).
- **Avoid:** the all-caps heavy headline, the purple accent, and generic Poppins.

## 2. Marke (marke-agency.webflow.io)
**Measured:** Inter Tight only, H2 72px/500 with −1.44px tracking (−0.02em); 153 Webflow interactions; page height about 15,300px. The hero failed to paint in our capture twice, so the page is heavy.

![Marke rolling counters and service cards](references/marke-1.jpg)
![Marke floating photo collage around a statement](references/marke-2.jpg)
![Marke full-bleed CEO quote](references/marke-3.jpg)

- **Take:** tight negative tracking on big headings, **digit-roll counters**, a **centred statement surrounded by floating images** (we'll use map-pack UI fragments instead of stock people), and the full-bleed founder quote block.
- **Avoid:** page weight, the stock "smiling laptop" photos, and pastel icon chips.

## 3. Fundory (fundory.webflow.io) · strongest reference
**Measured:** Inter (H1 92px/500, −5.5px tracking ≈ −0.06em) mixed with an italic serif for accent words; dark #141414 ground; 21 marquee elements; 88 interactions.

![Fundory hero: glow, serif accent words, trust pill, logo marquee](references/fundory-1.jpg)
![Fundory bento cards with glow](references/fundory-2.jpg)
![Fundory pricing toggle and featured plan](references/fundory-3.jpg)
![Fundory FAQ](references/fundory-4.jpg)

- **Take:** **sans + italic serif accent words** (our signature type move), the **floating pill nav**, an **avatar trust pill** above the H1, the **logo marquee** (ours shows service types), **glowing bento cards**, the "Most popular" featured card, the pill toggle, and the clean FAQ with arrows.
- **Avoid:** the blue-purple glow (an AI cliché). Ours is a soft gold glow on forest.

## 4. Ritoze (ritoze.webflow.io)
**Measured:** Lora serif headings (H1 80px/700) + Inter body; mint ground #E8F3F1; 71 marquee nodes; page height about 17,000px.

![Ritoze hero with tilted stickers](references/ritoze-1.jpg)
![Ritoze about block](references/ritoze-2.jpg)
![Ritoze sticky tilted service cards](references/ritoze-3.jpg)

- **Take:** **scroll-pinned cards that slide in** (we stack them vertically, without tilt), the bold/regular weight contrast inside one heading, and **one** small rotated stat sticker (max one per page, gold).
- **Avoid:** the cyan buttons, handwritten script, multi-pastel circles, and the overall playfulness.

## 5. Dexon (dexon-nextjs.vercel.app)
**Measured:** Clash Display headings (80px/600) + Kumbh Sans body; Next.js; soft grain/gradient ground.

![Dexon hero: inline pill, avatar stack, rotating badge](references/dexon-1.jpg)
![Dexon service cards](references/dexon-2.jpg)
![Dexon bento with mini UI illustrations](references/dexon-3.jpg)

- **Take:** a **graphic pill inside the headline** (ours: a tiny map-pack chip or a gold pin), the **rotating circular text badge** ("FREE MAP PACK AUDIT · FREE MAP PACK AUDIT ·" around an arrow; rotate slowly, pause on hover), and **mini UI illustrations inside bento cards** (rank chart, review stars, GBP panel), built in HTML/SVG.
- **Avoid:** 3D emoji icons, the yellow/green/purple mix, and lorem-ipsum density.

## 6. SEOX (unifato.com/seox)
**Measured:** Outfit font; **GSAP + ScrollTrigger + AOS (37 elements) + split text (14)**; Swiper; a **preloader still spinning after 4 seconds** in our test.

![SEOX hero with audit input and stats](references/seox-1.jpg)
![SEOX gradient stat cards](references/seox-2.jpg)
![SEOX why-choose-us numbered cards](references/seox-3.jpg)

- **Take:** an **audit input in the hero** (ours asks for business name and city), **big numerals in stat cards**, numbered "why us" cards, and split-text headline reveals (done with CSS, not GSAP).
- **Avoid:** the preloader (it kills LCP), heavy libraries, red/blue gradients, the lime CTA, 3D rocket/target icons, and the screaming stock model.

---

## Synthesis: what makes TowingGrowth different

| Most agency templates | TowingGrowth |
|---|---|
| Blue/purple glow, lime or cyan CTAs | Forest grounds, gold used sparingly |
| Generic "marketing" stock photos | Map packs, GBP panels, real trucks, founder |
| Logo walls (often fake) | Service-type marquee, real proof only |
| GSAP + preloader + 150 interactions | CSS motion + 1.5 KB JS, instant paint |
| Generic digital marketing | One signature: **the climb to #1 on Google Maps** |
