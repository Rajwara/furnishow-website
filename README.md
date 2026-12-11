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
