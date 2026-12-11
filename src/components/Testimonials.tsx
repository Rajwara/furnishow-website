"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Quote, Star } from "lucide-react";
import Image from "next/image";
import { Eyebrow } from "./SectionHeading";
import { reviewerAvatars } from "@/lib/images";

const reviews = [
  { quote: "I am absolutely in love with my Nordic Lounge Chair. It arrived a week early, beautifully packaged, and the craftsmanship shows in every single detail.", name: "Maya Bennett", place: "Austin, Texas", product: "Nordic Lounge Chair" },
  { quote: "The Cozy Curve Sofa completely changed our living room. It's the first piece of furniture guests always ask about — and it's unbelievably comfortable.", name: "Daniel Okafor", place: "Manchester, UK", product: "Cozy Curve Sofa" },
  { quote: "Their designer helped us plan our tiny studio and every piece fits perfectly. Quality you can feel the moment you touch it.", name: "Sofia Lindqvist", place: "Stockholm, Sweden", product: "The Studio Line" },
];

const Stars = ({ size = "h-3 w-3" }: { size?: string }) => (
  <span className="flex gap-0.5">
    {Array.from({ length: 5 }).map((_, i) => (
      <Star key={i} className={`${size} fill-star text-star`} />
    ))}
  </span>
);

export default function Testimonials() {
  const [i, setI] = useState(0);
  const r = reviews[i];
  const go = (d: number) => setI((i + d + reviews.length) % reviews.length);

  return (
    <section className="bg-ivory py-24">
      <div className="container-x grid gap-12 md:grid-cols-2">
        <div>
          <Eyebrow num="06">Our Stories</Eyebrow>
          <h2 data-split className="t-h2 mt-3.5">
            Loved in Homes
            <br />
            Around the World.
          </h2>
          <p className="t-body mt-4 max-w-sm">
            Thousands of people have made a Furnishow piece part of their home — here&rsquo;s what a few of them had to say.
          </p>
          <div className="mt-5 flex items-center gap-3">
            <span data-count className="text-[40px] font-extrabold leading-10 tracking-[-2px]">4.9</span>
            <div>
              <Stars />
              <p className="mt-1 text-[12.5px] leading-[18.75px] text-ink">Rated by <b className="font-bold text-muted">24,000+ homes</b> · Customer reviews</p>
            </div>
          </div>
          <div className="mt-6 flex gap-2">
            <button onClick={() => go(-1)} aria-label="Previous review" className="grid h-9 w-9 place-items-center rounded-full border border-line hover:bg-white">
              <ArrowLeft className="h-3.5 w-3.5" />
            </button>
            <button onClick={() => go(1)} aria-label="Next review" className="grid h-9 w-9 place-items-center rounded-full border border-line hover:bg-white">
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <figure data-reveal className="relative rounded-2xl bg-white p-7 shadow-[0_1px_3px_rgba(0,0,0,0.05)]">
          <Quote className="absolute right-6 top-6 h-7 w-7 text-line" />
          <Stars />
          <blockquote key={i} className="animate-[quoteIn_.7s_cubic-bezier(.2,.8,.2,1)] mt-5 text-[24px] font-medium leading-[1.4] max-md:text-[20px] min-[1920px]:text-[26px]">
            {r.quote}
          </blockquote>
          <figcaption className="mt-8 flex items-center justify-between border-t border-line pt-5">
            <div className="flex items-center gap-3">
              {reviewerAvatars[r.name] ? (
                <Image src={reviewerAvatars[r.name]} alt={r.name} width={44} height={44} className="h-11 w-11 rounded-full object-cover" />
              ) : (
                <span className="grid h-11 w-11 place-items-center rounded-full bg-sand-dark text-[12px] font-semibold">
                  {r.name.split(" ").map((n) => n[0]).join("")}
                </span>
              )}
              <div>
                <p className="text-[16px] font-bold leading-[19.2px] tracking-[-0.32px]">{r.name}</p>
                <p className="mt-1 text-[12px] leading-[14.4px] text-muted">{r.place}</p>
              </div>
            </div>
            <Link href="/#products" className="inline-flex items-center gap-1 rounded-full bg-cream px-3 py-1.5 text-[12px] font-medium leading-[14.4px] text-body">
              View the product <ArrowUpRight className="h-3 w-3" />
            </Link>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
