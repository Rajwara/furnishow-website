import type { Metadata } from "next";
import { Suspense } from "react";
import SaleBar from "@/components/promo/SaleBar";
import TopBar from "@/components/TopBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageMotion from "@/components/motion/PageMotion";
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
      <SaleBar />
      <TopBar />
      <Navbar />
      <main>
        <section className="bg-gradient-to-b from-sand-light to-sand-dark pb-16 pt-20 text-center">
          <div className="container-x">
            <span className="inline-flex items-center gap-2 text-[11.5px] font-semibold uppercase leading-[1.2] tracking-[0.16em] text-accent">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" /> The Collection
            </span>
            <h1 data-split data-delay="0.35" className="mt-5 font-heading text-[44px] font-bold leading-[1.2] tracking-[-0.03em] text-ink sm:text-[56px] lg:text-[68px] xl:text-[80px]">
              Shop All Pieces
            </h1>
            <p data-reveal data-delay="0.7" className="t-body mx-auto mt-6 max-w-md">
              {products.length} pieces across sofas, seating, beds, tables and storage — each one made to be lived with.
            </p>
          </div>
        </section>

        <section className="bg-ivory py-16">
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
