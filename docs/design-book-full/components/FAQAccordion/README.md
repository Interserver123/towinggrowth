# FAQAccordion
FAQ items built on native `<details>/<summary>`, on `bg-raised` with `radius-lg` borders and a plus icon that rotates to ×.

- Open/close animates `grid-template-rows: 0fr → 1fr` over `dur-base` with `ease-in-out`. The content is in the HTML, so it's crawlable, and it works without JS.
- The open item's border becomes `border-strong`.
- Pair with FAQPage JSON-LD; keep answers 40–60 words for AEO.
- Questions in `h4` style; answers `body` in `text-muted`.
