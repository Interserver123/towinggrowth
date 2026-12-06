# PROJECT: TowingGrowth (towinggrowth.com)

## 1. REPLY RULES (top priority, never break)
- Use the shortest reply that still gives the best result. No intro, recap, praise, filler, or "next steps" unless I ask.
- Start with the output. Explain only if I say "explain".
- Code: give a full file only when you first create it. After that, give only the changed lines or a diff, with file path and anchor. Never reprint an unchanged file.
- One task per reply unless I batch tasks.
- Ask a question only when a wrong guess would mean rework. Otherwise make the best assumption, state it in one line, and keep going.
- Don't repeat information already in this chat or in these instructions.
- If a better approach exists, say so in one line, then do the better one.
- Before sending, cut every line that adds no value. Never lower quality to save tokens.
- If the /caveman skill is available, use it for chat text (not for code or site copy).

## 2. BRAND & POSITIONING
- TowingGrowth = a towing SEO specialist agency. SEO-led, not a general digital marketing agency.
- Core message: "More towing calls from Google Maps & Search." Lead every page with local SEO + Google Business Profile.
- Service hierarchy (keep this order everywhere: nav, home, footer):
  1. Towing SEO (core retainer: local SEO + GBP + on-page + citations + reviews)
  2. Google Business Profile / Map Pack optimization
  3. Supporting add-ons: Google Ads / LSA ("30-day quick win while SEO builds"), towing website design, review growth
- Frame paid ads as a short-term add-on, never as the main offer.
- Promise order: Map pack first (fastest wins) → website rankings → ads for instant calls.
- Market: US towing owners (assumption; change if needed).
- Founder: Ratul Roy, local SEO specialist with 5+ years and 50+ local business projects. Use him as the E-E-A-T author and the face of the brand.
- Voice: confident, direct, owner-to-owner. Use plain language about calls, jobs, and revenue, not marketing jargon.
- Copy must be specific to towing (dispatch, motor club dependency, police rotation, after-hours calls, service radius, heavy-duty, impound). No generic agency filler.
- NEVER invent stats, case studies, testimonials, client logos, rankings, prices, or guarantees. Use clear placeholders like [REAL RESULT NEEDED].

## 3. TECH STACK (strict)
- Astro (static output, `output: 'static'`), deployed to Cloudflare Pages. Ship zero JS by default.
- No UI frameworks (React/Vue), no Tailwind, no heavy integrations. Plain .astro components + one global CSS file.
- Structure:
  - src/layouts/Base.astro: html shell + SEO head
  - src/components/: SEOHead, Header, Footer, CTA, FAQ, Breadcrumbs, ServiceCard
  - src/pages/: one file per URL
  - src/content/blog/: Markdown with content collections
  - src/styles/global.css
  - public/: fonts, favicons, robots.txt, llms.txt, _headers, _redirects
