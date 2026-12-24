import type { Metadata } from "next";
import AnnouncementBar from "@/components/promo/AnnouncementBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageMotion from "@/components/motion/PageMotion";
import JournalContact from "@/components/test/JournalContact";
import { CONTACT } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Custom Furniture",
  description: "Commission a piece made to your space: tell us about your room and we'll design and handcraft it for you.",
  alternates: { canonical: "/custom-furniture" },
};

const TYPES = ["Sofa", "Arm chair", "Dining table & chairs", "Bed", "Storage & credenza", "Coffee or side table", "Something else"];

export default function CustomFurniturePage() {
  return (
    <>
      <AnnouncementBar />
      <Navbar />
      <main>
        <h1 className="sr-only">Custom Furniture</h1>
        <JournalContact enquiryOnly types={TYPES} mailTo={CONTACT.email} />
      </main>
      <Footer />
      <PageMotion />
    </>
  );
}
