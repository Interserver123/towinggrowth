# MapPackClimb
The brand's signature visual: a recreated Google map pack where "Your Towing Co." climbs from #7 to #1 and a gold pin lands on it. It's the whole TowingGrowth promise in two seconds.

- Card on `bg-raised`, `radius-xl`, `shadow-card`, with a soft gold radial glow behind it (10% max).
- Trigger once when 30% in view. The client row moves up over `dur-count` with `ease-in-out`, the rank badge counts 7 → 1, competitors shift down one slot, then the pin lands with `ease-snap` over `dur-slow`.
- Reduced motion: render the final state (client at #1, pin visible).
- Build it in HTML/SVG, not as a screenshot (sharper and lighter). On the live site, show real client data only with permission, or label it "Illustration".
- Use once per page: the hero right column or the "Map pack first" step.
