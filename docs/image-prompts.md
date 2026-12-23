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
