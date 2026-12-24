/**
 * Studio contact details, shown on the Contact page.
 * The contact form and the Custom Furniture quiz send to `email`.
 */
export const CONTACT = {
  name: "Furnishow Studio",
  address: ["Furnishow Studio", "138, CCA, Sector DD, Phase 4", "DHA, Lahore, Pakistan"],
  email: "info@furnishow.com",
  phone: "+92 300 7778889",
  hours: "Monday – Saturday: 10:00 AM to 6:00 PM",
  socials: [
    { label: "Instagram", short: "IG", href: "https://instagram.com" },
    { label: "Pinterest", short: "PN", href: "https://pinterest.com" },
    { label: "LinkedIn", short: "IN", href: "https://linkedin.com" },
    { label: "X", short: "X", href: "https://x.com" },
  ],
};

/** Images on the Contact 2 page. Swap in your AI images (see docs/image-prompts.md). */
export const CONTACT_IMAGES = {
  room: "/images/contact-room.webp", // wide, bright room behind the heading
  chair: "/images/contact-chair-boucle.webp", // transparent cut-out chair in front of the room
  plant: null as string | null, // optional transparent plant beside the form, e.g. "/images/contact-plant.webp"
};
