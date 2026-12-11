/**
 * Central image map. Drop files into /public/images and set the paths here,
 * e.g. hero: "/images/hero.jpg". Empty strings render a placeholder.
 */
export const images = {
  /**
   * Hero slideshow, in the order they appear. The first shows on load, then
   * each wipes away right-to-left to reveal the next, looping.
   */
  heroSlides: ["/images/hero-1.webp", "/images/hero-2.webp", "/images/hero-3.webp", "/images/hero-4.webp"],
  heroSmall: "/images/hero-small.png",
  spaceLiving: "/images/space-living.webp",
  spaceBedroom: "/images/space-bedroom.webp",
  spaceDining: "/images/space-dining.webp",
  spaceOffice: "/images/space-office.webp",
  spaceStorage: "/images/space-storage.webp",
  story: "/images/story.webp",
  product1: "/images/product-1.webp",
  product2: "/images/product-2.webp",
  product3: "/images/product-3.webp",
  product4: "/images/product-4.webp",
  product5: "/images/product-5.webp",
  product6: "/images/product-6.webp",
  product7: "/images/product-7.webp",
  product8: "/images/product-8.webp",
  collection: "/images/collection.webp",
  cta: "/images/cta.webp",
  avatar1: "/images/avatar-man-3.png",
  avatar2: "/images/avatar-man-2.png",
  avatar3: "/images/avatar-man-4.webp",
};

/** Testimonial portraits, by reviewer name. */
export const reviewerAvatars: Record<string, string> = {
  "Maya Bennett": "/images/avatar-woman-1.webp",
  "Daniel Okafor": "/images/avatar-man-1.png",
  "Sofia Lindqvist": "/images/avatar-woman-2.webp",
};

/** About page images — same rules as above. */
export const aboutImages = {
  hero: "/images/about-hero.webp",
  numbers: "/images/about-numbers.webp",
  step1: "/images/about-step-1.webp",
  step2: "/images/about-step-2.webp",
  step3: "/images/about-step-3.webp",
};
