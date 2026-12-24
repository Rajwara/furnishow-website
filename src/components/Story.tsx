import ArrowButton from "./ArrowButton";
import SubHeading from "./SubHeading";
import Photo from "./Photo";
import { images } from "@/lib/images";

const stats = [
  { v: "4.9", l: "Customer rating" },
  { v: "24K+", l: "Pieces delivered" },
  { v: "16+", l: "Years of craft" },
  { v: "98%", l: "Would recommend" },
];

export default function Story() {
  return (
    <section id="story" className="bg-gradient-to-b from-sand-light to-sand-dark py-24">
      <div className="container-x grid items-center gap-12 md:grid-cols-[340px_1fr] md:items-stretch lg:gap-16">
        {/* Image column stretches to the text column's height; the photo fills what the button leaves. */}
        <div className="flex flex-col">
          <div data-img-reveal className="relative aspect-square overflow-hidden rounded-2xl md:aspect-auto md:min-h-[320px] md:flex-1">
            <Photo src={images.story} alt="Our workshop interior" sizes="(min-width:768px) 340px, 100vw" />
            <p className="absolute bottom-3 left-3 right-3 text-[12px] font-medium leading-[14.4px] tracking-[0.24px] text-white drop-shadow">
              Handcrafted in our studio, piece by piece since 2010
            </p>
          </div>
          <ArrowButton href="/about" className="mt-3 self-start">Discover Our Story</ArrowButton>
        </div>

        <div>
          <div className="flex flex-wrap items-center gap-6 text-[12px] text-ink">
            <SubHeading>Our story</SubHeading>
            <span className="text-[14px] font-medium uppercase leading-[1.2] tracking-[0.02em] text-body">Est. 2010 · London</span>
          </div>
          <h2 data-split className="mt-4 font-heading text-[length:var(--heading-2)] font-bold uppercase leading-[1.1] tracking-[-0.05em] max-md:text-[30px]">
            {/* in uppercase the comma and full stop sit too far from the word: pull them in */}
            Make Every Room Feel Considered<span className="-ml-[0.06em]">,</span> Crafted From Honest Materials and Built To Live With
            You for Decades<span className="-ml-[0.06em]">.</span>
          </h2>
          <p data-reveal className="t-body mt-5 max-w-xl">
            Gone are the days of disposable furniture and endless compromise. Every Furnishow piece is handcrafted from
            responsibly sourced timber and natural fabrics — designed to bring warmth and lasting quality to the way you
            live.
          </p>
          <dl data-stagger className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-4 md:grid-cols-2 lg:grid-cols-4">
            {stats.map((s, i) => (
              <div key={s.l} className={i ? `sm:border-l sm:border-black/10 sm:pl-6 ${i === 2 ? "md:border-l-0 md:pl-0 lg:border-l lg:pl-6" : ""}` : ""}>
                <dt data-count className="font-heading text-[56px] font-bold leading-none tracking-[-2.8px] max-md:text-[34px]">{s.v}</dt>
                <span className="mt-2 block h-px w-4 bg-ink/40" />
                <dd className="mt-2 text-[12px] font-semibold uppercase leading-[18px] tracking-[0.96px] text-body">{s.l}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
