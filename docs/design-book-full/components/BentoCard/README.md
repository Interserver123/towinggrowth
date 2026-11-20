# BentoCard
A tile for bento grids: `bg-raised`, `radius-lg`, 1px `border`, 28–32px padding, with a gold glow that follows the pointer (Motion M8) and a mini UI illustration (chart, GBP panel, stars) instead of stock imagery.

- Hover: lift 4px over `dur-slow` (`ease-out-expo`), border to `border-strong`. The featured tile (one per grid) also gets `shadow-glow`.
- The glow is a `radial-gradient` at `--x/--y`, gold at 12%. Desktop only (`@media (hover:hover)`).
- Lead icon: 44px circle, 1px border, 1.5px-stroke line icon in `accent-text`.
- Max 5 tiles per bento; one featured tile spans 2 columns.
