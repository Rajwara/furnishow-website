import type { Metadata } from "next";
import AnnouncementBar from "@/components/promo/AnnouncementBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageMotion from "@/components/motion/PageMotion";
import AboutHero from "@/components/about/AboutHero";
import Handmade from "@/components/about/Handmade";
import OurProcess from "@/components/test/OurProcess";
import IdeasIntoSpaces from "@/components/test/IdeasIntoSpaces";
import { ABOUT_PROCESS_IMAGES } from "@/lib/aboutProcess";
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
      <AnnouncementBar />
      <Navbar />
      <main>
        <Handmade />
        <OurProcess images={ABOUT_PROCESS_IMAGES} arrowImg="/images/about/process-arrow.png" />
        <IdeasIntoSpaces />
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
