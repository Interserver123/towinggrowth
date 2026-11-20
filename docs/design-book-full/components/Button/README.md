# Button
Pill buttons: one gold primary per viewport for the audit CTA, an outline secondary, and an underline-grow text link.

- **Primary:** `accent` fill, `on-accent` text, a 36px arrow circle. On hover the fill moves to `accent-hover`, `shadow-glow` appears, and the arrow swaps (out top-right, in bottom-left) over `dur-base` with `ease-out-expo`. On press it scales to 0.98 for `dur-instant`.
- On `cream` sections the same markup turns forest/cream automatically through the semantic tokens.
- **Secondary:** 1px `border-strong`; on hover the border goes to `accent` and the fill to `bg-raised`.
- **Link:** `accent-text` with a 1px underline growing from the left.
- Height 52px (min 44px touch), label is a verb plus outcome. Never "Submit" or "Learn more".
- Optional magnetic pull on desktop: 6px max (see Interaction & states).
