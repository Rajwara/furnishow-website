import type { Metadata } from "next";
import TopBar from "@/components/TopBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageMotion from "@/components/motion/PageMotion";
import AboutHero from "@/components/about/AboutHero";
import Philosophy from "@/components/about/Philosophy";
import Timeline from "@/components/about/Timeline";
import Numbers from "@/components/about/Numbers";
import Promise from "@/components/about/Promise";
import Process from "@/components/about/Process";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "For sixteen years Furnishow has designed and handcrafted furniture worth keeping — made from honest materials, by real hands, to be handed down.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <TopBar text="Every piece backed by our 10-year craftsmanship warranty" />
      <Navbar />
      <main>
        <AboutHero />
        <Philosophy />
        <Timeline />
        <Numbers />
        <Promise />
        <Process />
      </main>
      <Footer />
      <PageMotion />
    </>
  );
}
