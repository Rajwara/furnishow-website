import { getProduct, productCategories, products, type Product } from "./products";

/**
 * Products in the homepage "Crafted for Modern Living" slideshow, in order: one per category.
 * Swap a slug (the end of the product's URL, /shop/<slug>) to feature a different piece.
 * The card shows its name, category and price, and "View Product" opens its page.
 *
 * Photos: each product shows its room photo, public/images/featured/featured-<slug>.webp
 * (prompts in docs/image-prompts.md). If you feature a new slug, upload a photo with that name.
 */
export const heroFeatured = [
  "arden-contemporary-sofa", // Sofa Sets
  "aurelia-dining-chair", // Dining Chairs
  "luma-curved-arm-chair", // Arm Chairs
  "aveline-panel-bed", // Beds
  "arlo-sculptural-console-table", // Console Tables
  "forma-modular-coffee-table-set", // Coffee Tables
  "luna-sculptural-ottoman-set", // Ottoman / Bench
  "aurelia-radiant-wood-credenza", // Credenza
  "vero-sculptural-end-table", // End Tables
  "orion-luxe-tv-console", // TV Console
  "vela-marble-dining-table", // Dining Tables
  "obsidian-luxe-foyer-table", // Foyer Tables
];

/**
 * Products that take turns after the homepage heading: transparent
 * cut-outs (800x640 WebP) in /public/images/cutouts, one file per product slug.
 */
/** Products without a cut-out (their photos have a different backdrop). */
const noCutout = ["arco-nesting-coffee-table-set", "arco-sculptural-dining-table"];

// Every other product, taking one from each category in turn so the swap keeps changing type.
const byCategory = productCategories.map((c) => products.filter((p) => p.category === c && !noCutout.includes(p.slug)));
export const heroSwapImages = Array.from({ length: Math.max(...byCategory.map((l) => l.length)) }, (_, i) => byCategory.map((l) => l[i]))
  .flat()
  .filter((p): p is Product => !!p)
  .map((p) => `/images/cutouts/${p.slug}.webp`);

/** Room photos for the featured products, in /public/images/featured/ (one per slug). */
export const heroRoomImages: Record<string, string> = Object.fromEntries(
  heroFeatured.map((slug) => [slug, `/images/featured/featured-${slug}.webp`]),
);

/**
 * Where the product sits across each room photo (0 = left edge, 100 = right edge).
 * Phones show only a slice of the photo, so this keeps the furniture in view there.
 */
export const heroRoomFocus: Record<string, number> = {
  "arden-contemporary-sofa": 68,
  "aurelia-dining-chair": 66,
  "luma-curved-arm-chair": 60,
  "aveline-panel-bed": 62,
  "arlo-sculptural-console-table": 72,
  "forma-modular-coffee-table-set": 74,
  "luna-sculptural-ottoman-set": 60,
  "aurelia-radiant-wood-credenza": 62,
  "vero-sculptural-end-table": 70,
  "orion-luxe-tv-console": 50,
  "vela-marble-dining-table": 58,
  "obsidian-luxe-foyer-table": 72,
};

export const heroProducts: (Product & { room?: string; focus?: number })[] = heroFeatured
  .map((slug) => getProduct(slug))
  .filter((p): p is Product => !!p)
  .map((p) => ({ ...p, room: heroRoomImages[p.slug], focus: heroRoomFocus[p.slug] }));
