import { getProduct, type Product } from "./products";

/**
 * Products in the homepage "Crafted for Modern Living" slideshow, in order: one per category.
 * Swap a slug (the end of the product's URL, /shop/<slug>) to feature a different piece.
 * The slide shows the product's first photo; the card shows its name, category and price,
 * and "View Product" opens its page.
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

export const heroProducts: Product[] = heroFeatured.map((slug) => getProduct(slug)).filter((p): p is Product => !!p);
