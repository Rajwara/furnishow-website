/**
 * Home v2 content. Every product comes from src/lib/products.ts (your WooCommerce export);
 * change the picks, text and images here.
 */
import { categorySlug, productCategories, products, type Product } from "@/lib/products";
import { posts } from "@/lib/posts";

export const bySlug = (slug: string) => products.find((p) => p.slug === slug)!;
const inCat = (c: string) => products.filter((p) => p.category === c);
const discount = (p: Product) => (p.price && p.salePrice ? 1 - p.salePrice / p.price : 0);

/** Sale countdown in the black bar at the very top. Set your real sale end date here, or null to hide the clock. */
export const SALE = { label: "Season sale: up to 17% off", ends: "2026-12-31T23:59:59" as string | null };

export const TICKER = ["Handcrafted furniture", "Delivered in 3–6 weeks", "14-day returns", "10-year craftsmanship warranty", `View ${products.filter((p) => p.model).length} pieces in 3D`];

export const HERO = [
  { title: "Built slowly, made to last", image: "/images/hero-4.webp" },
  { title: "Rooms that feel like home", image: "/images/collection.webp" },
  { title: "Comfort, crafted by hand", image: "/images/cta.webp" },
];

export const CAMPAIGN = [
  { title: "Gather around something good", image: "/images/hero-3.webp" },
  { title: "Light, warmth and timber", image: "/images/hero-2.webp" },
  { title: "Pieces you keep for life", image: "/images/about-numbers.webp" },
];

/** Product sliders: each tab is a list of product slugs. */
export const SHOP_MAIN: Record<string, string[]> = {
  "Most loved": [
    "arden-contemporary-sofa",
    "luma-curved-arm-chair",
    "aveline-panel-bed",
    "terra-sculptural-coffee-table",
    "vela-marble-dining-table",
    "orion-frame-arm-chair",
    "luna-geometric-console-table",
  ],
  "Biggest savings": [...products].sort((a, b) => discount(b) - discount(a)).slice(0, 8).map((p) => p.slug),
  "View in 3D": products.filter((p) => p.model).map((p) => p.slug),
};

export const SHOP_SEATING = {
  eye: "Seating for every room",
  tabs: {
    Sofas: inCat("Sofa Sets").map((p) => p.slug),
    "Arm chairs": inCat("Arm Chairs").map((p) => p.slug),
    "Dining chairs": inCat("Dining Chairs").map((p) => p.slug),
    "Ottomans & benches": inCat("Ottoman / Bench").map((p) => p.slug),
  } as Record<string, string[]>,
};

export const BANNERS = [
  { eyebrow: "Living room", title: "Sofas", image: "/images/products/Elara-Sculpted-Sofa.webp", href: "/shop?category=sofa-sets" },
  { eyebrow: "Bedroom", title: "Beds", image: "/images/products/Valencia-Geometric-Bed.webp", href: "/shop?category=beds" },
];

/** One tile per category, using the category's first product photo. */
export const COLLECTIONS = productCategories.map((c) => ({
  title: c,
  image: inCat(c)[0].images[0],
  href: `/shop?category=${categorySlug(c)}`,
}));

/** "Get the look": x and y place each numbered dot on the photo, in percent. */
export const LOOK = {
  image: "/images/cta.webp",
  pins: [
    { product: "verona-modular-ottoman-bench", x: 12, y: 54 },
    { product: "soren-lounge-sofa", x: 47, y: 44 },
    { product: "arco-nesting-coffee-table-set", x: 51, y: 77 },
  ],
};

/** Tall "every angle" cards: a close-up photo with its product. */
export const ANGLES = [
  { product: "arden-contemporary-sofa", image: "/images/products/Arden-Contemporary-Sofa-close-up-1.webp" },
  { product: "celeste-quilted-dining-chair", image: "/images/products/Celeste-Quilted-Dining-Chair-close-up-1.webp" },
  { product: "aveline-panel-bed", image: "/images/products/Aveline-Panel-Bed-close-up.webp" },
  { product: "terra-sculptural-coffee-table", image: "/images/products/Terra-Sculptural-Coffee-Table-close-up.webp" },
  { product: "orion-frame-arm-chair", image: "/images/products/Orion-Frame-Arm-Chair-close-up.webp" },
  { product: "vela-marble-dining-table", image: "/images/products/Vela-Marble-Dining-Table-close-up.webp" },
];

export const ABOUT =
  "We believe a home should be built slowly: from honest materials, by real hands, to last not seasons but generations. Every Furnishow piece is drawn, made and inspected before it reaches your door.";

export const STATS = [
  { n: "16+", h: "Years of craftsmanship", p: "Every joint, seam and finish is worked by a real maker and inspected before it leaves the workshop." },
  { n: String(products.length), h: "Pieces in the collection", p: `Sofas, chairs, beds, tables and storage across ${productCategories.length} categories, with ${products.filter((p) => p.model).length} pieces you can turn around in 3D.` },
  { n: "14", h: "Days to change your mind", p: "Unused pieces can come back within 14 days of delivery, in their original condition and packaging." },
];

export const POSTS = ["cozy-scandinavian-living-room-2026", "inside-the-studio-oak-table", "layering-textures-warm-home"].map(
  (slug) => posts.find((p) => p.slug === slug)!,
);

export const MENU: Record<string, [string, string][]> = {
  Shop: [
    ["All products", "/shop"],
    ["Sofas", "/shop?category=sofa-sets"],
    ["Arm chairs", "/shop?category=arm-chairs"],
    ["Beds", "/shop?category=beds"],
    ["Dining tables", "/shop?category=dining-tables"],
    ["Coffee tables", "/shop?category=coffee-tables"],
  ],
  Collections: COLLECTIONS.map((c) => [c.title, c.href] as [string, string]),
  About: [
    ["Our story", "/about"],
    ["Journal", "/blog"],
    ["Delivery & returns", "#faqs"],
    ["Contact", "#footer"],
  ],
  Blog: [
    ["All articles", "/blog"],
    ...posts.filter((p) => p.image).slice(0, 5).map((p) => [p.title, `/blog/${p.slug}`] as [string, string]),
  ],
};

/** Taken from the delivery and returns text in your WooCommerce products. */
export const FAQ: [string, string][] = [
  ["How long does delivery take?", "Please allow about 3–5 weeks for most pieces, and 4–6 weeks for dining tables, depending on stock and where you are. Delivery is available to selected metropolitan and regional areas."],
  ["Is the piece delivered assembled?", "Large pieces arrive with two-person delivery. Some need minor assembly on arrival, such as attaching the legs of a sofa."],
  ["Can I return something?", "Unused pieces can be returned within 14 days of delivery, in their original condition and packaging. Delivery and return shipping charges are non-refundable."],
  ["Which pieces can't be returned?", "Made-to-order, customised and clearance products are not eligible for change-of-mind returns."],
  ["What if a piece arrives damaged?", "Please inspect your furniture on delivery and report any damage or manufacturing fault within 48 hours, and we'll put it right."],
];
