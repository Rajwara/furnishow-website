/**
 * Blog content. Add, edit or remove posts here — the blog page, post pages
 * and the homepage "Stories & Inspiration" section all read from this list.
 * Set `image` to a file in /public/images (e.g. "/images/blog-nordic.jpg").
 */
export type Category = "Interior Design" | "Care Guides" | "Trends" | "Small Spaces" | "Craft";

export const categories: Category[] = ["Interior Design", "Care Guides", "Trends", "Small Spaces", "Craft"];

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: Category;
  author: string;
  date: string; // ISO date
  readMinutes: number;
  image: string;
  featured?: boolean;
  body: { heading?: string; text: string }[];
};

export const posts: Post[] = [
  {
    slug: "cozy-scandinavian-living-room-2026",
    title: "How To Create a Cozy Scandinavian Living Room in 2026",
    excerpt: "Explore the timeless principles of Nordic design — warmth, simplicity and purposeful furniture that makes a house feel like home.",
    category: "Interior Design",
    author: "Elin Hart",
    date: "2026-09-10",
    readMinutes: 6,
    image: "/images/blog-1.webp",
    featured: true,
    body: [
      { text: "Scandinavian design has never really gone out of style — and in 2026 it feels more relevant than ever. At its heart it is about making a home that is calm, practical and genuinely comfortable to live in." },
      { heading: "Start with light", text: "Nordic interiors are built around daylight. Keep window treatments sheer, choose pale walls with a warm undertone, and use mirrors to bounce light deeper into the room." },
      { heading: "Choose natural materials", text: "Pale oak, ash, linen and wool bring texture without visual noise. Mix two or three timbers at most and let the grain do the decorating." },
      { heading: "Edit, then add warmth", text: "Clear the room of anything you don't love or use, then layer back softness: a deep sofa, a wool throw, a sheepskin on a chair and a few warm lamps at different heights." },
    ],
  },
  {
    slug: "caring-for-premium-furniture",
    title: "Caring for Your Premium Furniture: A Complete Guide",
    excerpt: "Keep your investment looking its best for years with these expert maintenance tips and simple weekly routines.",
    category: "Care Guides",
    author: "Elin Hart",
    date: "2026-09-10",
    readMinutes: 3,
    image: "/images/blog-2.webp",
    body: [
      { text: "Well-made furniture is built to last decades — but a little routine care makes all the difference to how it ages." },
      { heading: "Weekly", text: "Dust timber with a soft, dry cloth in the direction of the grain. Vacuum upholstery with a brush attachment and plump cushions to keep their shape." },
      { heading: "Every few months", text: "Re-oil or wax oiled finishes, rotate seat cushions and check joints and feet for anything that needs tightening." },
      { heading: "Avoid", text: "Direct sunlight, radiators and harsh spray polishes. Blot spills immediately rather than rubbing them in." },
    ],
  },
  {
    slug: "2026-furniture-trends",
    title: "2026 Furniture Trends You Need To Know This Year",
    excerpt: "From curved silhouettes to nature-inspired materials — what is defining modern interiors right now.",
    category: "Trends",
    author: "Arman Reza",
    date: "2026-09-10",
    readMinutes: 5,
    image: "/images/blog-3.webp",
    body: [
      { text: "This year's interiors are softer, warmer and more personal than anything we've seen in a decade." },
      { heading: "Curves everywhere", text: "Rounded sofas, arched shelving and pill-shaped tables soften a room and make it feel more welcoming." },
      { heading: "Warm woods return", text: "Walnut, cherry and smoked oak are replacing the pale, cool finishes of recent years." },
      { heading: "Colour with confidence", text: "Ochre, olive and terracotta are showing up on upholstery and walls — grounded, earthy shades that pair beautifully with timber." },
    ],
  },
  {
    slug: "small-space-big-style",
    title: "Small Space, Big Style: Furnishing Compact Homes",
    excerpt: "Smart layouts and multi-functional pieces that make even the smallest rooms feel open and intentional.",
    category: "Small Spaces",
    author: "James Park",
    date: "2026-09-10",
    readMinutes: 6,
    image: "/images/blog-4.webp",
    body: [
      { text: "A small home doesn't have to feel cramped. The secret is choosing fewer, better pieces and giving each one more than one job." },
      { heading: "Raise furniture off the floor", text: "Leggy sofas, wall-mounted shelving and open bases let light and sightlines travel, making the floor feel bigger." },
      { heading: "Go multi-functional", text: "Extendable tables, storage benches and nesting side tables adapt to the moment and tuck away when you don't need them." },
    ],
  },
  {
    slug: "inside-the-studio-oak-table",
    title: "Inside the Studio: How an Oak Table Is Made",
    excerpt: "A behind-the-scenes look at the 14-day journey from raw sustainable timber to a finished heirloom piece.",
    category: "Craft",
    author: "Arman Reza",
    date: "2026-09-10",
    readMinutes: 7,
    image: "/images/blog-5.webp",
    body: [
      { text: "Every Furnishow table starts as rough-sawn, sustainably harvested oak — and leaves our studio fourteen days later as something we hope will be passed down." },
      { heading: "Days 1–3: Selecting and milling", text: "Boards are chosen by hand for grain and colour, then acclimatised and milled flat and true." },
      { heading: "Days 4–10: Joinery and shaping", text: "Mortise-and-tenon joints are cut and fitted, the top is glued up and edges are shaped by hand." },
      { heading: "Days 11–14: Finishing", text: "Three coats of hardwax oil are applied and buffed, followed by our 40-point quality check." },
    ],
  },
  {
    slug: "layering-textures-warm-home",
    title: "Layering Textures for a Warm, Inviting Home",
    excerpt: "Bouclé, oak, linen and wool — how to combine natural materials for depth and everyday comfort.",
    category: "Interior Design",
    author: "Elin Hart",
    date: "2026-09-10",
    readMinutes: 4,
    image: "/images/blog-6.webp",
    body: [
      { text: "A room can have the perfect layout and still feel flat. Texture is what makes it feel lived-in." },
      { heading: "Mix smooth and rough", text: "Pair a sleek timber sideboard with a nubby bouclé chair, or a linen sofa with a chunky wool rug." },
      { heading: "Stick to a tight palette", text: "When colours are close, textures do the talking — think cream, oat, sand and walnut." },
    ],
  },
  {
    slug: "return-of-warm-minimalism",
    title: "The Return of Warm Minimalism in Modern Homes",
    excerpt: "Why pared-back spaces are getting cosier — and how to get the look without it feeling cold.",
    category: "Trends",
    author: "Sofia Reyes",
    date: "2026-09-10",
    readMinutes: 5,
    image: "",
    body: [
      { text: "Minimalism is softening. Instead of stark white boxes, warm minimalism uses fewer things — but chooses each for its comfort and character." },
      { heading: "Fewer, better pieces", text: "Invest in a handful of beautifully made items rather than filling the room." },
      { heading: "Warm the palette", text: "Swap bright white for chalky neutrals, and introduce timber, clay and linen." },
    ],
  },
  {
    slug: "choosing-the-right-sofa",
    title: "Choosing the Right Sofa: Depth, Fill and Fabric Explained",
    excerpt: "Everything to consider before you commit to the piece you'll sit on every single day.",
    category: "Care Guides",
    author: "James Park",
    date: "2026-08-28",
    readMinutes: 6,
    image: "",
    body: [
      { text: "A sofa is the hardest-working piece in most homes. Getting the fundamentals right means you'll love it for decades." },
      { heading: "Measure twice", text: "Check doorways and stairwells as well as the room itself, and allow at least 45 cm of walking space around it." },
      { heading: "Pick your fill", text: "Feather blends feel relaxed and sink-in; foam wraps hold their shape. Many people prefer a mix of both." },
    ],
  },
  {
    slug: "dining-room-for-long-dinners",
    title: "Designing a Dining Room Made for Long Dinners",
    excerpt: "Comfortable chairs, the right table size and lighting that makes everyone want to stay a little longer.",
    category: "Interior Design",
    author: "Sofia Reyes",
    date: "2026-08-19",
    readMinutes: 5,
    image: "",
    body: [
      { text: "The best dining rooms aren't the most formal — they're the ones where nobody wants to leave the table." },
      { heading: "Size the table right", text: "Allow around 60 cm of table edge per person and at least 90 cm behind each chair." },
      { heading: "Light low and warm", text: "Hang a pendant 75–85 cm above the tabletop and put it on a dimmer." },
    ],
  },
  {
    slug: "why-solid-wood-lasts",
    title: "Why Solid Wood Outlasts Everything Else",
    excerpt: "Veneer, MDF or solid timber? What the difference really means for how long your furniture lasts.",
    category: "Craft",
    author: "Arman Reza",
    date: "2026-08-07",
    readMinutes: 4,
    image: "",
    body: [
      { text: "Not all 'wood' furniture is created equal. Understanding the materials helps you buy pieces that will last." },
      { heading: "Solid timber can be repaired", text: "Scratches and dents can be sanded out and refinished again and again — something veneer and MDF can't offer." },
      { heading: "It ages beautifully", text: "Solid wood develops a patina over time, so it often looks better at twenty years than it did on day one." },
    ],
  },
];

/** Short bios for the "Written by" card on post pages. */
export const authorBios: Record<string, string> = {
  "Elin Hart": "Interior stylist at Furnishow, writing about calm, liveable rooms and the Scandinavian ideas behind them.",
  "Arman Reza": "Our head of design, tracking the materials, colours and shapes that will shape homes in the year ahead.",
  "James Park": "Studio maker and care specialist — he shares how to keep solid wood and natural fabrics looking their best.",
  "Sofia Reyes": "Writes about small homes and big ideas, helping readers make every square metre feel considered.",
};

export const featuredPost = posts.find((p) => p.featured) ?? posts[0];
export const latestPosts = posts.filter((p) => p !== featuredPost);
export const getPost = (slug: string) => posts.find((p) => p.slug === slug);

export function formatDate(iso: string, style: "long" | "short" = "short") {
  const d = new Date(iso + "T00:00:00Z");
  return d.toLocaleDateString("en-US", {
    month: style === "long" ? "long" : "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}
