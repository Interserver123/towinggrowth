# StatCounter
A big `numeral` stat whose digits roll like an odometer (Motion M3), in a `bg-raised` tile with a muted label.

- Each digit is a 0–9 strip in an `overflow: clip` window, translated to `-N × 0.9em` over `dur-count` with `ease-out-expo`, staggered 60ms right to left. Symbols (#, %, +) stay static.
- Use `tabular-nums` and set `aria-label` to the final value; screen readers never hear the roll.
- **Only real numbers.** The demo values are process facts, not results; replace them with verified client results or `[REAL RESULT NEEDED]`.
- Reduced motion: show the final number.
