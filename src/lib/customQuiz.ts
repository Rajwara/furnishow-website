/**
 * The Custom Furniture quiz (/custom-furniture): what each step asks, and what it recommends.
 *
 * Everything after step 1 depends on the piece chosen there: which rooms are recommended,
 * which size and style questions are asked, which materials are offered (and suggested), and the
 * budget ranges. Edit the lists below to change the questions; the form updates itself.
 */

export type PieceId =
  | "sofa"
  | "armchair"
  | "dining-table"
  | "dining-chairs"
  | "bed"
  | "storage"
  | "coffee"
  | "tv"
  | "console"
  | "other";

export type RoomId = "living" | "dining" | "bedroom" | "hallway" | "office" | "other";

/** One question with picture-free answer cards. `recommended` marks the usual choice. */
export type Question = { id: string; label: string; options: string[]; recommended?: string };

export type MaterialGroup = "wood" | "upholstery" | "top" | "metal";

export type Piece = {
  id: PieceId;
  label: string;
  /** Shown under the label on its card. */
  note: string;
  /** Transparent cut-out from /public/images/cutouts. */
  img: string;
  rooms: RoomId[];
  questions: Question[];
  /** Material questions to ask, each with the suggested answer for this piece. */
  materials: Partial<Record<MaterialGroup, string>>;
  /** A typical price for this piece, used to set the budget ranges (Rs). */
  base: number;
  /** "per chair" etc., added to the budget question. */
  budgetNote?: string;
};

const qty = (label = "How many do you need?", recommended = "2"): Question => ({ id: "qty", label, options: ["1", "2", "4", "6", "8+"], recommended });

