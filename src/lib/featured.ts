import { getProduct, productCategories, products, type Product } from "./products";

/**
 * Products in the homepage "Crafted for Modern Living" slideshow, in order: one per category.
 * Swap a slug (the end of the product's URL, /shop/<slug>) to feature a different piece.
 * The card shows its name, category and price, and "View Product" opens its page.
 *
 * Photos: a product with an entry in heroRoomImages shows that room photo; the rest show their
 * first studio photo from the shop. Room images for the remaining products will be designed once
 * the homepage is final (image prompts to follow) — add each one to heroRoomImages when it's ready.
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
 * Products that take turns between the brackets after the homepage heading: transparent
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

/** Room photos (in /public/images) for featured products. Stand-ins for now, from the old slideshow. */
export const heroRoomImages: Record<string, string> = {
  "arden-contemporary-sofa": "/images/hero-2.webp",
  "luma-curved-arm-chair": "/images/hero-4.webp",
  "forma-modular-coffee-table-set": "/images/hero-3.webp",
  "vero-sculptural-end-table": "/images/hero-1.webp",
};

export const heroProducts: (Product & { room?: string })[] = heroFeatured
  .map((slug) => getProduct(slug))
  .filter((p): p is Product => !!p)
  .map((p) => ({ ...p, room: heroRoomImages[p.slug] }));
