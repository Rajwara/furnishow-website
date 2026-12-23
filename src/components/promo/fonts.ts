import { Bebas_Neue, Geist } from "next/font/google";

/** Fonts of the Home v2 design, shared by its sale bar and slideshow wherever they appear. */
export const bebas = Bebas_Neue({ weight: "400", subsets: ["latin"], variable: "--font-bebas" });
export const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });
export const promoFonts = `${bebas.variable} ${geist.variable}`;
