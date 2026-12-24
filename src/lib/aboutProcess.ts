import type { ProcessImage } from "@/components/test/OurProcess";

/**
 * Photos for the "Our Process" section on the About page, in step order.
 * `pos` picks the part of the photo shown in the thin strip: "50% 60%" = centred, a little below the middle.
 */
export const ABOUT_PROCESS_IMAGES: ProcessImage[] = [
  { src: "/images/about/process-1-discovery.webp", alt: "A calm room with a bouclé chair and a fluted walnut sideboard", pos: "50% 58%" },
  { src: "/images/about/process-2-concept-design.webp", alt: "Fabric swatches, wood samples and an armchair sketch", pos: "50% 50%" },
  { src: "/images/about/process-3-planning.webp", alt: "Technical chair drawings with a ruler, tape measure and pencil", pos: "50% 45%" },
  { src: "/images/about/process-4-execution.webp", alt: "Hands sanding the curved frame of an oak chair", pos: "50% 55%" },
  { src: "/images/about/process-5-final-touch.webp", alt: "A styled cream sofa with a warm table lamp", pos: "50% 66%" },
];
