/**
 * The 6 pieces that rotate in front of "furnishow" on the About page banner.
 * `img` is a transparent cut-out in public/images/about/. The caption shows `label` and links
 * to `href` (the matching shop category). `scale` enlarges long, low pieces so they read as big as the chairs. The "Full collection" card previews the next one.
 */
export const ABOUT_BANNER: { img: string; label: string; href: string; scale?: number }[] = [
  { img: "/images/about/about-banner-1.webp", label: "Arm Chairs", href: "/shop?category=arm-chairs" },
  { img: "/images/about/about-banner-2.webp", label: "Sofa Sets", href: "/shop?category=sofa-sets", scale: 1.35 },
  { img: "/images/about/about-banner-3.webp", label: "Dining Chairs", href: "/shop?category=dining-chairs" },
  { img: "/images/about/about-banner-4.webp", label: "Arm Chairs", href: "/shop?category=arm-chairs" },
  { img: "/images/about/about-banner-5.webp", label: "Credenza", href: "/shop?category=credenza", scale: 1.35 },
  { img: "/images/about/about-banner-6.webp", label: "Ottoman / Bench", href: "/shop?category=ottoman-bench", scale: 1.1 },
];

/** Seconds each piece stays in front before the next one comes in. */
export const ABOUT_BANNER_SECONDS = 4;