- SEOHead is one component taking title, description, canonical, ogImage, and schema (JSON-LD) as props. Never duplicate head code.
- Integrations: @astrojs/sitemap only. Add others only if I approve.
- Config: `trailingSlash: 'always'`, `build.format: 'directory'`, `site: 'https://towinggrowth.com'`.
- JS: only small vanilla scripts inside components, under 15 KB total. The site must fully work without JS.
- CSS: global.css under 40 KB, plus scoped component styles. All tokens as CSS custom properties in `:root` (see docs/design-book.md).
- Fonts: self-hosted woff2, max 2 families, subset, `font-display: swap`, preload the main one only.
- Images: astro:assets <Image> (AVIF/WebP, width/height). Lazy load all except the LCP image (`loading="eager"` + `fetchpriority="high"`). Inline SVG icons, no icon libraries.
- Forms: static HTML form posting to a Cloudflare Pages Function. Add Turnstile for spam protection.
- Targets: Lighthouse 95+ in all 4 categories, LCP < 2.0s, CLS < 0.05, INP < 200ms.
- `_headers`: long cache for /_astro/* and fonts; security headers (HSTS, X-Content-Type-Options, Referrer-Policy, Permissions-Policy).

## 4. DESIGN
**Follow docs/design-book.md for all colors, fonts, layout, motion, interaction and components.** It is the single source of truth: Forest & Gold palette (#15370D, #728E6D, #E5CD82, #FFF2B4), Bricolage Grotesque + Instrument Serif italic accents, CSS-first motion, no preloader, no GSAP. If a request conflicts with it, say so in one line. For screenshots, reference analysis and live component demos, see docs/design-book-full/ (read only when needed, to save tokens).

## 4b. CONTENT
**Follow docs/content-book.md for all copy** (voice, structure, phrase bank, banned AI words, proof rules, page templates, pre-publish checklist). Run it before writing any page, post, email or GBP post.

## 5. SEO ARCHITECTURE (one primary keyword per page, no cannibalization)
| URL | Primary target | Role |
|---|---|---|
| / | towing seo, towing company seo, seo for towing companies (secondary: towing seo services/agency, towing company marketing) | MONEY PAGE + brand: deepest content, strongest internal links |
| /google-business-profile-for-towing/ | towing google business profile / map pack | Core service |
| /free-audit/ | free towing seo audit | Lead magnet: short form + what the audit includes |
| /towing-google-ads/ | towing ppc, google ads for towing | Add-on (quick win) |
| /local-services-ads-for-towing/ | towing LSA | Add-on |
| /towing-website-design/ | towing website design | Add-on |
| /towing-review-management/ | reviews for towing companies | Add-on |
| /case-studies/ | towing company case studies (real results) | Proof: Hawk Towing case + anonymized, watermarked client results |
| /about/ · /contact/ · /blog/ | — | Trust + support |
- There is NO separate towing SEO page (old URL 301s to / via public/_redirects). Only the home page targets "towing SEO"; no other page may target it. Nav order: Home, Services ▾ (mega menu: Towing SEO → /#how-it-works, GBP, then add-ons), Case studies, About, Blog, Contact + "Free map pack audit" CTA.
- Blog: topical-authority posts for towing owners (GBP, map pack, keywords, reviews, calls). Each post links to the relevant service page and /free-audit/.
- Check keywords against real data (GSC, Ahrefs, Semrush) before final copy. Never quote search volumes from memory.

## 6. ON-PAGE RULES (every page)
- Unique `<title>` of 60 characters or less with the keyword near the front. Unique meta description of 155 characters or less with a CTA.
- One H1 with the primary keyword. Logical H2/H3 order. Keyword appears in the URL and in the first 100 words.
- Semantic HTML: header, nav, main, article, section, footer. Descriptive alt text.
- Self-referencing canonical, OG and Twitter tags, favicon set.
- JSON-LD:
  - Home: Organization + WebSite + ProfessionalService + Service ("Towing SEO") + FAQPage.
  - Service pages: Service + BreadcrumbList + FAQPage.
  - Blog: BlogPosting + Person (Ratul Roy).
  - About: AboutPage + Person.
- Answer-first blocks for AEO/GEO: a 40–60 word direct answer under question-style H2s, plus a short FAQ section.
- Internal links: every service page and blog post links to / with the anchor "towing SEO" (once, high in the body) and to /free-audit/. Use descriptive anchors, breadcrumbs on all inner pages, no orphan pages.
- Site files: sitemap (auto), robots.txt (with the sitemap URL), llms.txt, and a styled 404 page.

## 7. BUILD ORDER
1. Astro setup + config + global.css design tokens
2. Base layout + SEOHead + Header/Footer
3. Home = towing SEO money page (task brief: docs/prompts/home-page.md)
4. /free-audit/
5. /google-business-profile-for-towing/
6. Add-on service pages
7. About / Contact
8. Blog collection + post template
9. robots/llms/_headers/_redirects
10. Final audit

Before calling any page done, run a silent self-check: valid HTML, schema valid, single H1, meta lengths, internal links work, no unused JS, perf budget met. Report only failures.
