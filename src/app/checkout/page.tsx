import type { Metadata } from "next";
import AnnouncementBar from "@/components/promo/AnnouncementBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Checkout from "@/components/cart/Checkout";

export const metadata: Metadata = {
  title: "Checkout",
  description: "Check out with cash on delivery. Free white-glove delivery on every order.",
  robots: { index: false },
};

export default function CheckoutPage() {
  return (
    <>
      <AnnouncementBar />
      <Navbar />
      <main className="bg-ivory">
        <div className="container-x pb-24 pt-12 sm:pt-16">
          <Checkout />
        </div>
      </main>
      <Footer />
    </>
  );
}
