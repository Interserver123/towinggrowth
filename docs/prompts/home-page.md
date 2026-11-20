# TASK: Build the TowingGrowth home page (src/pages/index.astro)

Follow CLAUDE.md (stack, SEO, reply rules) and docs/design-book.md (all visual, motion and interaction rules). Shortest replies: create files, give one-line status, report only problems.

## Build order
`src/styles/global.css` (tokens from the design book) → `Base.astro` + `SEOHead.astro` → components → `index.astro` → `src/scripts/motion.js` → self-check.

## Keyword target
The home page IS the towing SEO money page. There is no separate towing SEO page (old URL 301s to / via public/_redirects).
- Primary: towing seo, towing company seo, seo for towing companies
- Secondary: towing seo services/agency, towing company marketing
- Copy length: 1,800–2,500 words, scannable, no invented stats.

## Head
- title: "Towing SEO Agency for Towing Companies | TowingGrowth"
- description: "Towing SEO that gets your trucks into the Google Maps pack. More direct calls, less motor-club dependence. Get a free map pack audit."
- JSON-LD @graph: Organization, WebSite, ProfessionalService (serviceType "Local SEO for towing companies", areaServed "US"), Service (name "Towing SEO", provider → Organization, areaServed "US"), FAQPage (all 8 Q&As).

## Semantic structure and content
`<header>` (nav) → `<main>` (sections below, each an `<section aria-labelledby>`) → `<footer>`. One H1, H2 per section, H3 for cards.

