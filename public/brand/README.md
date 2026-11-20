# TowingGrowth logo system: G-Pin

**The mark:** a "G" for Growth whose crossbar is the exact spot a map pin lands on: local search ending at your business. Wordmark: Bricolage Grotesque SemiBold, −0.035em tracking, converted to outlines (no font needed).

## Which file to use
| Need | File |
|---|---|
| Website header (forest bg) | `svg/horizontal/tg-logo-horizontal-on-dark.svg` |
| Light/cream backgrounds, documents, invoices | `svg/horizontal/tg-logo-horizontal-on-light.svg` |
| Square spaces, footer, email signature | `svg/stacked/…` |
| Social profile picture | `png/app-icon/tg-avatar-circle.png` |
| App icon / GBP logo / Fiverr | `png/app-icon/tg-icon-forest.png` |
| One-colour print, embroidery, vinyl | `…-white.svg` / `…-black.svg` |
| Text-only spaces | `svg/wordmark/…` |
| Link previews (OG image) | `/og-default.png` (1200×630) |
| Favicon set | `/favicon.svg`, `/favicon.ico`, `/apple-touch-icon.png`, `/icon-192.png`, `/icon-512.png`, `/icon-maskable-512.png`, `/site.webmanifest` |

## Colours
Forest `#15370D` · Gold `#E5CD82` · Cream `#FFF2B4` · Light-bg gold text `#7A5F14` · Deep ground `#0A1C06`.
On dark: symbol gold, "Towing" cream, "Growth" gold. On light: symbol and "Towing" forest, "Growth" `#7A5F14` (gold fails contrast on light).

## Rules
- **Clear space:** at least the height of the pin head (about ¼ of the symbol height) on every side. The files already include it.
- **Minimum size:** horizontal logo 120px wide, stacked 72px wide, symbol 20px. Below 24px use `favicon.svg` (it has no pin hole).
- Don't recolour outside the palette, add effects (shadow, gradient, glow, outline), stretch, rotate, rearrange the symbol and wordmark, or set the wordmark in another font.
- Don't put the gold version on cream or white. Use the forest version.

## Astro `<head>` snippet
```html
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<meta name="theme-color" content="#15370D">
<meta property="og:image" content="https://towinggrowth.com/og-default.png">
```
