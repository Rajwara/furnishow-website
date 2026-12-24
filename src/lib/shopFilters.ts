import type { Product } from "./products";

/**
 * Shop filters: colour families, each product's colours and the best sellers.
 * Colours were picked from the product photos; edit a product's list to change where it shows.
 */
export const COLORS = [
  { id: "cream", label: "Cream & white", swatch: "#efe9df" },
  { id: "grey", label: "Grey & taupe", swatch: "#9d978f" },
  { id: "tan", label: "Tan & cognac", swatch: "#b0683b" },
  { id: "natural", label: "Natural wood", swatch: "#c9a679" },
  { id: "walnut", label: "Walnut & brown", swatch: "#5e3b26" },
  { id: "black", label: "Black", swatch: "#1d1b1a" },
  { id: "gold", label: "Gold & brass", swatch: "#c2a062" },
  { id: "green", label: "Green", swatch: "#2f5b55" },
  { id: "olive", label: "Olive", swatch: "#8a7d28" },
  { id: "burgundy", label: "Burgundy", swatch: "#6b2232" },
] as const;

export type ColorId = (typeof COLORS)[number]["id"];

export const productColors: Record<string, ColorId[]> = {
  "arden-contemporary-sofa": ["tan"],
  "elara-sculpted-sofa": ["black", "gold"],
  "soren-lounge-sofa": ["cream", "grey"],
  "aurelia-dining-chair": ["cream", "walnut", "gold"],
  "valora-signature-dining-chair": ["cream", "walnut"],
  "celeste-quilted-dining-chair": ["cream", "black", "gold"],
  "luma-curved-arm-chair": ["olive", "gold"],
  "orion-frame-arm-chair": ["cream", "walnut"],
  "nola-contour-arm-chair": ["black", "gold"],
  "aveline-panel-bed": ["cream", "walnut"],
  "valencia-geometric-bed": ["cream", "walnut"],
  "milano-curved-panel-bed": ["cream", "black"],
  "arlo-sculptural-console-table": ["natural"],
  "luna-geometric-console-table": ["black", "gold", "grey"],
  "vela-sculptural-console-table": ["black", "gold"],
  "arco-nesting-coffee-table-set": ["cream", "walnut"],
  "forma-modular-coffee-table-set": ["grey", "gold"],
  "terra-sculptural-coffee-table": ["walnut", "gold"],
  "luna-sculptural-ottoman-set": ["burgundy"],
  "arden-wooden-frame-ottoman-bench": ["cream", "walnut"],
  "verona-modular-ottoman-bench": ["grey", "gold"],
  "aurelia-radiant-wood-credenza": ["walnut"],
  "elara-contemporary-storage-credenza": ["green"],
  "vento-geometric-wood-credenza": ["grey", "gold"],
  "vero-sculptural-end-table": ["gold", "black"],
  "aurelia-round-accent-end-table": ["walnut", "gold"],
  "aurelia-marble-accent-end-table": ["cream", "gold"],
  "orion-luxe-tv-console": ["black", "gold"],
  "nova-rounded-tv-console": ["black", "natural"],
  "axis-contemporary-tv-console": ["cream", "black"],
  "arco-sculptural-dining-table": ["cream", "walnut"],
  "vela-marble-dining-table": ["walnut", "gold"],
  "nocturne-parquet-dining-table": ["black", "gold"],
  "obsidian-luxe-foyer-table": ["black", "gold"],
  "eclipse-noir-foyer-table": ["black", "gold"],
  "obsidian-trio-nesting-foyer-tables": ["black"],
};

/** Best sellers, most popular first. They get a "Best seller" badge and their own filter. */
export const BEST_SELLERS = [
  "arden-contemporary-sofa",
  "aurelia-dining-chair",
  "luma-curved-arm-chair",
  "aveline-panel-bed",
  "vela-marble-dining-table",
  "aurelia-radiant-wood-credenza",
  "forma-modular-coffee-table-set",
  "obsidian-luxe-foyer-table",
];

export const isBestSeller = (p: Product) => BEST_SELLERS.includes(p.slug);
export const colorsOf = (p: Product): ColorId[] => productColors[p.slug] ?? [];
export const priceOf = (p: Product) => p.salePrice ?? p.price ?? 0;
