import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import MotionProvider from "@/components/motion/MotionProvider";
import Cursor from "@/components/motion/Cursor";
import ScrollProgress from "@/components/motion/ScrollProgress";

// Headings, titles and big numbers
const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

// Body, UI, labels and buttons
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
  ? process.env.NEXT_PUBLIC_SITE_URL
  : process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000";

const description =
  "Handcrafted sofas, chairs and tables designed to bring warmth, character and enduring quality to every room in your home.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Furnishow — Crafted for Modern Living",
    template: "%s | Furnishow",
  },
  description,
  applicationName: "Furnishow",
  openGraph: {
    type: "website",
    siteName: "Furnishow",
    title: "Furnishow — Crafted for Modern Living",
    description,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: "Furnishow — Crafted for Modern Living",
    description,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${jakarta.variable} ${inter.variable} antialiased`} suppressHydrationWarning>
      <head>
        {/* Hide animated elements before hydration so they don't flash, unless reduced motion is on. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('motion')`,
          }}
        />
      </head>
      <body id="top">
        <ScrollProgress />
        <Cursor />
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
