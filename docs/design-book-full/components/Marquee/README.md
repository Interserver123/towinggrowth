# Marquee
A slow, infinite strip of towing service types (or real cities served), separated by gold dots, with every third word in serif italic.

- CSS only: the content is duplicated and the track moves `translateX(-50%)` over 40s, linear. It pauses on hover and fades at the edges with `mask-image`.
- `aria-hidden="true"` on the strip; put the same items in a normal list nearby for screen readers and SEO.
- Never show client logos until they're real and permitted.
- Pause it with IntersectionObserver when off-screen. Under reduced motion it becomes a static wrapped list.
