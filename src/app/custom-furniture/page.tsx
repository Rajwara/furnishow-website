import type { Metadata } from "next";
import AnnouncementBar from "@/components/promo/AnnouncementBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageMotion from "@/components/motion/PageMotion";
import CustomQuiz from "@/components/custom/CustomQuiz";

export const metadata: Metadata = {
  title: "Custom Furniture",
  description: "Design a piece made for your space: answer six quick questions and our makers will reply with ideas and a quote.",
  alternates: { canonical: "/custom-furniture" },
};

export default function CustomFurniturePage() {
  return (
    <>
      <AnnouncementBar />
      <Navbar />
      <main>
        <CustomQuiz />
      </main>
      <Footer />
      <PageMotion />
    </>
  );
}
