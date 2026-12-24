/**
 * The 6 products that rotate in front of "furnishow" on the About page banner.
 * `img` is a transparent cut-out. Stand-ins for now: once your AI images are uploaded to
 * public/images/about/ as about-banner-1 … about-banner-6, change each `img` to that file.
 * `slug` sets the product the caption links to (and the photo in the "Full collection" card).
 */
export const ABOUT_BANNER = [
  { slug: "luma-curved-arm-chair", img: "/images/about/handmade-chair.webp" }, // → about-banner-1
  { slug: "soren-lounge-sofa", img: "/images/cutouts/soren-lounge-sofa.webp" }, // → about-banner-2
  { slug: "valora-signature-dining-chair", img: "/images/cutouts/valora-signature-dining-chair.webp" }, // → about-banner-3
  { slug: "nola-contour-arm-chair", img: "/images/cutouts/nola-contour-arm-chair.webp" }, // → about-banner-4
  { slug: "elara-contemporary-storage-credenza", img: "/images/cutouts/elara-contemporary-storage-credenza.webp" }, // → about-banner-5
  { slug: "luna-sculptural-ottoman-set", img: "/images/cutouts/luna-sculptural-ottoman-set.webp" }, // → about-banner-6
];

/** Seconds each product stays in front before the next one comes in. */
export const ABOUT_BANNER_SECONDS = 4;
