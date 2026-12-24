import type { Metadata } from "next";
import AnnouncementBar from "@/components/promo/AnnouncementBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageMotion from "@/components/motion/PageMotion";
import ContactTwo from "@/components/contact/ContactTwo";

export const metadata: Metadata = {
  title: "Contact",
  description: "Visit, call or write to the Furnishow studio. Our doors are always open.",
  alternates: { canonical: "/contact-2" },
};

export default function ContactTwoPage() {
  return (
    <>
      <AnnouncementBar />
      <Navbar />
      <main>
        <ContactTwo />
      </main>
      <Footer />
      <PageMotion />
    </>
  );
}
