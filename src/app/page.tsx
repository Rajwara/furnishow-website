import SaleBar from "@/components/promo/SaleBar";
import TopBar from "@/components/TopBar";
import HeroSlider from "@/components/promo/HeroSlider";
import { HERO } from "@/components/home-v2/data";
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
      <SaleBar />
      <TopBar />
      <Navbar />
      <main>
        {/* 36px sale bar + 38px announcement bar + 64px menu above the slideshow */}
        <HeroSlider slides={HERO} label="Featured" priority offset="138px" />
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
