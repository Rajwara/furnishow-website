# Furnishow image prompts

Prompts for AI image tools (Midjourney, DALL·E / ChatGPT, Firefly, Ideogram, etc.).
Replace the words in [brackets] with the product.

## 1. Bracket swap images — "( product )" after the homepage heading

Goal: one piece of furniture on its own, no background, so it sits on the cream page.

**Template**

> Studio product photo of a single [colour] [material] [product type], [two or three design details], three-quarter front view, the whole piece in frame and centred, soft diffused daylight from the upper left, gentle contact shadow under the legs, transparent background (or plain pure white background), no props, no text, no people, photorealistic, high-end furniture catalogue style, 4:3 landscape.

**Examples**

- Arm chair: *Studio product photo of a single mustard velvet curved armchair with a rounded shell back and slim brass legs, three-quarter front view, …*
- Dining chair: *Studio product photo of a single oatmeal bouclé dining chair with a curved back and tapered walnut legs with brass caps, three-quarter front view, …*
- Ottoman: *Studio product photo of a single round olive velvet ottoman with deep channel tufting and a brass base ring, three-quarter front view, …*
- End table: *Studio product photo of a single round marble-top end table on a sculpted brass pedestal, three-quarter front view, …*
- Sofa: *Studio product photo of a single three-seat cognac leather sofa with tufted cushions and angled walnut legs, three-quarter front view, …*

**Before uploading**

- If the tool can't export transparency, ask for a pure white background and remove it (remove.bg, Photoshop "Remove background", or Canva).
- Save as WebP or PNG, **800 × 640 px**, with the piece filling about 90% of the width.
- Name the file after the product slug (`luma-curved-arm-chair.webp`) and put it in `public/images/cutouts/`.

## 2. Room photos — the big slideshow under the heading

Goal: the product styled in a real room, wide enough for the 1422 × 543 slideshow, with calm space on the left for the product card.

**Template**

> Interior photograph of a [room type] featuring a [colour] [material] [product type] with [design details] as the hero piece, placed right of centre, warm natural afternoon light through large windows, [wall colour] walls, oak floor, a few styled accessories (ceramic vase, linen throw, potted olive tree), uncluttered calm composition with open space on the left third, eye-level camera, 35mm lens, shallow depth of field, photorealistic, editorial interior design magazine style, ultra-wide 21:9.

**Prompts for the products still on studio photos**

1. Aurelia Dining Chair: *Interior photograph of a bright dining room featuring a set of oatmeal fabric dining chairs with curved backs and dark wood legs with brass caps around a walnut table, …*
2. Aveline Panel Bed: *Interior photograph of a serene bedroom featuring a wide bed with a tall channel-tufted cream upholstered headboard and matching walnut bedside tables, crisp white linen, …*
3. Arlo Sculptural Console Table: *Interior photograph of an entrance hall featuring a light oak console table with two sculpted rounded legs, a round mirror and a ceramic lamp above it, …*
4. Luna Sculptural Ottoman Set: *Interior photograph of a living room featuring a set of three cube ottomans in deep burgundy velvet in front of a cream sofa, …*
5. Aurelia Radiant Wood Credenza: *Interior photograph of a dining room featuring a walnut credenza with a sunburst veneer front and a round brass handle, abstract art above it, …*
6. Orion Luxe TV Console: *Interior photograph of a modern living room featuring a long low black lacquer TV console with brass diagonal accents under a wall-mounted TV, …*
7. Vela Marble Dining Table: *Interior photograph of an elegant dining room featuring a round black marble dining table on a fluted brass and marble pedestal, surrounded by cream dining chairs, …*
8. Obsidian Luxe Foyer Table: *Interior photograph of a grand foyer featuring a sculptural round black marble foyer table with a brass base, a vase of white flowers on top, …*

**Before uploading**

