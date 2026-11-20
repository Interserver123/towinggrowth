# Interaction & states

Every interactive element has five states: **default, hover, focus-visible, active, disabled**. Hover is a bonus; focus and active are mandatory. Touch targets are 44×44px minimum.

## Buttons

| Variant | Default | Hover (`dur-fast`, `ease-out-quart`) | Active | Use |
|---|---|---|---|---|
| **Primary** | `accent` fill, `on-accent` text, `radius-pill`, 16px/600, padding 14px 22px, trailing 32px arrow circle in `on-accent` | `accent-hover` fill + `shadow-glow`; arrow ↗ slides out top-right and a new one slides in from bottom-left | scale(0.98) for `dur-instant` | One per viewport: the audit CTA |
| **Secondary** | transparent, `border-strong` 1px, `text` | border → `accent`, fill `bg-raised` | scale(0.98) | "See how towing SEO works" |
| **Text link** | `accent-text`, underline 1px at 0% width | underline grows from the left to 100% (`dur-base`) | — | Inline and card links |

*Ref: the arrow-in-circle button on Marke ("About us ↗") and Fundory ("Get my growth plan ↗"). Our version adds the arrow swap.*

**Magnetic pull (primary CTA, desktop only):** the button moves up to 6px toward the pointer within an 80px radius and springs back on leave (`dur-slow`, `ease-snap`). Skip it under reduced motion and on touch.

## Cards

- **Hover:** lift `translateY(-4px)` (`dur-slow`, `ease-out-expo`), border → `border-strong`, and inner image scale 1.03.
- **Bento cards:** add the gold glow-follow (Motion M8).
- **Whole-card links:** use one `<a>` stretched with `::after{inset:0}` so the card is one tab stop.
- **Featured card** (one per page): `border-strong` at rest and `shadow-glow` on hover. *Ref: Fundory "Most popular" plan.*

## Navigation

- **Desktop:** a floating centred pill (Motion M9). Logo left, 5 links, primary CTA right. The active link gets a `bg-raised` pill behind it that slides between links (`dur-base`).
- **Mobile:** logo plus a menu button. The full-screen sheet on `forest-950` has links at `h3` size, revealed with `stagger-items`. Close with the button, the Esc key, or a link tap. Lock body scroll while open.
- **Sticky mobile CTA bar:** shows after the hero leaves view, at the bottom with safe-area padding: "Free map pack audit" (primary) plus a phone icon button once a number exists.
- Add a skip link as the first focusable element.

## The audit form (hero and /free-audit/)

*Ref: SEOX "Audit your website" input in the hero, a strong idea for an SEO agency.* Ours asks for what a towing owner knows:

1. **Business name** (as it appears on Google)
2. **City**
3. **Email** (and phone, optional)

- Fields: `bg-raised`, 1px `border`, `radius-sm`, height 52px, 16px text (prevents iOS zoom).
- Focus: border → `border-strong` plus a 2px `focus` ring.
- Inline field layout on desktop (one row, button attached); stacked on mobile.
- Validate on blur, never on each keystroke. Errors appear under the field in plain words ("Add your city so we can check the right map pack").
- **Submit:** button text → "Checking…" with a 16px spinner, then a success panel replaces the form: "Got it. Your audit lands in your inbox within 48 hours." Include the next step and a calendar link.
- Spam: Cloudflare Turnstile, invisible mode.

## Toggles & tabs

The pricing or service toggle (*ref: Fundory Monthly/Yearly*) is a `radius-pill` track with a sliding `accent` knob (`dur-slow`, `ease-snap`). Use `role="tablist"` with arrow-key support.

## Feedback timing

| Event | Feedback within |
|---|---|
| Press | 100ms (`dur-instant` scale) |
| Hover | 180ms |
| Open/close | 280ms |
| Network action | Spinner after 300ms; success state replaces it |

## Accessibility

- Focus ring: 2px `focus`, offset 3px, on every focusable element, never removed.
- Accordion via `<details>/<summary>`; menu button with `aria-expanded`; marquee wrapped with `aria-hidden` and a real list next to it for screen readers.
- Links say where they go ("Read the towing SEO guide", not "Click here").
- Colour is never the only signal: errors get an icon plus text.
