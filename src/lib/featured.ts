import { getProduct, type Product } from "./products";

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