1. **Nav** (forest, M9):
   - Logo "TowingGrowth"
   - Links: Towing SEO (/#how-it-works), Google Business Profile, Services ▾ (Google Ads, LSA, Website Design, Reviews), About, Blog
   - CTA: "Free map pack audit" (/free-audit/)
2. **Hero** (forest, boxed panel, map grid + grain, 7/5 split; M1 + M4):
   - Eyebrow: "Towing SEO agency"
   - H1: "Towing SEO that puts your trucks at the top of <span class=acc>Google Maps</span>"
   - Sub (body-l): "We're a towing SEO agency that works only with towing companies. More direct calls from the map pack, less dependence on motor clubs."
   - CTAs: primary "Get your free map pack audit" → /free-audit/; text link "See how towing SEO works" → /#how-it-works
   - Trust line (small): "Towing-only · Founder-led · [VERIFY CLAIM]"
   - The H1 text is the LCP element. No hero image.
3. **Service-type marquee** (forest, M7): "Light-duty · Heavy-duty · Flatbed · Roadside · Lockouts · Winch-outs · Impound · Accident recovery", with every 3rd word in .acc.
4. **Problem** (cream, centred display-l, max 18ch; M11):
   - H2: "Your trucks are ready. <mark>Your phone stays quiet.</mark>"
   - Body: motor-club rates squeeze margins; after-hours searchers call whoever shows first on Maps; most towing websites and profiles aren't built to win that search.
5. **3-step promise** (forest; M5 + M6):
   - H2: "The order that gets towing companies <span class=acc>calls</span>"
   - Steps (H3 + 1 line each):
     - "01 · Map pack first": GBP optimization for "towing near me".
     - "02 · Website rankings": service and city pages that rank and convert.
     - "03 · Ads for instant calls (optional)": Google Ads/LSA while SEO builds.
4b. **`#what-is-towing-seo`** (forest): H2 "What is towing SEO?" + 40–60 word answer-first paragraph + 2 short paragraphs (map pack vs organic for "towing near me"), then the stranded-driver flow infographic and the relevance/distance/prominence cards.
6. **`#how-it-works`** (forest, boxed panel, bento with 1 featured 8-col tile + 5 tiles; M8; mini UI built in HTML/SVG, not images):
   - H2: "How our towing SEO works"
   - Tiles (H3 + 2–3 sentences each): GBP optimization (featured, mini GBP panel); Service + city pages (service radius); Citations/NAP; Review growth; Technical SEO + speed; Reporting in calls.
6b. **`#timeline`** (cream): H2 "How long does towing SEO take?" Honest answer-first reply (depends on city competition and current profile). Three phases, no promised dates; what speeds it up / slows it down.
6c. **`#seo-vs-ads`** (forest): H2 "Towing SEO vs Google Ads and LSA". 3-row table: speed, cost over time, ownership. Ads framed as a short-term add-on.
7. **Services** (cream, 3 columns; Towing SEO card featured, add-ons smaller):
   - H2: "Services, SEO first"
   - Cards: Towing SEO → /#how-it-works; Google Business Profile → /google-business-profile-for-towing/; Add-ons: Google Ads → /towing-google-ads/, LSA → /local-services-ads-for-towing/, Website design → /towing-website-design/, Reviews → /towing-review-management/
7b. **`#pricing`** (forest): H2 "Towing SEO pricing". What drives price (cities, competition, starting point) + [CONFIRM PRICING] + audit CTA.
8. **`#results` case study** (forest; M3 odometer): REAL data only, Hawk Towing & Auto, Beaumont TX (GSC 204 vs 34 clicks, 14.1K vs 2.79K impressions, 9 keywords #1 organic). Component: src/components/Results.astro. Old placeholder spec below is superseded:
   - H2: "Results we'll publish when they're real"
   - Use [REAL RESULT NEEDED] placeholders styled as dashed-border tiles.
   - NEVER invent numbers, clients or logos.
9. **Why a towing-only specialist** (forest, 2 columns; M2):
   - H2: "Why a <span class=acc>towing-only</span> specialist"
   - 4 numbered points: we know dispatch and motor-club economics; GBP categories and service areas done right for towing; city pages for your real service radius; reporting in calls, not vanity metrics.
10. **Founder** (cream; portrait slot radius-xl with forest grade; M2):
    - H2: "Built by a local SEO specialist"
    - Ratul Roy, Founder: 5+ years in local SEO, 50+ local business projects
    - Quote in h3 with one .acc phrase
    - Link → /about/
    - Person schema
11. **FAQ** (forest, 8-col centred; M10). 8 towing-SEO Q&As with 40–60 word answer-first answers:
    - What is towing SEO?
    - How long does it take?
    - How much does it cost? [CONFIRM PRICING]
    - Map pack vs organic?
    - Do I need a new website?
    - Can you rank me in multiple cities?
    - Does it reduce motor-club dependence?
    - Contracts? [CONFIRM TERMS]
12. **Final CTA** (forest-900 boxed panel inside forest-950):
    - H2 (display-l): "Find out where you rank on <span class=acc>Google Maps</span>"
    - Inline audit form; the lane line leads into the form
    - Success text: "Got it. Your audit lands within 48 hours. [CONFIRM TURNAROUND]"
    - Post to a Cloudflare Pages Function stub `/api/audit` with Turnstile.
13. **Footer** (forest-950):
    - 4 columns: Services, Company, Resources, Contact (hello@towinggrowth.com)
    - Giant "TowingGrowth" wordmark at 12vw in forest-800 (decorative, aria-hidden)
    - Copyright line

Internal linking: the home page is the towing SEO target. Section links use /#how-it-works; footer "Towing SEO" → /. Other pages link to / with the anchor "towing SEO". Every section CTA points to /free-audit/ or a service page.

## Components to create (src/components/)
Nav, MobileCTA, HeroHeadline, MapPackClimb, Marquee, StepStack, BentoCard, ServiceCard, StatTile, FAQ, AuditForm, LaneLine, Footer, Icon (inline SVG set: pin, route, phone, star, search, chart-up, shield, clock, truck, arrow-up-right).

## Done when
The design book's quality gates pass, plus: one H1, all copy in the HTML (crawlable without JS), and every [VERIFY]/[CONFIRM]/[REAL RESULT NEEDED] placeholder listed in your final one-line status.
