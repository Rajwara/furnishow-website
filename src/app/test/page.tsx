import type { Metadata } from "next";
import AnnouncementBar from "@/components/promo/AnnouncementBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageMotion from "@/components/motion/PageMotion";
import CraftedHero from "@/components/test/CraftedHero";
import DesignedBeyondTrends from "@/components/test/DesignedBeyondTrends";
import IdeasIntoSpaces from "@/components/test/IdeasIntoSpaces";
import MarqueeHero from "@/components/test/MarqueeHero";
import OurProcess from "@/components/test/OurProcess";
import JournalContact from "@/components/test/JournalContact";
import { TouchButtonStrip } from "@/components/test/TouchButton";

/** Scratch page for trying out sections before they go on a real page. */
export const metadata: Metadata = {
  title: "Test",
  robots: { index: false, follow: false },
};

export default function TestPage() {
  return (
    <>
      <AnnouncementBar />
      <Navbar />
      <main>
        <CraftedHero />
        <DesignedBeyondTrends />
        <IdeasIntoSpaces />
        <MarqueeHero />
        <OurProcess />
        <JournalContact />
        <TouchButtonStrip />
      </main>
      <Footer />
      <PageMotion />
    </>
  );
}
