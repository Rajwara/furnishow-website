/**
 * Product catalogue, converted from the WooCommerce export (wc-product-export-22-12-2026.csv).
 * Images live in /public/images/products and 3D models in /public/models.
 * Edit, add or remove products here: the shop, product pages and homepage all read this list.
 */
export const CURRENCY = "Rs"; // shown before every price

export type ProductDetails = { description: string[]; dimensions: string[]; material: string[]; delivery: string[] };

export type Product = {
  id: number;
  sku: string;
  slug: string;
  name: string;
  category: string;
  price: number | null; // regular price
  salePrice: number | null; // shown instead of price when set
  inStock: boolean;
  featured: boolean;
  summary: string;
  tags: string[];
  images: string[];
  model: string | null; // .glb 3D model, if the product has one
  details: ProductDetails;
};

export const productCategories = [
  "Sofa Sets",
  "Dining Chairs",
  "Arm Chairs",
  "Beds",
  "Console Tables",
  "Coffee Tables",
  "Ottoman / Bench",
  "Credenza",
  "End Tables",
  "TV Console",
  "Dining Tables",
  "Foyer Tables"
] as const;

export const products: Product[] = [
  {
    "id": 3404,
    "sku": "SS-01",
    "slug": "arden-contemporary-sofa",
    "name": "Arden Contemporary Sofa",
    "category": "Sofa Sets",
    "price": 55000,
    "salePrice": 47000,
    "inStock": true,
    "featured": false,
    "summary": "The Arden Contemporary Sofa pairs a warm, inviting profile with clean modern detailing. Its generously cushioned seat and backrest are framed by softly rounded arms, while slim elevated legs and contrasting side panels give the design a lighter, more refined presence. A sophisticated choice for modern living rooms, lounges and thoughtfully styled interiors.",
    "tags": [
      "Contemporary Furniture",
      "Contemporary Sofa",
      "Living Room Furniture",
      "Modern Sofa",
      "Sofa Set",
      "Statement Sofa",
      "Tan Sofa",
      "Upholstered Sofa"
    ],
    "images": [
      "/images/products/Arden-Contemporary-Sofa-2.webp",
      "/images/products/Arden-Contemporary-Sofa-close-up-1.webp",
      "/images/products/Arden-Contemporary-Sofa-side-1.webp",
      "/images/products/Arden-Contemporary-Sofa-back-1.webp"
    ],
    "model": "/models/Arden-Contemporary-Sofa.glb",
    "details": {
      "description": [
        "The Arden Contemporary Sofa combines a clean, modern silhouette with generous comfort. Softly structured cushions, balanced proportions and refined detailing give the sofa a relaxed yet sophisticated character suited to contemporary living spaces.",
        "Designed for everyday lounging and entertaining, Arden offers supportive seating while maintaining a streamlined appearance that works beautifully in both minimalist and layered interiors."
      ],
      "dimensions": [
        "Overall: 230 cm W × 95 cm D × 78 cm H",
        "Seat Height: 44 cm",
        "Seat Depth: 60 cm",
        "Arm Height: 62 cm",
        "Seating Capacity: 3 people",
        "Product Weight: Approx. 68 kg",
        "Dimensions are approximate and may vary slightly between pieces."
      ],
      "material": [
        "Frame: Solid timber and engineered hardwood",
        "Upholstery: Premium woven polyester blend",
        "Seat Filling: High-density foam with fibre wrap",
        "Back Cushions: Soft fibre-filled cushioning",
        "Legs: Solid timber",
        "Leg Finish: Dark walnut",
        "Upholstery Finish: Soft textured weave with a matte appearance",
        "Minor variations in fabric texture and tone may occur between production batches."
      ],
      "delivery": [
        "Delivery:",
        "Standard furniture delivery is available to selected metropolitan and regional locations. Please allow approximately 3–5 weeks for delivery, depending on stock availability and destination.",
        "Due to the size of the sofa, two-person delivery may be required. Minimal assembly, such as attaching the legs, may be necessary.",
        "Returns:",
        "Eligible unused items may be returned within 14 days of delivery, provided they remain in their original condition and packaging.",
        "Delivery and return shipping charges are non-refundable. Made-to-order, customised and clearance items are excluded from change-of-mind returns.",
        "Please inspect the sofa upon delivery and report any damage or manufacturing faults within 48 hours."
      ]
    }
  },
  {
    "id": 3405,
    "sku": "SS-02",
    "slug": "elara-sculpted-sofa",
    "name": "Elara Sculpted Sofa",
    "category": "Sofa Sets",
    "price": 60000,
    "salePrice": 51000,
    "inStock": true,
    "featured": false,
    "summary": "The Elara Sculpted Sofa makes a bold statement through its fluid silhouette and generously rounded form. The sweeping seat flows naturally into curved wraparound sides, creating a soft architectural profile, while the slim metallic-tone base adds an elegant finishing detail. Designed for contemporary living spaces, its distinctive shape brings a refined, gallery-inspired presence to the room.",
    "tags": [
      "Contemporary Sofa",
      "Curved Sofa",
      "Living Room Furniture",
      "Modern Sofa",
      "Sculptural Sofa",
      "Sofa Set",
      "Statement Furniture",
      "Upholstered Sofa"
    ],
    "images": [
      "/images/products/Elara-Sculpted-Sofa.webp",
      "/images/products/Elara-Sculpted-Sofa-front-1.webp",
      "/images/products/Elara-Sculpted-Sofa-close-up-1.webp",
      "/images/products/Elara-Sculpted-Sofa-side-1.webp"
    ],
    "model": null,
    "details": {
      "description": [
        "The Elara Sculpted Sofa combines soft, organic curves with a refined contemporary silhouette. Its rounded form and generously cushioned profile create a relaxed, inviting presence while maintaining a clean, sculptural look.",
        "Designed for modern living spaces, Elara offers comfortable everyday seating with a statement shape that works well in both minimalist and more expressive interiors."
      ],
      "dimensions": [
        "Overall: 240 cm W × 100 cm D × 76 cm H",
        "Seat Height: 43 cm",
        "Seat Depth: 62 cm",
        "Arm Height: 61 cm",
        "Seating Capacity: 3 people",
        "Product Weight: Approx. 72 kg"
      ],
      "material": [
        "Frame: Solid timber and engineered hardwood",
        "Upholstery: Premium textured fabric blend",
        "Seat Filling: High-density foam with soft fibre wrap",
        "Back Cushions: Fibre and foam blend",
        "Base: Concealed timber support frame",
        "Finish: Soft-touch textured upholstery with a matte appearance",
        "Minor variations in fabric texture and tone may occur between production batches."
      ],
      "delivery": [
        "Delivery:",
        "Standard furniture delivery is available to selected metropolitan and regional locations. Please allow approximately 3–5 weeks for delivery, depending on stock availability and destination.",
        "Due to the size of the sofa, two-person delivery may be required. Minimal assembly may be necessary on arrival.",
        "Returns:",
        "Eligible unused items may be returned within 14 days of delivery, provided they are in their original condition and packaging.",
        "Delivery and return shipping charges are non-refundable. Made-to-order, customised and clearance products are excluded from change-of-mind returns.",
        "Please inspect the sofa upon delivery and report any damage or manufacturing faults within 48 hours."
      ]
    }
  },
  {
    "id": 3406,
    "sku": "SS-03",
    "slug": "soren-lounge-sofa",
    "name": "Soren Lounge Sofa",
    "category": "Sofa Sets",
    "price": 65000,
    "salePrice": 55000,
    "inStock": true,
    "featured": false,
    "summary": "The Soren Lounge Sofa is defined by its low-profile silhouette, generous proportions and layered cushion arrangement. Broad seating creates an inviting, relaxed feel, while the structured outer frame gives the design a clean architectural edge. Its understated contemporary character makes it a versatile centrepiece for spacious living rooms, lounges and modern interiors.",
    "tags": [
      "Contemporary Sofa",
      "Living Room Furniture",
      "Lounge Sofa",
      "Low Profile Sofa",
      "Modern Furniture",
      "Modern Sofa",
      "Sofa Set",
      "Upholstered Sofa",
      "Wide Sofa"
    ],
    "images": [
      "/images/products/Soren-Lounge-Sofa-front-1.webp",
      "/images/products/Soren-Lounge-Sofa-close-up-1.webp",
      "/images/products/Soren-Lounge-Sofa-side-1.webp",
      "/images/products/Soren-Lounge-Sofa-back-1.webp"
    ],
    "model": null,
    "details": {
      "description": [],
      "dimensions": [],
      "material": [],
      "delivery": []
    }
  },
  {
    "id": 3407,
    "sku": "DC-01",
    "slug": "aurelia-dining-chair",
    "name": "Aurelia Dining Chair",
    "category": "Dining Chairs",
    "price": 16000,
    "salePrice": 13500,
    "inStock": true,
    "featured": false,
    "summary": "The Aurelia Dining Chair combines a sleek upholstered seat with a sculpted high-back profile for a refined contemporary look. Its warm wood-look frame is complemented by subtle metallic-tone accents, creating an elegant contrast that adds character without overwhelming the space. A sophisticated seating choice for modern dining rooms and statement interiors.",
    "tags": [
      "Contemporary Dining Chair",
      "Dining Chair",
      "Elegant Dining Furniture",
      "High Back Chair",
      "Modern Dining Chair",
      "Modern Furniture",
      "Upholstered Chair",
      "Wood Look Chair"
    ],
    "images": [
      "/images/products/Aurelia-Dining-Chair-front-1.webp",
      "/images/products/Aurelia-Dining-Chair-back-1.webp",
      "/images/products/Aurelia-Dining-Chair-side-1.webp",
      "/images/products/Aurelia-Dining-Chair-close-up-1.webp"
    ],
    "model": null,
    "details": {
      "description": [],
      "dimensions": [],
      "material": [],
      "delivery": []
    }
  },
  {
    "id": 3408,
    "sku": "DC-02",
    "slug": "valora-signature-dining-chair",
    "name": "Valora Signature Dining Chair",
    "category": "Dining Chairs",
    "price": 18000,
    "salePrice": 15000,
    "inStock": true,
    "featured": false,
    "summary": "The Valora Signature Dining Chair blends graceful curves with distinctive detailing for an elevated dining aesthetic. Its upholstered seat and sweeping back profile are framed by a smooth contrasting outer shell, while metallic-tone accents at the back and leg tips add a refined finishing touch. Designed to bring a sophisticated presence to contemporary and elegant dining spaces.",
    "tags": [
      "Contemporary Dining Chair",
      "Dining Chair",
      "Elegant Dining Furniture",
      "High Back Chair",
      "Luxury Dining Chair",
      "Modern Dining Furniture",
      "Statement Chair",
      "Upholstered Chair"
    ],
    "images": [
      "/images/products/Valora-Signature-Dining-Chair-front-1.webp",
      "/images/products/Valora-Signature-Dining-Chair-side-1.webp",
      "/images/products/Valora-Signature-Dining-Chair-side-2.webp",
      "/images/products/Valora-Signature-Dining-Chair-back-1.webp"
    ],
    "model": null,
    "details": {
      "description": [],
      "dimensions": [],
      "material": [],
      "delivery": []
    }
  },
  {
    "id": 3409,
    "sku": "DC-03",
    "slug": "celeste-quilted-dining-chair",
    "name": "Celeste Quilted Dining Chair",
    "category": "Dining Chairs",
    "price": 15000,
    "salePrice": 12500,
    "inStock": true,
    "featured": false,
    "summary": "The Celeste Quilted Dining Chair brings an elegant, tailored character to the dining space. Its high-back silhouette flows into gently curved sides, while diamond-pattern stitching and subtle metallic-tone detailing add visual distinction. The cushioned seat and slender contrasting legs complete its polished profile, making it a refined choice for contemporary and sophisticated dining interiors.",
    "tags": [
      "Contemporary Chair",
      "Dining Chair",
      "Elegant Dining Furniture",
      "High Back Chair",
      "Modern Dining Chair",
      "Quilted Dining Chair",
      "Statement Chair",
      "Upholstered Dining Chair"
    ],
    "images": [
      "/images/products/Celeste-Quilted-Dining-Chair-front-1.webp",
      "/images/products/Celeste-Quilted-Dining-Chair-back-1.webp",
      "/images/products/Celeste-Quilted-Dining-Chair-close-up-1.webp",
      "/images/products/Celeste-Quilted-Dining-Chair-side-1.webp"
    ],
    "model": null,
    "details": {
      "description": [],
      "dimensions": [],
      "material": [],
      "delivery": []
    }
  },
  {
    "id": 3410,
    "sku": "AC-01",
    "slug": "luma-curved-arm-chair",
    "name": "Luma Curved Arm Chair",
    "category": "Arm Chairs",
    "price": 32000,
    "salePrice": 27000,
    "inStock": true,
    "featured": false,
    "summary": "The Luma Curved Arm Chair features a sculptural wraparound silhouette designed to create an inviting and contemporary presence. Its rounded seat and sweeping arms form a smooth, cohesive profile, while the slender metallic-tone frame introduces a refined contrast beneath the upholstered body. An elegant accent piece for living rooms, lounges, bedrooms and modern interior settings.",
    "tags": [
      "Accent Chair",
      "Arm Chair",
      "Contemporary Chair",
      "Curved Arm Chair",
      "Living Room Chair",
      "Lounge Chair",
      "Modern Furniture",
      "Sculptural Seating",
      "Upholstered Chair"
    ],
    "images": [
      "/images/products/Luma-Curved-Arm-Chair.webp",
      "/images/products/Luma-Curved-Arm-Chair-front.webp",
      "/images/products/Luma-Curved-Arm-Chair-close-up.webp",
      "/images/products/Luma-Curved-Arm-Chair-side.webp"
    ],
    "model": "/models/AC-01_Luma_web_final_v7.glb",
    "details": {
      "description": [],
      "dimensions": [],
      "material": [],
      "delivery": []
    }
  },
  {
    "id": 3411,
    "sku": "AC-02",
    "slug": "orion-frame-arm-chair",
    "name": "Orion Frame Arm Chair",
    "category": "Arm Chairs",
    "price": 35000,
    "salePrice": 29500,
    "inStock": true,
    "featured": false,
    "summary": "The Orion Frame Arm Chair balances a bold upholstered form with crisp architectural detailing. Its curved back and structured arms create an inviting silhouette, while the exposed metallic-tone frame wraps around the sides to add contrast and definition. A distinctive accent chair suited to contemporary living rooms, lounges and sophisticated interior settings.",
    "tags": [
      "Accent Chair",
      "Arm Chair",
      "Contemporary Arm Chair",
      "Curved Back Chair",
      "Lounge Chair",
      "Metal Frame Chair",
      "Modern Furniture",
      "Statement Chair",
      "Upholstered Chair"
    ],
    "images": [
      "/images/products/Orion-Frame-Arm-Chair.webp",
      "/images/products/Orion-Frame-Arm-Chair-front.webp",
      "/images/products/Orion-Frame-Arm-Chair-back.webp",
      "/images/products/Orion-Frame-Arm-Chair-close-up.webp"
    ],
    "model": "/models/Orion-Frame-Arm-Chair.glb",
    "details": {
      "description": [],
      "dimensions": [],
      "material": [],
      "delivery": []
    }
  },
  {
    "id": 3412,
    "sku": "AC-03",
    "slug": "nola-contour-arm-chair",
    "name": "Nola Contour Arm Chair",
    "category": "Arm Chairs",
    "price": 30000,
    "salePrice": 25500,
    "inStock": true,
    "featured": false,
    "summary": "The Nola Contour Arm Chair combines a softly curved inner seat with a contrasting sculpted outer shell for a clean, contemporary expression. Its flowing back and integrated arms create an inviting profile, while the slim tapered legs keep the overall form visually light. A versatile statement chair for modern living rooms, lounges, bedrooms and refined interior spaces.",
    "tags": [
      "Accent Chair",
      "Arm Chair",
      "Contemporary Chair",
      "Contour Arm Chair",
      "Curved Chair",
      "Lounge Chair",
      "Modern Furniture",
      "Statement Seating",
      "Upholstered Chair"
    ],
    "images": [
      "/images/products/Nola-Contour-Arm-Chair.webp",
      "/images/products/Nola-Contour-Arm-Chair-side.webp",
      "/images/products/Nola-Contour-Arm-Chair-close-up.webp",
      "/images/products/Nola-Contour-Arm-Chair-front.webp"
    ],
    "model": null,
    "details": {
      "description": [],
      "dimensions": [],
      "material": [],
      "delivery": []
    }
  },
  {
    "id": 3413,
    "sku": "BD-01",
    "slug": "aveline-panel-bed",
    "name": "Aveline Panel Bed",
    "category": "Beds",
    "price": 62000,
    "salePrice": 53000,
    "inStock": true,
    "featured": false,
    "summary": "The Aveline Panel Bed creates a refined bedroom focal point with its expansive upholstered headboard and clean architectural proportions. Vertical channel detailing adds depth and rhythm to the soft profile, while integrated bedside units extend the composition for a cohesive, contemporary look. A sophisticated design suited to calm, modern and elegantly styled bedrooms.",
    "tags": [
      "Bed",
      "Bedroom Furniture",
      "Channel Headboard",
      "Contemporary Bed",
      "Modern Bed",
      "Modern Bedroom",
      "Panel Bed",
      "Statement Headboard",
      "Upholstered Bed"
    ],
    "images": [
      "/images/products/Aveline-Panel-Bed.webp",
      "/images/products/Aveline-Panel-Bed-close-up-2.webp",
      "/images/products/Aveline-Panel-Bed-close-up.webp",
      "/images/products/Aveline-Panel-Bed-side.webp"
    ],
    "model": null,
    "details": {
      "description": [],
      "dimensions": [],
      "material": [],
      "delivery": []
    }
  },
  {
    "id": 3414,
    "sku": "BD-02",
    "slug": "valencia-geometric-bed",
    "name": "Valencia Geometric Bed",
    "category": "Beds",
    "price": 68000,
    "salePrice": 58000,
    "inStock": true,
    "featured": false,
    "summary": "The Valencia Geometric Bed makes a striking statement with its oversized upholstered headboard and distinctive faceted panel design. The geometric detailing creates depth and visual interest, while the soft neutral upholstery and subtle metallic accents give the piece a refined contemporary character. Designed as a luxurious focal point for sophisticated modern bedrooms.",
    "tags": [
      "Bed",
      "Bedroom Furniture",
      "Contemporary Bedroom",
      "Geometric Bed",
      "Geometric Headboard",
      "Luxury Bed",
      "Modern Bed",
      "Statement Headboard",
      "Upholstered Bed"
    ],
    "images": [
      "/images/products/Valencia-Geometric-Bed.webp",
      "/images/products/Valencia-Geometric-front.webp",
      "/images/products/Valencia-Geometric-side.webp",
      "/images/products/Valencia-Geometric-side-2.webp"
    ],
    "model": null,
    "details": {
      "description": [],
      "dimensions": [],
      "material": [],
      "delivery": []
    }
  },
  {
    "id": 3415,
    "sku": "BD-03",
    "slug": "milano-curved-panel-bed",
    "name": "Milano Curved Panel Bed",
    "category": "Beds",
    "price": 65000,
    "salePrice": 55000,
    "inStock": true,
    "featured": false,
    "summary": "The Milano Curved Panel Bed brings a soft, contemporary presence to the bedroom with its generously proportioned split-panel headboard and rounded edges. Textured ivory upholstery creates a warm, inviting finish, while the subtle central metallic detailing adds a refined accent. Its low-profile upholstered base and clean silhouette make it ideal for modern luxury interiors.",
    "tags": [
      "Bed",
      "Bedroom Furniture",
      "Contemporary Bed",
      "Curved Headboard",
      "Ivory Bed",
      "Low Profile Bed",
      "Luxury Bed",
      "Modern Bed",
      "Panel Headboard",
      "Upholstered Bed"
    ],
    "images": [
      "/images/products/Milano-Curved-Panel-Bed.webp",
      "/images/products/Milano-Curved-Panel-Bed-front.webp",
      "/images/products/Milano-Curved-Panel-Bed-side.webp",
      "/images/products/Milano-Curved-Panel-Bed-side-2.webp"
    ],
    "model": null,
    "details": {
      "description": [],
      "dimensions": [],
      "material": [],
      "delivery": []
    }
  },
  {
    "id": 3416,
    "sku": "CT-01",
    "slug": "arlo-sculptural-console-table",
    "name": "Arlo Sculptural Console Table",
    "category": "Console Tables",
    "price": 32000,
    "salePrice": 27000,
    "inStock": true,
    "featured": false,
    "summary": "The Arlo Sculptural Console Table combines natural warmth with a distinctive architectural form. Its elongated wooden top features softly rounded edges, supported by a bold sculptural pedestal with elegant cut-out detailing. The rich wood grain and organic curves create a refined statement piece ideal for contemporary entryways, living spaces, and sophisticated interiors.",
    "tags": [
      "Console Table",
      "Contemporary Furniture",
      "Entryway Table",
      "Hallway Console",
      "Living Room Furniture",
      "Modern Console Table",
      "Sculptural Console",
      "Statement Furniture",
      "Wood Furniture",
      "Wooden Console Table"
    ],
    "images": [
      "/images/products/Arlo-Sculptural-Console-Table-1.webp",
      "/images/products/Arlo-Sculptural-Console-Table-front-1.webp",
      "/images/products/Arlo-Sculptural-Console-Table-close-up-1.webp",
      "/images/products/Arlo-Sculptural-Console-Table-side-1.webp"
    ],
    "model": "/models/Arlo_Console_Table_v4.glb",
    "details": {
      "description": [],
      "dimensions": [],
      "material": [],
      "delivery": []
    }
  },
  {
    "id": 3417,
    "sku": "CT-02",
    "slug": "luna-geometric-console-table",
    "name": "Luna Geometric Console Table",
    "category": "Console Tables",
    "price": 35000,
    "salePrice": 29500,
    "inStock": true,
    "featured": false,
    "summary": "The Luna Geometric Console Table brings together bold geometry and refined metallic detailing for a sophisticated contemporary look. Its sleek dark tabletop is supported by a striking circular pedestal and contrasting cylindrical gold-finish column, creating a sculptural focal point. Ideal for entryways, hallways, and modern living spaces, it adds an elegant architectural presence to the interior.",
    "tags": [
      "Console Table",
      "Contemporary Console Table",
      "Entryway Table",
      "Geometric Console Table",
      "Gold Accent Furniture",
      "Hallway Console",
      "Luxury Furniture",
      "Modern Console",
      "Sculptural Furniture",
      "Statement Furniture"
    ],
    "images": [
      "/images/products/Luna-Geometric-Console-Table-front.webp",
      "/images/products/Luna-Geometric-Console-Table-side.webp",
      "/images/products/Luna-Geometric-Console-Table-close-up.webp",
      "/images/products/Luna-Geometric-Console-Table-side-2.webp"
    ],
    "model": null,
    "details": {
      "description": [
        "The Luna Geometric Console Table brings a refined architectural presence to contemporary interiors. Defined by its clean lines and sculptural geometric base, the design balances visual interest with a sleek, understated profile.",
        "Ideal for entryways, hallways or living spaces, Luna works beautifully as a statement surface for decorative objects, lighting and everyday essentials while maintaining an elegant, modern feel."
      ],
      "dimensions": [
        "Overall: 140 cm W × 40 cm D × 78 cm H",
        "Tabletop Thickness: 3 cm",
        "Clearance Under Table: 72 cm",
        "Product Weight: Approx. 42 kg"
      ],
      "material": [
        "Tabletop: Engineered stone with a smooth natural-stone appearance",
        "Base: Solid timber and engineered hardwood",
        "Base Finish: Deep walnut stain with a satin protective coating",
        "Top Finish: Smooth honed finish",
        "Edge Detail: Refined straight edges with softly finished corners",
        "Natural variations in grain, tone and surface pattern are part of the character of the piece and may differ slightly between products."
      ],
      "delivery": [
        "Delivery:",
        "Standard furniture delivery is available within selected metropolitan and regional areas. Please allow approximately 3–5 weeks for delivery, depending on stock availability and your location.",
        "Due to the size and weight of this piece, two-person delivery may be required. Minor assembly may be required upon arrival.",
        "Returns:",
        "Returns are accepted within 14 days of delivery for eligible unused items returned in their original condition and packaging.",
        "Delivery and return shipping charges are non-refundable. Made-to-order, customised or clearance products are not eligible for change-of-mind returns.",
        "Please inspect the product upon delivery and report any damage or manufacturing faults within 48 hours."
      ]
    }
  },
  {
    "id": 3418,
    "sku": "CT-03",
    "slug": "vela-sculptural-console-table",
    "name": "Vela Sculptural Console Table",
    "category": "Console Tables",
    "price": 39000,
    "salePrice": 33000,
    "inStock": true,
    "featured": false,
    "summary": "The Vela Sculptural Console Table combines a rich dark wood tabletop with an expressive arrangement of intersecting gold-finish metal supports. Its angular, architectural base creates a striking sense of movement while giving the piece a refined contemporary character. Ideal for entryways, hallways, and sophisticated living spaces, it works beautifully as both a functional surface and a statement furniture piece.",
    "tags": [
      "Console Table",
      "Contemporary Furniture",
      "Dark Wood Console",
      "Entryway Table",
      "Gold Console Table",
      "Hallway Console",
      "Luxury Furniture",
      "Metal Base Console",
      "Modern Console",
      "Sculptural Console Table"
    ],
    "images": [
      "/images/products/Vela-Sculptural-Console-Table-front.webp",
      "/images/products/Vela-Sculptural-Console-Table.webp",
      "/images/products/Vela-Sculptural-Console-Table-side-2.webp",
      "/images/products/Vela-Sculptural-Console-Table-close-up.webp"
    ],
    "model": "/models/Vela-Sculptural-Console-Table.glb",
    "details": {
      "description": [
        "The Vela Sculptural Console Table is designed as a refined statement piece with a bold, architectural silhouette. Its smooth tabletop is balanced by a distinctive sculptural base, creating a sense of movement while maintaining a clean contemporary look.",
        "Perfect for entryways, hallways or living spaces, Vela provides an elegant surface for decorative objects, lighting or everyday essentials without overwhelming the room."
      ],
      "dimensions": [
        "Overall: 150 cm W × 40 cm D × 78 cm H",
        "Tabletop Thickness: 3.5 cm",
        "Clearance Under Table: 72 cm",
        "Product Weight: Approx. 48 kg"
      ],
      "material": [
        "Tabletop: Engineered stone with a refined natural-stone appearance",
        "Base: Solid timber with engineered hardwood reinforcement",
        "Base Finish: Rich walnut stain with a satin protective coating",
        "Top Finish: Smooth honed finish",
        "Edge Detail: Softly rounded edges and corners"
      ],
      "delivery": [
        "Delivery:",
        "Standard furniture delivery is available to selected metropolitan and regional locations. Please allow approximately 3–5 weeks for delivery, depending on stock availability and destination.",
        "Due to the size and weight of the console, two-person delivery may be required. Minor assembly may be necessary on arrival.",
        "Returns:",
        "Eligible unused items may be returned within 14 days of delivery, provided they are in their original condition and packaging.",
        "Delivery and return shipping charges are non-refundable. Made-to-order, customised and clearance products are excluded from change-of-mind returns.",
        "Please inspect the item upon delivery and report any damage or manufacturing faults within 48 hours."
      ]
    }
  },
  {
    "id": 3419,
    "sku": "CF-01",
    "slug": "arco-nesting-coffee-table-set",
    "name": "Arco Nesting Coffee Table Set",
    "category": "Coffee Tables",
    "price": 30000,
    "salePrice": 25500,
    "inStock": true,
    "featured": false,
    "summary": "The Arco Nesting Coffee Table Set pairs sculptural dark wood bases with elegant white marble-effect tops. Featuring two overlapping circular tables at different heights, the design creates a layered, contemporary look while offering flexible surface space. Its soft curves and contrasting materials make it a refined centrepiece for modern living rooms and sophisticated lounge settings.",
    "tags": [
      "Coffee Table",
      "Coffee Table Set",
      "Contemporary Furniture",
      "Dark Wood Coffee Table",
      "Living Room Table",
      "Marble Top Coffee Table",
      "Modern Coffee Table",
      "Nesting Coffee Tables",
      "Round Coffee Table",
      "Sculptural Furniture"
    ],
    "images": [
      "/images/products/Arco-Nesting-Coffee-Table-Set-1-1.webp",
      "/images/products/Arco-Nesting-Coffee-Table-Set-back-1.webp",
      "/images/products/Arco-Nesting-Coffee-Table-Set-side-1.webp",
      "/images/products/Arco-Nesting-Coffee-Table-Set-close-up-1.webp"
    ],
    "model": null,
    "details": {
      "description": [],
      "dimensions": [],
      "material": [],
      "delivery": []
    }
  },
  {
    "id": 3420,
    "sku": "CF-02",
    "slug": "forma-modular-coffee-table-set",
    "name": "Forma Modular Coffee Table Set",
    "category": "Coffee Tables",
    "price": 36000,
    "salePrice": 30500,
    "inStock": true,
    "featured": false,
    "summary": "The Forma Modular Coffee Table Set features an architectural composition of three complementary geometric forms. Rich bronze-toned surfaces are paired with a striking grey marble element, creating a sophisticated contrast of texture and material. The low-profile modular design gives the table a bold contemporary presence, making it an elegant centrepiece for modern living rooms and luxury interiors.",
    "tags": [
      "Bronze Coffee Table",
      "Coffee Table",
      "Coffee Table Set",
      "Contemporary Furniture",
      "Geometric Coffee Table",
      "Living Room Furniture",
      "Luxury Coffee Table",
      "Marble Coffee Table",
      "Modern Coffee Table",
      "Modular Coffee Table"
    ],
    "images": [
      "/images/products/Forma-Modular-Coffee-Table-Set.webp",
      "/images/products/Forma-Modular-Coffee-Table-Set-side-2.webp",
      "/images/products/Forma-Modular-Coffee-Table-Set-side.webp",
      "/images/products/Forma-Modular-Coffee-Table-Set-front.webp"
    ],
    "model": "/models/Forma-Modular-Coffee-Table-Set.glb",
    "details": {
      "description": [],
      "dimensions": [],
      "material": [],
      "delivery": []
    }
  },
  {
    "id": 3421,
    "sku": "CF-03",
    "slug": "terra-sculptural-coffee-table",
    "name": "Terra Sculptural Coffee Table",
    "category": "Coffee Tables",
    "price": 40000,
    "salePrice": 34000,
    "inStock": true,
    "featured": false,
    "summary": "The Terra Sculptural Coffee Table makes a striking statement with its organic, free-form silhouette and sculpted base. A richly figured dark wood top is framed by warm metallic detailing that flows naturally around the irregular contours. Bold yet refined, its artistic form brings distinctive character and a luxurious focal point to contemporary living spaces.",
    "tags": [
      "Coffee Table",
      "Contemporary Furniture",
      "Free Form Coffee Table",
      "Living Room Furniture",
      "Luxury Coffee Table",
      "Metallic Coffee Table",
      "Modern Coffee Table",
      "Organic Coffee Table",
      "Sculptural Coffee Table",
      "Statement Furniture",
      "Wood Coffee Table"
    ],
    "images": [
      "/images/products/Terra-Sculptural-Coffee-Table.webp",
      "/images/products/Terra-Sculptural-Coffee-Table-side.webp",
      "/images/products/Terra-Sculptural-Coffee-Table-front.webp",
      "/images/products/Terra-Sculptural-Coffee-Table-close-up.webp"
    ],
    "model": "/models/Terra-Sculptural-Coffee-Table.glb",
    "details": {
      "description": [],
      "dimensions": [],
      "material": [],
      "delivery": []
    }
  },
  {
    "id": 3422,
    "sku": "OT-01",
    "slug": "luna-sculptural-ottoman-set",
    "name": "Luna Sculptural Ottoman Set",
    "category": "Ottoman / Bench",
    "price": 25000,
    "salePrice": 21000,
    "inStock": true,
    "featured": false,
    "summary": "The Luna Sculptural Ottoman Set combines contemporary form with plush comfort. Upholstered in rich burgundy velvet, each piece features softly rounded edges and distinctive folded contours that create a refined sculptural look. Designed as versatile accent seating, the set brings warmth, texture, and modern character to living rooms, lounges, and sophisticated interior spaces.",
    "tags": [
      "Accent Seating",
      "Burgundy Ottoman",
      "Contemporary Furniture",
      "Living Room Furniture",
      "Luxury Furniture",
      "Modern Ottoman",
      "Ottoman",
      "Ottoman Set",
      "Sculptural Ottoman",
      "Upholstered Ottoman",
      "Velvet Ottoman"
    ],
    "images": [
      "/images/products/Luna-Sculptural-Ottoman-Set.webp",
      "/images/products/Luna-Sculptural-Ottoman-Set-front.webp",
      "/images/products/Luna-Sculptural-Ottoman-Set-side.webp",
      "/images/products/Luna-Sculptural-Ottoman-Set-back.webp"
    ],
    "model": null,
    "details": {
      "description": [],
      "dimensions": [],
      "material": [],
      "delivery": []
    }
  },
  {
    "id": 3423,
    "sku": "OT-02",
    "slug": "arden-wooden-frame-ottoman-bench",
    "name": "Arden Wooden Frame Ottoman Bench",
    "category": "Ottoman / Bench",
    "price": 22000,
    "salePrice": 18500,
    "inStock": true,
    "featured": false,
    "summary": "The Arden Wooden Frame Ottoman combines minimalist design with refined comfort. Featuring a natural wood structure, plush cream cushioning, and a clean elongated profile, it brings warmth and sophistication to contemporary interiors.",
    "tags": [
      "Accent Ottoman",
      "Modern Ottoman",
      "Ottoman",
      "Ottoman Bench",
      "Upholstered Ottoman",
      "Wooden Ottoman"
    ],
    "images": [
      "/images/products/Arden-Wooden-Frame-Ottoman-Bench-front.webp",
      "/images/products/Arden-Wooden-Frame-Ottoman-Bench-back-1.webp",
      "/images/products/Arden-Wooden-Frame-Ottoman-Bench-side-1.webp",
      "/images/products/Arden-Wooden-Frame-Ottoman-Bench-close-up-1.webp"
    ],
    "model": null,
    "details": {
      "description": [],
      "dimensions": [],
      "material": [],
      "delivery": []
    }
  },
  {
    "id": 3424,
    "sku": "OT-03",
    "slug": "verona-modular-ottoman-bench",
    "name": "Verona Modular Ottoman Bench",
    "category": "Ottoman / Bench",
    "price": 28000,
    "salePrice": 23500,
    "inStock": true,
    "featured": false,
    "summary": "The Verona Modular Ottoman Bench combines sleek contemporary design with luxurious comfort. Featuring a soft upholstered surface, refined panel detailing, and subtle metallic base accents, it creates a sophisticated statement piece.",
    "tags": [
      "Luxury Ottoman",
      "Modern Ottoman",
      "Modular Ottoman",
      "Ottoman",
      "Upholstered Ottoman"
    ],
    "images": [
      "/images/products/Verona-Modular-Ottoman-Bench.webp",
      "/images/products/Verona-Modular-Ottoman-Bench-back-1.webp",
      "/images/products/Verona-Modular-Ottoman-Bench-side-1.webp",
      "/images/products/Verona-Modular-Ottoman-Bench-close-up-1.webp"
    ],
    "model": null,
    "details": {
      "description": [],
      "dimensions": [],
      "material": [],
      "delivery": []
    }
  },
  {
    "id": 3425,
    "sku": "CR-01",
    "slug": "aurelia-radiant-wood-credenza",
    "name": "Aurelia Radiant Wood Credenza",
    "category": "Credenza",
    "price": 45000,
    "salePrice": 38000,
    "inStock": true,
    "featured": false,
    "summary": "The Aurelia Radiant Wood Credenza showcases a refined blend of natural warmth and contemporary artistry with a rich wood finish and sculptural design.",
    "tags": [
      "Credenza",
      "Luxury Storage Cabinet",
      "Modern Credenza",
      "Wooden Credenza"
    ],
    "images": [
      "/images/products/Aurelia-Radiant-Wood-Credenza-1.webp",
      "/images/products/Aurelia-Radiant-Wood-Credenza-front-1.webp",
      "/images/products/Aurelia-Radiant-Wood-Credenza-side-1.webp",
      "/images/products/Aurelia-Radiant-Wood-Credenza-close-up-1.webp"
    ],
    "model": null,
    "details": {
      "description": [],
      "dimensions": [],
      "material": [],
      "delivery": []
    }
  },
  {
    "id": 3426,
    "sku": "CR-02",
    "slug": "elara-contemporary-storage-credenza",
    "name": "Elara Contemporary Storage Credenza",
    "category": "Credenza",
    "price": 40000,
    "salePrice": 34000,
    "inStock": true,
    "featured": false,
    "summary": "The Elara Contemporary Storage Credenza combines elegant simplicity with a refined modern aesthetic and premium storage design.",
    "tags": [
      "Credenza",
      "Luxury Credenza",
      "Modern Credenza",
      "Storage Cabinet"
    ],
    "images": [
      "/images/products/Elara-Contemporary-Storage-Credenza-back.webp",
      "/images/products/Elara-Contemporary-Storage-Credenza-side.webp",
      "/images/products/Elara-Contemporary-Storage-Credenza.webp",
      "/images/products/Elara-Contemporary-Storage-Credenza-side-2.webp"
    ],
    "model": null,
    "details": {
      "description": [],
      "dimensions": [],
      "material": [],
      "delivery": []
    }
  },
  {
    "id": 3427,
    "sku": "CR-03",
    "slug": "vento-geometric-wood-credenza",
    "name": "Vento Geometric Wood Credenza",
    "category": "Credenza",
    "price": 43000,
    "salePrice": 36500,
    "inStock": true,
    "featured": false,
    "summary": "The Vento Geometric Wood Credenza brings bold architectural character with geometric panel detailing and a sophisticated wood finish.",
    "tags": [
      "Credenza",
      "Geometric Credenza",
      "Luxury Sideboard",
      "Wooden Credenza"
    ],
    "images": [
      "/images/products/Vento-Geometric-Wood-Credenza-front-1.webp",
      "/images/products/Vento-Geometric-Wood-Credenza.webp",
      "/images/products/Vento-Geometric-Wood-Credenza-back-1.webp",
      "/images/products/Vento-Geometric-Wood-Credenza-side-1.webp"
    ],
    "model": null,
    "details": {
      "description": [],
      "dimensions": [],
      "material": [],
      "delivery": []
    }
  },
  {
    "id": 3428,
    "sku": "ET-01",
    "slug": "vero-sculptural-end-table",
    "name": "Vero Sculptural End Table",
    "category": "End Tables",
    "price": 16000,
    "salePrice": 13500,
    "inStock": true,
    "featured": false,
    "summary": "The Vero Sculptural End Table features a bold architectural silhouette with a smooth organic tabletop and contemporary base design.",
    "tags": [
      "Accent Table",
      "End Table",
      "Modern End Table",
      "Sculptural End Table"
    ],
    "images": [
      "/images/products/Vero-Sculptural-End-Table.webp",
      "/images/products/Vero-Sculptural-End-Table-back-1.webp",
      "/images/products/Vero-Sculptural-End-Table-close-up-1.webp",
      "/images/products/Vero-Sculptural-End-Table-side-1.webp"
    ],
    "model": null,
    "details": {
      "description": [],
      "dimensions": [],
      "material": [],
      "delivery": []
    }
  },
  {
    "id": 3429,
    "sku": "ET-02",
    "slug": "aurelia-round-accent-end-table",
    "name": "Aurelia Round Accent End Table",
    "category": "End Tables",
    "price": 19000,
    "salePrice": 16000,
    "inStock": true,
    "featured": false,
    "summary": "The Aurelia Round Accent End Table combines elegant simplicity with a striking geometric base and luxury modern styling.",
    "tags": [
      "Accent Table",
      "End Table",
      "Modern Side Table",
      "Round End Table"
    ],
    "images": [
      "/images/products/Aurelia-Round-Accent-End-Table-1.webp",
      "/images/products/Aurelia-Round-Accent-End-Table-side-2.webp",
      "/images/products/Aurelia-Round-Accent-End-Table-front-1.webp",
      "/images/products/Aurelia-Round-Accent-End-Table-close-up.webp"
    ],
    "model": "/models/Aurelia-Round-Accent-End-Table2-1.glb",
    "details": {
      "description": [],
      "dimensions": [],
      "material": [],
      "delivery": []
    }
  },
  {
    "id": 3430,
    "sku": "ET-03",
    "slug": "aurelia-marble-accent-end-table",
    "name": "Aurelia Marble Accent End Table",
    "category": "End Tables",
    "price": 23000,
    "salePrice": 19500,
    "inStock": true,
    "featured": false,
    "summary": "The Aurelia Marble Accent End Table blends sculptural elegance with contemporary luxury through marble-inspired surfaces and a refined base.",
    "tags": [
      "Accent Table",
      "End Table",
      "Luxury Furniture",
      "Marble End Table"
    ],
    "images": [
      "/images/products/Aurelia-Marble-Accent-End-Table-1.webp",
      "/images/products/Aurelia-Marble-Accent-End-Table-side-1.webp",
      "/images/products/Aurelia-Marble-Accent-End-Table-close-up-1.webp",
      "/images/products/Aurelia-Marble-Accent-End-Table-back-1.webp"
    ],
    "model": null,
    "details": {
      "description": [],
      "dimensions": [],
      "material": [],
      "delivery": []
    }
  },
  {
    "id": 3431,
    "sku": "TC-01",
    "slug": "orion-luxe-tv-console",
    "name": "Orion Luxe TV Console",
    "category": "TV Console",
    "price": 45000,
    "salePrice": 38000,
    "inStock": true,
    "featured": false,
    "summary": "The Orion Luxe TV Console combines contemporary elegance with bold architectural design and premium storage features.",
    "tags": [
      "Luxury TV Unit",
      "Media Console",
      "Modern TV Stand",
      "TV Console"
    ],
    "images": [
      "/images/products/Orion-Luxe-TV-Console-1.webp",
      "/images/products/Orion-Luxe-TV-Console-front.webp",
      "/images/products/Orion-Luxe-TV-Console-close-up.webp",
      "/images/products/Orion-Luxe-TV-Console-side.webp"
    ],
    "model": null,
    "details": {
      "description": [],
      "dimensions": [],
      "material": [],
      "delivery": []
    }
  },
  {
    "id": 3432,
    "sku": "TC-02",
    "slug": "nova-rounded-tv-console",
    "name": "Nova Rounded TV Console",
    "category": "TV Console",
    "price": 40000,
    "salePrice": 34000,
    "inStock": true,
    "featured": false,
    "summary": "The Nova Rounded TV Console brings together soft contemporary curves with a refined luxury aesthetic.",
    "tags": [
      "Luxury Entertainment Center",
      "Media Unit",
      "Modern TV Stand",
      "TV Console"
    ],
    "images": [
      "/images/products/Nova-Rounded-TV-Console-front.webp",
      "/images/products/Nova-Rounded-TV-Console-side-2.webp",
      "/images/products/Nova-Rounded-TV-Console-side.webp",
      "/images/products/Nova-Rounded-TV-Console-close-up.webp"
    ],
    "model": null,
    "details": {
      "description": [],
      "dimensions": [],
      "material": [],
      "delivery": []
    }
  },
  {
    "id": 3433,
    "sku": "TC-03",
    "slug": "axis-contemporary-tv-console",
    "name": "Axis Contemporary TV Console",
    "category": "TV Console",
    "price": 38000,
    "salePrice": 32000,
    "inStock": true,
    "featured": false,
    "summary": "The Axis Contemporary TV Console features a sleek architectural design with clean geometric lines and modern storage.",
    "tags": [
      "Contemporary TV Unit",
      "Media Console",
      "TV Console"
    ],
    "images": [
      "/images/products/Axis-Contemporary-TV-Console.webp",
      "/images/products/Axis-Contemporary-TV-Console-front.webp",
      "/images/products/Axis-Contemporary-TV-Console-close-up-2.webp",
      "/images/products/Axis-Contemporary-TV-Console-side.webp"
    ],
    "model": "/models/TC03_Axis_web.glb",
    "details": {
      "description": [],
      "dimensions": [],
      "material": [],
      "delivery": []
    }
  },
  {
    "id": 3434,
    "sku": "DT-01",
    "slug": "arco-sculptural-dining-table",
    "name": "Arco Sculptural Dining Table",
    "category": "Dining Tables",
    "price": 52000,
    "salePrice": 44000,
    "inStock": true,
    "featured": false,
    "summary": "The Arco Sculptural Dining Table combines bold architectural form with refined contemporary elegance.",
    "tags": [
      "Dining Table",
      "Modern Dining Table",
      "Sculptural Dining Table"
    ],
    "images": [
      "/images/products/Arco-Sculptural-Dining-Table-front-1.webp",
      "/images/products/Arco-Sculptural-Dining-Table-side-1.webp",
      "/images/products/Arco-Sculptural-Dining-Table-back-1.webp",
      "/images/products/Arco-Sculptural-Dining-Table-close-up-1.webp"
    ],
    "model": "/models/Arco-Sculptural-Dining-Table.glb",
    "details": {
      "description": [
        "The Arco Sculptural Dining Table combines natural stone character with a bold, architectural base. Its softly rounded rectangular top features expressive marble-inspired veining, balanced by a sculptural timber frame that creates a striking sense of movement beneath the surface.",
        "Designed as a statement piece for contemporary dining spaces, Arco brings together refined materials, warm tones and a distinctive silhouette while remaining practical for everyday dining and entertaining."
      ],
      "dimensions": [
        "Overall: 220 cm W × 100 cm D × 75 cm H",
        "Tabletop Thickness: 4 cm",
        "Clearance Under Table: 70 cm",
        "Seating Capacity: 6–8 people",
        "Product Weight: Approx. 95 kg"
      ],
      "material": [
        "Tabletop: Engineered stone with marble-effect veining",
        "Base: Solid ash timber and engineered hardwood",
        "Base Finish: Dark walnut stain with a satin protective coating",
        "Top Finish: Smooth honed finish",
        "Edge Detail: Softly rounded corners and edges"
      ],
      "delivery": [
        "Delivery:",
        "Standard furniture delivery is available within selected metropolitan and regional areas. Please allow approximately 4–6 weeks for delivery, depending on stock availability and your location.",
        "Due to the size and weight of this item, two-person delivery may be required. Assembly may be required upon arrival.",
        "Returns:",
        "Returns are accepted within 14 days of delivery for eligible unused items returned in their original condition and packaging.",
        "Delivery and return shipping charges are non-refundable. Made-to-order, customised or clearance products are not eligible for change-of-mind returns.",
        "Important: Please inspect the product at the time of delivery and report any damage or manufacturing faults within 48 hours."
      ]
    }
  },
  {
    "id": 3435,
    "sku": "DT-02",
    "slug": "vela-marble-dining-table",
    "name": "Vela Marble Dining Table",
    "category": "Dining Tables",
    "price": 62000,
    "salePrice": 52500,
    "inStock": true,
    "featured": false,
    "summary": "The Vela Marble Dining Table showcases natural elegance and contemporary craftsmanship.",
    "tags": [
      "Dining Table",
      "Luxury Dining Table",
      "Marble Dining Table"
    ],
    "images": [
      "/images/products/Vela-Marble-Dining-Table-front.webp",
      "/images/products/Vela-Marble-Dining-Table-back.webp",
      "/images/products/Vela-Marble-Dining-Table-side.webp",
      "/images/products/Vela-Marble-Dining-Table-close-up.webp"
    ],
    "model": "/models/Vela-Marble-Dining-Table3.glb",
    "details": {
      "description": [
        "The Vela Marble Dining Table combines a refined marble-look surface with a strong sculptural base, creating a sophisticated focal point for contemporary dining spaces. Its balanced proportions and softly finished edges give the table an elegant presence while keeping the overall design clean and versatile.",
        "Designed for both everyday dining and entertaining, Vela offers a generous surface with a timeless material palette suited to modern interiors."
      ],
      "dimensions": [
        "Overall: 220 cm W × 100 cm D × 75 cm H",
        "Tabletop Thickness: 4 cm",
        "Clearance Under Table: 70 cm",
        "Seating Capacity: 6–8 people",
        "Product Weight: Approx. 98 kg",
        "Dimensions are approximate and may vary slightly between pieces."
      ],
      "material": [
        "Tabletop: Engineered marble with natural stone-inspired veining",
        "Base: Solid timber with engineered hardwood reinforcement",
        "Base Finish: Deep walnut stain with satin protective coating",
        "Top Finish: Smooth honed marble-look finish",
        "Edge Detail: Softly rounded edges and corners"
      ],
      "delivery": [
        "Delivery:",
        "Standard furniture delivery is available to selected metropolitan and regional locations. Please allow approximately 4–6 weeks for delivery, depending on stock availability and destination.",
        "Due to the size and weight of the table, two-person delivery may be required. Some assembly may be necessary on arrival.",
        "Returns:",
        "Eligible unused items may be returned within 14 days of delivery, provided they are in their original condition and packaging.",
        "Delivery and return shipping charges are non-refundable. Made-to-order, customised and clearance products are excluded from change-of-mind returns.",
        "Please inspect the table upon delivery and report any damage or manufacturing faults within 48 hours."
      ]
    }
  },
  {
    "id": 3436,
    "sku": "DT-03",
    "slug": "nocturne-parquet-dining-table",
    "name": "Nocturne Parquet Dining Table",
    "category": "Dining Tables",
    "price": 55000,
    "salePrice": 46500,
    "inStock": true,
    "featured": false,
    "summary": "The Nocturne Parquet Dining Table blends timeless craftsmanship with modern luxury.",
    "tags": [
      "Dining Table",
      "Parquet Dining Table",
      "Wooden Dining Table"
    ],
    "images": [
      "/images/products/Nocturne-Parquet-Dining-Table-front.webp",
      "/images/products/Nocturne-Parquet-Dining-Table-back.webp",
      "/images/products/Nocturne-Parquet-Dining-Table-side.webp",
      "/images/products/Nocturne-Parquet-Dining-Table-close-up.webp"
    ],
    "model": "/models/Nactune-Parquet-Dining-Table1.glb",
    "details": {
      "description": [],
      "dimensions": [],
      "material": [],
      "delivery": []
    }
  },
  {
    "id": 3437,
    "sku": "FT-01",
    "slug": "obsidian-luxe-foyer-table",
    "name": "Obsidian Luxe Foyer Table",
    "category": "Foyer Tables",
    "price": 40000,
    "salePrice": 34000,
    "inStock": true,
    "featured": false,
    "summary": "The Obsidian Luxe Foyer Table is a bold expression of contemporary luxury with marble and gold detailing.",
    "tags": [
      "Entryway Table",
      "Foyer Table",
      "Luxury Furniture"
    ],
    "images": [
      "/images/products/Obsidian-Luxe-Foyer-Table.webp",
      "/images/products/Obsidian-Luxe-Foyer-Tablefront.webp",
      "/images/products/Obsidian-Luxe-Foyer-Table-side-1.webp",
      "/images/products/Obsidian-Luxe-Foyer-Table-close-up-1.webp"
    ],
    "model": null,
    "details": {
      "description": [],
      "dimensions": [],
      "material": [],
      "delivery": []
    }
  },
  {
    "id": 3438,
    "sku": "FT-02",
    "slug": "eclipse-noir-foyer-table",
    "name": "Eclipse Noir Foyer Table",
    "category": "Foyer Tables",
    "price": 36000,
    "salePrice": 30500,
    "inStock": true,
    "featured": false,
    "summary": "The Eclipse Noir Foyer Table brings dramatic elegance and contemporary luxury.",
    "tags": [
      "Entryway Furniture",
      "Foyer Table",
      "Modern Foyer Furniture"
    ],
    "images": [
      "/images/products/Eclipse-Noir-Foyer-Table.webp",
      "/images/products/Eclipse-Noir-Foyer-Table-side-1.webp",
      "/images/products/Eclipse-Noir-Foyer-Table-back-1.webp",
      "/images/products/Eclipse-Noir-Foyer-Table-close-up-1.webp"
    ],
    "model": "/models/Eclipse-Noir-Foyer-Table.glb",
    "details": {
      "description": [],
      "dimensions": [],
      "material": [],
      "delivery": []
    }
  },
  {
    "id": 3439,
    "sku": "FT-03",
    "slug": "obsidian-trio-nesting-foyer-tables",
    "name": "Obsidian Trio Nesting Foyer Tables",
    "category": "Foyer Tables",
    "price": 33000,
    "salePrice": 28000,
    "inStock": true,
    "featured": false,
    "summary": "Modern nesting tables with a sleek design, perfect for adding style and functionality to your entryway or living space.",
    "tags": [
      "Foyer Table",
      "Luxury Side Tables",
      "Nesting Tables"
    ],
    "images": [
      "/images/products/Obsidian-Trio-Nesting-Foyer-Table-front.webp",
      "/images/products/Obsidian-Trio-Nesting-Foyer-Tables-back-1.webp",
      "/images/products/Obsidian-Trio-Nesting-Foyer-Tables-side-1.webp",
      "/images/products/Obsidian-Trio-Nesting-Foyer-Tables.webp"
    ],
    "model": null,
    "details": {
      "description": [],
      "dimensions": [],
      "material": [],
      "delivery": []
    }
  }
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const categorySlug = (c: string) => c.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export function formatPrice(n: number | null) {
  return n == null ? "" : `${CURRENCY} ${n.toLocaleString("en-US")}`;
}
