import type { Metadata } from "next";
import TopBar from "@/components/TopBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageMotion from "@/components/motion/PageMotion";
import DesignedBeyondTrends from "@/components/test/DesignedBeyondTrends";
import IdeasIntoSpaces from "@/components/test/IdeasIntoSpaces";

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
      </main>
      <Footer />
      <PageMotion />
    </>
  );
}
