import type { Metadata } from "next";
import { Suspense } from "react";
import AnnouncementBar from "@/components/promo/AnnouncementBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageMotion from "@/components/motion/PageMotion";
import SubHeading from "@/components/SubHeading";
import { ShopGrid, ShopGridFromUrl } from "@/components/shop/ShopGrid";
import { products } from "@/lib/products";

export const metadata: Metadata = {
  title: "Shop — Handcrafted Furniture",
  description: "Sofas, chairs, beds, tables and storage — every Furnishow piece, made to be lived with.",
  alternates: { canonical: "/shop" },
};

export default function ShopPage() {
  return (
    <>
      <AnnouncementBar />
      <Navbar />
      <main>
        <section className="bg-ivory pb-10 pt-14 sm:pt-20">
          <div className="container-x grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,420px)] lg:items-end">
            <div>
              <SubHeading data-reveal>The collection</SubHeading>
              <h1 data-split data-delay="0.2" className="mt-5 font-heading text-[clamp(44px,7vw,104px)] font-bold uppercase leading-[0.92] tracking-[-0.05em] text-ink">
                Shop all pieces
              </h1>
            </div>
            <p data-reveal data-delay="0.4" className="text-[16px] leading-[1.6] text-body">
              {products.length} handcrafted pieces across sofas, seating, beds, tables and storage. Filter by category, price or colour, or start with our
              best sellers.
            </p>
          </div>
        </section>

        <section className="bg-ivory pb-24">
          <div className="container-x">
            <Suspense fallback={<ShopGrid />}>
              <ShopGridFromUrl />
            </Suspense>
          </div>
        </section>
      </main>
      <Footer />
      <PageMotion />
    </>
  );
}
