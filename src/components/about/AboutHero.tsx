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
          <Eyebrow className="!text-[11.5px] !leading-[1.2] !tracking-[0.16em]">About Furnishow</Eyebrow>
          <h1 data-split data-delay="0.35" className="mt-5 font-heading text-[44px] font-bold leading-[1.2] tracking-[-0.03em] text-ink sm:text-[56px] lg:text-[68px] xl:text-[80px]">
            Furniture Worth Keeping, Made To Be Handed Down.
          </h1>
          <p data-reveal data-delay="0.6" className="mt-6 max-w-lg text-[18px] leading-[1.5] text-ink">
            For sixteen years we&rsquo;ve designed and handcrafted pieces that carry{" "}
            warmth, character and lasting quality into homes across more than 40
            countries.
          </p>
          <div data-reveal data-delay="0.75" className="mt-7 flex flex-wrap gap-3">
            <Button href="/#products">Shop the Collection</Button>
            <Button href="/#contact" variant="outline">Book a Consultation</Button>
          </div>
          <dl data-stagger className="mt-10 flex flex-wrap gap-x-12 gap-y-6 border-t border-line pt-6">
            {stats.map((s) => (
              <div key={s.l}>
                <dt data-count={s.v === "2010" ? undefined : ""} className="font-heading text-[32px] font-bold leading-[1.5] tracking-[-0.05em] text-ink">{s.v}</dt>
                <dd className="text-[12px] leading-[1.5] text-ink">{s.l}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div data-img-reveal className="relative aspect-[4/4.6] overflow-hidden rounded-2xl">
          <Photo src={aboutImages.hero} alt="Walnut sideboard in a green room" priority sizes="(min-width:768px) 45vw, 100vw" />
          <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 text-[12px] font-semibold leading-[1.2] tracking-[0.02em] text-ink backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" /> Handcrafted since 2010
          </span>
          <div data-reveal data-delay="0.9" className="absolute inset-x-4 bottom-4 flex items-center gap-3 rounded-xl bg-white/90 px-4 py-3 backdrop-blur">
            <span className="font-heading text-[40px] font-bold leading-[1.5] tracking-[-0.05em] text-ink">4.9</span>
            <div>
              <span aria-label="5 out of 5 stars" className="block text-[14px] leading-[21px] tracking-[0.12em] text-accent">★★★★★</span>
              <p className="text-[12px] leading-[18px] text-body">Rated by 2,400+ happy customers</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
