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
        <section className="overflow-hidden bg-ivory pb-12 pt-12 text-center sm:pb-16 sm:pt-16">
          <div className="container-x">
            <SubHeading data-reveal className="justify-center">
              {products.length} handcrafted pieces
            </SubHeading>
            <h1 data-split data-delay="0.15" className="mt-4 font-heading text-[clamp(64px,15vw,230px)] font-bold uppercase leading-[0.86] tracking-[-0.06em] text-ink">
              The shop
            </h1>
            <p data-reveal data-delay="0.35" className="mx-auto mt-6 max-w-[520px] text-[15.5px] leading-[1.6] text-body">
              Sofas, seating, beds, tables and storage, each made by hand to be lived with. Filter by room, material or finish to find yours.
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
