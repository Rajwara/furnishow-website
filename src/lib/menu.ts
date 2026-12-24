/**
 * Main menu and its mega menus. Shop columns are built from your product categories
 * (src/lib/products.ts); edit the groups, links and featured items here.
 */
import { categorySlug, products } from "./products";
import { categories, latestPosts, posts } from "./posts";
import { images, aboutImages } from "./images";

export type MenuLink = { label: string; href: string; note?: string };

const cat = (c: string, label = c): MenuLink => ({
  label,
  href: `/shop?category=${categorySlug(c)}`,
  note: String(products.filter((p) => p.category === c).length),
});
const firstImage = (c: string) => products.find((p) => p.category === c)?.images[0] ?? "";

/** Shop: categories grouped by room. Hovering a category previews its first product. */
export const shopGroups: { title: string; links: (MenuLink & { image: string })[] }[] = [
  {
    title: "Living Room",
    links: [
      ["Sofa Sets", "Sofas"],
      ["Arm Chairs", "Arm Chairs"],
      ["Coffee Tables", "Coffee Tables"],
      ["End Tables", "End Tables"],
      ["Ottoman / Bench", "Ottomans & Benches"],
      ["TV Console", "TV Consoles"],
    ].map(([c, l]) => ({ ...cat(c, l), image: firstImage(c) })),
  },
  {
    title: "Dining",
    links: [
      ["Dining Tables", "Dining Tables"],
      ["Dining Chairs", "Dining Chairs"],
      ["Credenza", "Credenzas"],
    ].map(([c, l]) => ({ ...cat(c, l), image: firstImage(c) })),
  },
  {
    title: "Bedroom & Entry",
    links: [
      ["Beds", "Beds"],
      ["Console Tables", "Console Tables"],
      ["Foyer Tables", "Foyer Tables"],
    ].map(([c, l]) => ({ ...cat(c, l), image: firstImage(c) })),
  },
];

export const shopQuick: MenuLink[] = [
  { label: "All products", href: "/shop", note: String(products.length) },
  { label: "Biggest savings", href: "/shop?only=sale&sort=price-asc" },
  { label: "Pieces in 3D", href: "/shop?only=3d", note: String(products.filter((p) => p.model).length) },
];

/** The two products shown on the right of the Shop menu. */
export const shopFeatured = ["arden-contemporary-sofa", "luma-curved-arm-chair"].map((s) => products.find((p) => p.slug === s)!);

/** Rooms menu: one photo tile per room. */
export const rooms: (MenuLink & { image: string })[] = [
  { label: "Living Room", note: "Sofas, arm chairs & coffee tables", href: "/shop?category=sofa-sets", image: images.spaceLiving },
  { label: "Bedroom", note: "Upholstered statement beds", href: "/shop?category=beds", image: images.spaceBedroom },
  { label: "Dining", note: "Tables, chairs & credenzas", href: "/shop?category=dining-tables", image: images.spaceDining },
  { label: "Entryway", note: "Console & foyer tables", href: "/shop?category=console-tables", image: images.spaceStorage },
];

export const aboutLinks: MenuLink[] = [
  { label: "Our Story", href: "/about", note: "Sixteen years of slow, careful making" },
  { label: "Our Philosophy", href: "/about#philosophy", note: "Honest materials, real hands" },
  { label: "Our Promise", href: "/about#promise", note: "Buy once, keep for life" },
  { label: "How It's Made", href: "/about#process", note: "Every piece, made by hand" },
  { label: "Contact Us", href: "/contact", note: "Questions, visits and orders" },
];
export const aboutImage = aboutImages.hero;

export const blogLinks: MenuLink[] = [
  { label: "All Articles", href: "/blog", note: String(posts.length) },
  ...categories.map((c) => ({
    label: c,
    href: `/blog?category=${c.toLowerCase().replace(/[^a-z0-9]+/g, "-")}#articles`,
    note: String(latestPosts.filter((p) => p.category === c).length),
  })),
];
export const blogLatest = posts.filter((p) => p.image).slice(0, 2);
