# HeroHeadline
The hero type lockup: an eyebrow, a `display-xl` H1 with one Instrument Serif italic accent phrase, and a `body-l` sub-line, revealed line by line (Motion M1).

- Split lines in the HTML (`.line > span`); no JS splitting library. The text stays crawlable and visible without JS.
- Each line rises from `translateY(105%)` over `dur-reveal`, `ease-out-expo`, with `stagger-text` between lines. The sub-line fades up 300ms later.
- Exactly **one** accent phrase per heading, in `accent-text`, at 1.04em.
- Mobile: H1 is `clamp(44px, 9vw, 96px)`; let lines rewrap naturally (drop the forced line spans below 768px).
