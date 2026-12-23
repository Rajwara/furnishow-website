import AnnouncementBar from "@/components/promo/AnnouncementBar";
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
      <AnnouncementBar />
      <Navbar />
      <main>
        {/* 36px announcement bar + 64px menu above the slideshow */}
        {/* edge matches .container-x (1470px wide, 24px padding) so the text lines up with the menu */}
        <HeroSlider slides={HERO} label="Featured" priority offset="100px" edge="max(24px, calc((100% - 1470px) / 2 + 24px))" cta="arrow" ctaLabel="Shop the collection" />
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