export const PIECES: Piece[] = [
  {
    id: "sofa",
    label: "Sofa",
    note: "Straight, corner or modular",
    img: "/images/cutouts/arden-contemporary-sofa.webp",
    rooms: ["living"],
    questions: [
      { id: "seats", label: "How many people should it seat?", options: ["2 seats", "3 seats", "4 seats", "Corner / L-shape", "Modular sections"], recommended: "3 seats" },
      { id: "depth", label: "How do you like to sit?", options: ["Upright & supportive", "Classic medium depth", "Deep lounge"], recommended: "Classic medium depth" },
      { id: "arms", label: "Which arm style?", options: ["Slim track arms", "Rounded arms", "Sculpted curve", "No arms"], recommended: "Rounded arms" },
    ],
    materials: { upholstery: "Performance linen", wood: "Natural oak", metal: "None" },
    base: 45000,
  },
  {
    id: "armchair",
    label: "Arm chair",
    note: "Lounge, accent or reading chair",
    img: "/images/cutouts/luma-curved-arm-chair.webp",
    rooms: ["living", "bedroom", "office"],
    questions: [
      qty("How many chairs?", "1"),
      { id: "style", label: "What will you use it for?", options: ["Reading & lounging", "Accent piece", "Swivel chair", "Pair by the fireplace"], recommended: "Reading & lounging" },
      { id: "ottoman", label: "Add a matching ottoman?", options: ["Yes, please", "No, just the chair", "Not sure yet"], recommended: "Not sure yet" },
    ],
    materials: { upholstery: "Bouclé", wood: "Walnut", metal: "Brushed brass" },
    base: 25000,
  },
  {
    id: "dining-table",
    label: "Dining table",
    note: "Solid wood, marble or stone",
    img: "/images/cutouts/vela-marble-dining-table.webp",
    rooms: ["dining", "living"],
    questions: [
      { id: "seats", label: "How many people should it seat?", options: ["4", "6", "8", "10+"], recommended: "6" },
      { id: "shape", label: "Which shape suits your room?", options: ["Rectangle", "Round", "Oval", "Square"], recommended: "Rectangle" },
      { id: "extend", label: "Should it extend for guests?", options: ["Yes, extendable", "No, fixed size"], recommended: "No, fixed size" },
      { id: "chairs", label: "Do you also need chairs?", options: ["Yes, matching chairs", "No, I have chairs"], recommended: "Yes, matching chairs" },
    ],
    materials: { top: "Solid wood", wood: "Walnut", metal: "None" },
    base: 50000,
  },
  {
    id: "dining-chairs",
    label: "Dining chairs",
    note: "Upholstered or solid wood",
    img: "/images/cutouts/aurelia-dining-chair.webp",
    rooms: ["dining"],
    questions: [
      qty("How many chairs?", "6"),
      { id: "arms", label: "Arms or armless?", options: ["Armless", "With arms", "A mix (arms at the ends)"], recommended: "Armless" },
      { id: "seat", label: "Seat type?", options: ["Fully upholstered", "Upholstered seat only", "All solid wood"], recommended: "Upholstered seat only" },
    ],
    materials: { upholstery: "Bouclé", wood: "Natural oak", metal: "Brushed brass" },
    base: 12000,
    budgetNote: "per chair",
  },
  {
    id: "bed",
    label: "Bed",
    note: "Panel, upholstered or storage",
    img: "/images/cutouts/aveline-panel-bed.webp",
    rooms: ["bedroom"],
    questions: [
      { id: "size", label: "What size bed?", options: ["Single", "Double", "Queen", "King", "Super king"], recommended: "King" },
      { id: "headboard", label: "Which headboard?", options: ["Low panel", "Tall channel-tufted", "Wingback", "Solid wood", "No headboard"], recommended: "Tall channel-tufted" },
      { id: "storage", label: "Built-in storage?", options: ["Lift-up storage", "Drawers", "No storage"], recommended: "No storage" },
      { id: "sides", label: "Matching bedside tables?", options: ["Yes, a pair", "No"], recommended: "Yes, a pair" },
    ],
    materials: { upholstery: "Performance linen", wood: "Walnut", metal: "None" },
    base: 50000,
  },
  {
    id: "storage",
    label: "Storage & credenza",
    note: "Sideboards, cabinets, chests",
    img: "/images/cutouts/aurelia-radiant-wood-credenza.webp",
    rooms: ["dining", "living", "hallway", "bedroom"],
    questions: [
      { id: "width", label: "Roughly how wide?", options: ["Up to 120 cm", "120–160 cm", "160–200 cm", "Over 200 cm"], recommended: "160–200 cm" },
      { id: "doors", label: "Doors or drawers?", options: ["Doors", "Drawers", "A mix of both"], recommended: "A mix of both" },
      { id: "front", label: "Front design?", options: ["Plain & minimal", "Fluted / ribbed", "Marquetry pattern", "Cane panels"], recommended: "Fluted / ribbed" },
    ],
    materials: { wood: "Walnut", top: "Solid wood", metal: "Brushed brass" },
    base: 35000,
  },
  {
    id: "coffee",
    label: "Coffee & side tables",
    note: "Single, nesting or sets",
    img: "/images/cutouts/forma-modular-coffee-table-set.webp",
    rooms: ["living"],
    questions: [
      { id: "kind", label: "What are you after?", options: ["One coffee table", "Nesting set", "Side table", "Coffee + side tables"], recommended: "One coffee table" },
      { id: "shape", label: "Which shape?", options: ["Round", "Oval", "Rectangle", "Organic / sculptural"], recommended: "Round" },
      { id: "storage", label: "Any storage?", options: ["Shelf below", "Drawer", "No storage"], recommended: "No storage" },
    ],
    materials: { top: "Travertine", wood: "Natural oak", metal: "None" },
    base: 25000,
  },
  {
    id: "tv",
    label: "TV console",
    note: "Low media units",
    img: "/images/cutouts/orion-luxe-tv-console.webp",
    rooms: ["living", "bedroom"],
    questions: [
      { id: "tv", label: "What size is your TV?", options: ['Under 55"', '55–65"', '65–75"', 'Over 75"'], recommended: '55–65"' },
      { id: "mount", label: "Where does the TV go?", options: ["On the console", "On the wall above it"], recommended: "On the wall above it" },
      { id: "storage", label: "What do you need to hide?", options: ["Consoles & boxes", "Books & decor", "Cables only"], recommended: "Consoles & boxes" },
    ],
    materials: { wood: "Walnut", top: "Solid wood", metal: "Brushed brass" },
    base: 35000,
  },
  {
    id: "console",
    label: "Console & foyer table",
    note: "Hallways and entrances",
    img: "/images/cutouts/arlo-sculptural-console-table.webp",
    rooms: ["hallway", "living"],
    questions: [
      { id: "kind", label: "Which type?", options: ["Slim console (against a wall)", "Round foyer table (centre of a room)"], recommended: "Slim console (against a wall)" },
      { id: "width", label: "Roughly how wide?", options: ["Up to 100 cm", "100–140 cm", "Over 140 cm"], recommended: "100–140 cm" },
      { id: "storage", label: "Any storage?", options: ["Drawers", "Shelf below", "No storage"], recommended: "No storage" },
    ],
    materials: { top: "Marble", wood: "Natural oak", metal: "Brushed brass" },
    base: 25000,
  },
  {
    id: "other",
    label: "Something else",
    note: "Tell us your idea",
    img: "/images/cutouts/luna-sculptural-ottoman-set.webp",
    rooms: [],
    questions: [],
    materials: { wood: "Natural oak" },
    base: 25000,
  },
];

