# Furnishow Website

Next.js (App Router) + Tailwind CSS v4 landing page for handcrafted furniture.

```bash
npm install
npm run dev    # http://localhost:3000
```

## Structure
- `src/app/page.tsx` — assembles all homepage sections
- `src/components/*` — one component per section (Hero, BrowseBySpace, Story, Products, Collections, Guarantees, Testimonials, Journal, Cta, Footer)
- `src/app/globals.css` — colour palette & font tokens (Plus Jakarta Sans)

## Adding images
1. Put image files in `public/images/` (e.g. `public/images/hero.jpg`).
2. Set the matching path in `src/lib/images.ts` (e.g. `heroMain: "/images/hero.jpg"`).

Any entry left empty shows a warm placeholder.

## Deploying to Vercel
1. Push this repo to GitHub.
2. In Vercel: **Add New → Project → Import** `furnishow-website`.
3. Vercel auto-detects Next.js — keep the defaults (Build: `npm run build`, Output: `.next`, Install: `npm install`). No environment variables are required.
4. Click **Deploy**. Every push to the production branch redeploys automatically; other branches get preview URLs.

Optional: set `NEXT_PUBLIC_SITE_URL` (e.g. `https://furnishow.com`) once you add a custom domain, so social share links use it.

## Animations
Built with GSAP (ScrollTrigger + SplitText), Lenis smooth scrolling and Three.js. Everything respects the visitor's "reduce motion" setting.

Add motion to any element with a data attribute — no client code needed:

| Attribute | Effect |
| --- | --- |
| `data-reveal` (+ `data-delay="0.3"`) | fade and rise into view |
| `data-stagger` | children appear one after another |
| `data-split` | headline lines slide up from a mask |
| `data-img-reveal` | image unmasks and settles from a zoom |
| `data-parallax="0.15"` | inner image drifts against the scroll |
| `data-count` | number counts up (keeps `+`, `%`, `K`) |
| `data-line` | line draws as its parent scrolls past |

Pill buttons are magnetic automatically. 3D scenes: `src/components/motion/Chair3D.tsx` and `DustField.tsx` (Three.js loads only when they scroll into view). Every page must render `<PageMotion />` once, after its content, so animations start after hydration.
