# Ricardo Vicente — Visual Portfolio

A cinematic portfolio concept for Ricardo Vicente, built with Next.js, TypeScript, CSS and GSAP.

## Creative direction

An editorial visual language built around oversized typography, image-filled letterforms, cinematic pacing and a spiral-led gallery. The first iteration includes:

- Full-screen typographic introduction with scroll-linked camera movement.
- Spiral-inspired selected-work gallery (desktop) with a compact grid on mobile.
- Scroll-driven image portal anchored to the first `E` in VICENTE: a thin opening grows vertically from the letter's stem, then widens horizontally to reveal the next scene.
- Morphing still/motion composition tied to scroll progress.
- About, disciplines and contact sections.
- Responsive navigation and reduced-motion support; the pinned portal sequence is disabled for visitors who prefer reduced motion.

## Tech stack

- Next.js 16.5.3 / React 19
- TypeScript
- GSAP 3.15.1 + ScrollTrigger
- Custom CSS (no utility framework required)

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Before publishing

The photography currently loaded from Unsplash is temporary placeholder imagery for layout and motion studies. Replace every placeholder with photographs / film stills supplied or explicitly authorised by Ricardo. Confirm project names, credits, role descriptions, biography, location and preferred contact details with him before launch.

The biography and professional positioning in this concept are based on the publicly indexed About page at ricardovicente.pt/about. The existing domain and whether it is still controlled by Ricardo should be verified before using it as the final domain.

## Quality checklist

- [ ] Replace temporary image assets with authorised portfolio work.
- [ ] Confirm the final biography, credits and contact details with Ricardo.
- [ ] Add image alt text describing each actual work.
- [ ] Add a consent-based analytics setup only if needed.
- [ ] Run `npm run typecheck`, `npm run lint` and `npm run build`.
- [ ] Test Safari / iOS, Android and reduced-motion preferences.
- [ ] Configure production domain and social preview image.