export const ROOMS: { id: RoomId; label: string }[] = [
  { id: "living", label: "Living room" },
  { id: "dining", label: "Dining room" },
  { id: "bedroom", label: "Bedroom" },
  { id: "hallway", label: "Hallway / entrance" },
  { id: "office", label: "Home office" },
  { id: "other", label: "Somewhere else" },
];

export const MATERIALS: Record<MaterialGroup, { label: string; options: { name: string; swatch: string }[] }> = {
  wood: {
    label: "Wood finish",
    options: [
      { name: "Natural oak", swatch: "#c9a679" },
      { name: "Walnut", swatch: "#6b4630" },
      { name: "Smoked oak", swatch: "#8a6a4e" },
      { name: "Black ash", swatch: "#2a2522" },
      { name: "Painted", swatch: "#e8e2d8" },
    ],
  },
  upholstery: {
    label: "Upholstery",
    options: [
      { name: "Performance linen", swatch: "#d9cfbf" },
      { name: "Bouclé", swatch: "#efe8dc" },
      { name: "Velvet", swatch: "#7a3b45" },
      { name: "Leather", swatch: "#9a5a32" },
      { name: "Wool", swatch: "#a59a8a" },
    ],
  },
  top: {
    label: "Top surface",
    options: [
      { name: "Solid wood", swatch: "#a0764f" },
      { name: "Marble", swatch: "#e6e1da" },
      { name: "Travertine", swatch: "#d8c4a6" },
      { name: "Smoked glass", swatch: "#4a4744" },
      { name: "Ceramic", swatch: "#bdb2a4" },
    ],
  },
  metal: {
    label: "Metal accents",
    options: [
      { name: "Brushed brass", swatch: "#c2a062" },
      { name: "Black steel", swatch: "#1f1f1f" },
      { name: "Bronze", swatch: "#6e5235" },
      { name: "None", swatch: "transparent" },
    ],
  },
};

/** The answer that lets the studio choose. Offered in every material question. */
export const ADVISE = "Advise me";

const rs = (n: number) => `Rs ${(Math.round(n / 1000) * 1000).toLocaleString("en-US")}`;

/** Four budget bands around the piece's typical price; the second is the usual one. */
export function budgets(piece: Piece) {
  const b = piece.base;
  return {
    options: [`Under ${rs(b)}`, `${rs(b)} – ${rs(b * 1.6)}`, `${rs(b * 1.6)} – ${rs(b * 2.5)}`, `Over ${rs(b * 2.5)}`],
    recommended: `${rs(b)} – ${rs(b * 1.6)}`,
  };
}

export const TIMELINES = ["As soon as possible", "Within 3 months", "3–6 months", "Just exploring ideas"];

export const STEPS = ["Piece", "Room", "Details", "Materials", "Budget", "Your details"] as const;

/** Short names for the answers in the "Your brief" summary and the email. */
export const SHORT: Record<string, string> = {
  seats: "Seats", depth: "Seating", arms: "Arms", qty: "Quantity", style: "Use", ottoman: "Ottoman",
  shape: "Shape", extend: "Extending", chairs: "Chairs", seat: "Seat", size: "Size", headboard: "Headboard",
  storage: "Storage", sides: "Bedside tables", width: "Width", doors: "Doors / drawers", front: "Front",
  kind: "Type", tv: "TV size", mount: "TV position",
};
