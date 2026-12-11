import TopBar from "@/components/TopBar";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import BrowseBySpace from "@/components/BrowseBySpace";
import Story from "@/components/Story";
import Products from "@/components/Products";
import Collections from "@/components/Collections";
import Guarantees from "@/components/Guarantees";
import Testimonials from "@/components/Testimonials";
import Journal from "@/components/Journal";
import Cta from "@/components/Cta";
import Footer from "@/components/Footer";
import PageMotion from "@/components/motion/PageMotion";
import Marquee from "@/components/Marquee";

export default function Home() {
  return (
    <>
      <TopBar />
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <BrowseBySpace />
        <Story />
        <Products />
        <Collections />
        <Guarantees />
        <Testimonials />
        <Journal />
        <Cta />
      </main>
      <Footer />
      <PageMotion />
    </>
  );
}
