import { Eye, Heart, ShoppingBag, Star } from "lucide-react";
import Button from "./Button";
import Photo from "./Photo";
import { Eyebrow } from "./SectionHeading";
import { images } from "@/lib/images";

const products = [
  { name: "Cozy Curve Sofa", price: "1,240.00", rating: "4.9", badge: "Best seller", img: images.product1 },
  { name: "Arcus Twin-Seater", price: "1,180.00", rating: "4.8", img: images.product2 },
  { name: "Linen Loveseat", price: "880.00", rating: "4.7", badge: "Sale", img: images.product3 },
  { name: "Nordic Lounge Chair", price: "620.00", rating: "4.9", badge: "New", img: images.product4 },
  { name: "Soft Oak Armchair", price: "720.00", rating: "4.8", img: images.product5 },
  { name: "Highback Glide", price: "540.00", rating: "4.7", badge: "New", img: images.product6 },
  { name: "Retro Oak Lounge", price: "720.00", rating: "4.8", img: images.product7 },
  { name: "Linnea Coffee Table", price: "390.00", rating: "4.9", img: images.product8 },
];

export default function Products() {
  return (
    <section id="products" className="bg-sand py-24">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <Eyebrow num="03">Curated Selection</Eyebrow>
            <h2 data-split className="t-h2 mt-3.5">
              Pieces Made To
              <br />
              Live With
            </h2>
          </div>
          <Button href="#" className="self-start sm:self-auto">View all Products</Button>
        </div>

        <div data-stagger className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {products.map((p) => (
            <article key={p.name} className="group rounded-2xl bg-white p-2.5 shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition-[box-shadow,translate] duration-500 hover:-translate-y-1.5 hover:shadow-[0_18px_40px_-12px_rgba(60,40,20,0.25)]">
              <div className="relative aspect-[4/3.4] overflow-hidden rounded-xl">
                <Photo src={p.img} alt={p.name} sizes="(min-width:1024px) 25vw, 50vw" className="transition-transform duration-700 group-hover:scale-105" />
                {p.badge && (
                  <span className="absolute left-2 top-2 rounded-full bg-ink px-2.5 py-0.5 text-[12px] font-bold uppercase leading-[18px] tracking-[0.36px] text-white">
                    {p.badge}
                  </span>
                )}
              </div>
              <div className="px-1.5 pb-1.5 pt-3">
                <div className="flex items-center justify-between">
                  <div className="flex gap-2 text-ink/70">
                    <button aria-label="Add to wishlist" className="hover:text-ink"><Heart className="h-3.5 w-3.5" /></button>
                    <button aria-label="Quick view" className="hover:text-ink"><Eye className="h-3.5 w-3.5" /></button>
                    <button aria-label="Add to cart" className="hover:text-ink"><ShoppingBag className="h-3.5 w-3.5" /></button>
                  </div>
                  <span className="flex items-center gap-1 text-[14px] font-bold leading-[16.8px]">
                    <Star className="h-3 w-3 fill-star text-star" />
                    {p.rating}
                  </span>
                </div>
                <h3 className="mt-3 font-heading text-[20px] font-bold leading-6 tracking-[-0.5px]">{p.name}</h3>
                <p className="mt-1.5 text-[18px] font-bold leading-[27px] tracking-[-0.54px]">$ {p.price} USD</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