- Export at least **2400 × 920 px** (21:9), as WebP or JPG.
- Put it in `public/images/` and add a line to `heroRoomImages` in `src/lib/featured.ts`, e.g.
  `"aveline-panel-bed": "/images/room-aveline-bed.webp",`

## Tips

- Upload the product's shop photo as a reference image (most tools accept one) so the generated piece matches the real product.
- Keep the same light ("warm natural afternoon light") and lens in every prompt so the slides look like one shoot.

---

## Contact 2 page (`/contact-2`)

Change the file paths in `src/lib/contact.ts` (`CONTACT_IMAGES`) once the images are uploaded.

### 1. Room photo behind the heading → `public/images/contact-room.webp` (2400 × 1500, landscape)

> Bright, airy Scandinavian-style interior, wide shot of an empty room with tall white panelled double
> doors standing open onto a sunlit hallway, pale oak herringbone floor, warm white walls, soft morning
> daylight from the left, a slim brass floor lamp in the corner, generous empty floor space in the
> lower right third (a chair will be placed there later), calm and minimal, warm neutral palette of
> cream, oak and soft grey, editorial interior photography, shot on a 35mm lens at eye level,
> natural shadows, no people, no text, photorealistic.

### 2. Chair in front of the photo → `public/images/contact-chair-boucle.webp` (1400 × 1800, transparent PNG/WebP)

