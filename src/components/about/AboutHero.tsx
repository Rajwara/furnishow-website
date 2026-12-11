import { Star } from "lucide-react";
import Button from "../Button";
import Photo from "../Photo";
import { Eyebrow } from "../SectionHeading";
import { aboutImages } from "@/lib/images";

const stats = [
  { v: "2010", l: "Established in London" },
  { v: "40+", l: "Countries shipped" },
  { v: "24K+", l: "Homes furnished" },
];

export default function AboutHero() {
  return (
    <section className="bg-ivory pb-24 pt-16">
      <div className="container-x grid items-center gap-12 md:grid-cols-[1.15fr_1fr]">
        <div>
          <Eyebrow>About Furnishow</Eyebrow>
          <h1 data-split data-delay="0.35" className="heading mt-5 text-[40px] sm:text-5xl lg:text-[60px]">
            Furniture Worth Keeping, Made To Be Handed Down.
          </h1>
          <p data-reveal data-delay="0.6" className="mt-6 max-w-md text-[13px] leading-relaxed text-muted">
            For sixteen years we&rsquo;ve designed and handcrafted pieces that carry{" "}
            <span className="text-ink">warmth, character and lasting quality</span> into homes across more than 40
            countries.
          </p>
          <div data-reveal data-delay="0.75" className="mt-7 flex flex-wrap gap-3">
            <Button href="/#products" className="text-[12px]">Shop the Collection</Button>
            <Button href="/#contact" variant="outline" className="text-[12px]">Book a Consultation</Button>
          </div>
          <dl data-stagger className="mt-10 flex flex-wrap gap-x-12 gap-y-6 border-t border-line pt-6">
            {stats.map((s) => (
              <div key={s.l}>
                <dt data-count={s.v === "2010" ? undefined : ""} className="text-2xl font-semibold tracking-tight">{s.v}</dt>
                <dd className="mt-1 text-[10px] text-muted">{s.l}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div data-img-reveal className="relative aspect-[4/4.6] overflow-hidden rounded-2xl">
          <Photo src={aboutImages.hero} alt="Walnut sideboard in a green room" priority sizes="(min-width:768px) 45vw, 100vw" />
          <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-[9px] font-semibold backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" /> Handcrafted since 2010
          </span>
          <div data-reveal data-delay="0.9" className="absolute inset-x-4 bottom-4 flex items-center gap-3 rounded-xl bg-white/90 px-4 py-3 backdrop-blur">
            <span className="text-3xl font-semibold tracking-tight">4.9</span>
            <div>
              <span className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-3 w-3 fill-star text-star" />
                ))}
              </span>
              <p className="mt-1 text-[10px] text-muted">Rated by 2,400+ happy customers</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
