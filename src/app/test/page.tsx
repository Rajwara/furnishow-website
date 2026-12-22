import type { Metadata } from "next";
import TopBar from "@/components/TopBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageMotion from "@/components/motion/PageMotion";
import DesignedBeyondTrends from "@/components/test/DesignedBeyondTrends";
import IdeasIntoSpaces from "@/components/test/IdeasIntoSpaces";
import MarqueeHero from "@/components/test/MarqueeHero";

/** Scratch page for trying out sections before they go on a real page. */
export const metadata: Metadata = {
  title: "Test",
  robots: { index: false, follow: false },
};

export default function TestPage() {
  return (
    <>
      <TopBar />
      <Navbar />
      <main>
        <DesignedBeyondTrends />
        <IdeasIntoSpaces />
        <MarqueeHero />
      </main>
      <Footer />
      <PageMotion />
    </>
  );
}