> A single mid-century modern dining chair with a curved upholstered shell in burnt orange
> wool bouclé and four tapered solid walnut legs, three-quarter front view, studio product shot,
> isolated on a plain transparent background (or flat #E4DEDA background for easy removal), soft even
> studio lighting, subtle contact shadow only, sharp focus, photorealistic, no props, no text.

### 3. Optional plant beside the form → `public/images/contact-plant.webp` (1000 × 1800, transparent)

> A tall fiddle-leaf fig plant in a round woven seagrass basket, full plant visible from the basket
> to the top leaves, side view, isolated on a transparent background, soft studio light, photorealistic.

Then set `plant: "/images/contact-plant.webp"` in `src/lib/contact.ts`.

---

## Test page: "Create your space with us" cards

Tall portrait rooms, **1200 × 1800 (2:3)**, saved as `public/images/spaces/<name>.webp`.
Use this base and swap the bracketed part:

> Editorial interior photograph, tall portrait framing, **[ROOM]**, handcrafted solid wood furniture
> and natural fabrics, warm neutral palette (cream, oak, walnut, soft clay), soft natural daylight
> from a large window, calm and uncluttered, a clear darker area at the bottom of the frame for white
> text, shot on a 35mm lens, photorealistic, no people, no text, no logos.

| File | [ROOM] |
|---|---|
| `living.webp` | a living room with a deep cream bouclé sofa, an oval oak coffee table and a wool rug |
| `dining.webp` | a dining room with a long solid oak table, six curved upholstered chairs and a paper pendant lamp |
| `bedroom.webp` | a bedroom with a low oak platform bed, linen bedding and walnut bedside tables |
| `reading.webp` | a reading corner with an ochre velvet arm chair, a brass floor lamp and a small side table |
| `office.webp` | a home office with a solid oak desk, a woven-seat chair and open shelves |
| `storage.webp` | a wall with a long walnut sideboard with fluted doors, ceramics and a framed print above |
| `lounge.webp` | a lounge with a sculpted curved sofa in warm terracotta fabric and a round travertine table |

Then change each `img` in `src/components/test/SpaceFan.tsx` to `/images/spaces/<name>.webp`.

---

## About page: "Our process" (5 step strips)

Wide 21:9 or 16:9 (e.g. 2400 × 1030), subject in the middle band (shown as a thin 4:1 strip).
Upload to `public/images/about/` as `process-1` … `process-5`, then change each `img` in `src/lib/aboutProcess.ts`.

> Cinematic wide-angle interior photograph, **[SCENE]**. Low-key moody lighting with warm golden light
> from one side and deep soft shadows, rich warm palette of walnut, oak, cream, terracotta and brushed
> brass against dark tones, shallow depth of field, fine film grain, the main subject centred in the
> middle horizontal band of the frame with calm space on both sides, premium handcrafted furniture brand
> editorial style, photorealistic, no people's faces, no text, no logos.

| File | Step | [SCENE] |
|---|---|---|
| `process-1` | Discovery | a calm, empty minimalist living room at golden hour, a single low oak sideboard against a soft grey wall, a small potted bonsai tree, long light beams across a pale floor |
| `process-2` | Concept design | a designer's dark walnut desk seen close up with furniture sketches on paper, fabric swatches in cream bouclé and terracotta linen, oak and walnut wood samples, a brass desk lamp casting a warm pool of light |
| `process-3` | Planning | close-up of a craftsman's workbench with a technical chair drawing, a steel ruler, a pencil and a measuring tape, a stack of fine oak planks and brass fittings, warm side light in a dark workshop |
| `process-4` | Handcrafting | a softly lit woodworking studio, hands sanding the curved arm of a solid oak chair frame, fine sawdust floating in a warm beam of light, hand tools hanging on a dark wall behind |
| `process-5` | Final touch | a finished serene living room at dusk, a curved cream bouclé sofa with a walnut side table, a ceramic lamp glowing warm, an olive tree in a terracotta pot, soft evening light through linen curtains |

## Homepage "Crafted for Modern Living" room photos (12, one per featured product)

Box: 1422 × 543 on desktop (very wide, about 2.6 : 1). The product card covers the left quarter. On phones the middle of the photo shows, cropped almost square.
Generate at 21:9 (or 16:9), as large as possible. Keep the product centre-right, the left quarter quiet, and nothing important at the very top or bottom.
Upload to public/images/featured/ named `featured-<n>` (1–12); they're wired up through `heroRoomImages` in src/lib/featured.ts.

The full prompts are in the chat reply of 2026-12-24 and repeated here:

1. Arden Contemporary Sofa: tan cognac leather 3-seater, slim tapered dark legs; sun-drenched terracotta plaster living room, arched glowing niche, floor-to-ceiling windows, plants.
2. Aurelia Dining Chair: cream bouclé curved-back chair, dark walnut legs with brass tips; a pair at a pale oak table by a tall arched window, morning light, linen and ceramics.
3. Luma Curved Arm Chair: olive-mustard velvet barrel chair on a slim brass frame; sage plaster reading nook, round window, warm low sun.
4. Aveline Panel Bed: tall channel-tufted ivory headboard spanning walnut bedside tables; calm bedroom, limewash walls, sheer curtains, soft dawn light.
5. Arlo Sculptural Console Table: light oak top on two carved rounded legs; bright hallway, arched mirror, stone floor, olive branches.
6. Forma Modular Coffee Table Set: angular smoked-bronze and grey marble nesting blocks; open-plan lounge, low taupe sofa, concrete-and-wood, afternoon shadows.
7. Luna Sculptural Ottoman Set: three plum-burgundy velvet cushioned cubes; blush plaster dressing room or lounge, round mirror, soft glow.
8. Aurelia Radiant Wood Credenza: dark walnut sideboard with a sunburst marquetry door, thin marble top; moody dining room, lamp and art above.
9. Vero Sculptural End Table: small round smoked-glass top on crossing gold wire legs; beside a cream sofa in a sunlit corner with a big palm.
10. Orion Luxe TV Console: long low black lacquer console with brass diagonal accents; modern media wall in fluted walnut, evening light.
11. Vela Marble Dining Table: dark Emperador-brown marble top on brushed-brass slab legs; dramatic dining room, sculptural pendant, tall windows at dusk.
12. Obsidian Luxe Foyer Table: round black-and-gold marble top on black marble cylinder legs; grand round foyer, curved stair, skylight.
