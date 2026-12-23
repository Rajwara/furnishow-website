import Image from "next/image";
import { Star, Truck } from "lucide-react";
import ArrowButton from "./ArrowButton";
import SubHeading from "./SubHeading";
import Photo from "./Photo";
import { images } from "@/lib/images";
import DustField from "./motion/DustField";

export default function Cta() {
  return (
    <section className="bg-ivory pb-24">
      <div className="container-x">
        <div data-img-reveal className="relative overflow-hidden rounded-3xl bg-ink text-white">
          <DustField count={500} />
          <div className="absolute inset-y-0 right-0 hidden w-[55%] md:block">
            <Photo src={images.cta} alt="Modern living room with sofa" sizes="55vw" />
            <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/40 to-transparent" />
            <div className="absolute bottom-4 right-4 flex items-center gap-3 rounded-xl bg-white/90 px-4 py-2.5 text-ink backdrop-blur">
              <Truck className="h-4 w-4" />
              <div>
                <p className="text-[14px] font-bold leading-[21px] tracking-[-0.28px]">Made to Order</p>
                <p className="text-[12px] leading-[18px] text-ink">Handcrafted in 14 days, delivered &amp; set up</p>
              </div>
            </div>
          </div>

          <div className="relative max-w-lg p-8 sm:p-12">
            <SubHeading className="!text-white">Get Started</SubHeading>
            <h2 data-split className="t-h2 mt-4 uppercase tracking-[-0.05em] text-white">
              Transform
              <br />
              Your Space.
            </h2>
            <p className="mt-4 text-[16px] leading-6 text-white">
              Explore our full collection of handcrafted furniture, designed for modern living and built to last for
              generations.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <ArrowButton href="/shop" light>
                Shop Collection
              </ArrowButton>
              <ArrowButton href="/#collections" light>
                Browse Collections
              </ArrowButton>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2">
              <div className="flex shrink-0 -space-x-2">
                {[images.avatar1, images.avatar2, images.avatar3].map((src) => (
                  <Image key={src} src={src} alt="" width={28} height={28} className="h-7 w-7 rounded-full border-2 border-ink object-cover" />
                ))}
              </div>
              <span className="flex shrink-0 gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-3 w-3 fill-star text-star" />
                ))}
              </span>
              <span className="text-[12.5px] leading-[18.75px] text-white">4.9/5</span>
              <span className="text-[12.5px] leading-[18.75px] text-white/50">· Loved by 24,000+ homes worldwide</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
