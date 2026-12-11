import Button from "./Button";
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
      <div className="container-x grid items-center gap-12 md:grid-cols-[300px_1fr] lg:gap-16">
        <div>
          <div data-img-reveal className="relative aspect-square overflow-hidden rounded-2xl">
            <Photo src={images.story} alt="Our workshop interior" sizes="300px" />
            <p className="absolute bottom-3 left-3 right-3 text-[9px] font-medium text-white drop-shadow">
              Handcrafted in our studio, piece by piece since 2010
            </p>
          </div>
          <Button href="/about" className="mt-2 w-full justify-center py-3 text-[11px]">Discover Our Story</Button>
        </div>

        <div>
          <div className="flex gap-6 text-[9px] font-semibold uppercase tracking-[0.18em] text-muted">
            <span>● Our story</span>
            <span>Est. 2010 · London</span>
          </div>
          <h2 data-split className="heading mt-4 text-2xl sm:text-3xl lg:text-[34px] lg:leading-[1.15]">
            Make Every Room Feel Considered, Crafted From Honest Materials and Built To Live With You for Decades.
          </h2>
          <p data-reveal className="mt-5 max-w-xl text-[12px] leading-relaxed text-muted">
            Gone are the days of disposable furniture and endless compromise. Every Furnishow piece is handcrafted from
            responsibly sourced timber and natural fabrics — designed to bring warmth and lasting quality to the way you
            live.
          </p>
          <dl data-stagger className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-4">
            {stats.map((s, i) => (
              <div key={s.l} className={i ? "sm:border-l sm:border-black/10 sm:pl-6" : ""}>
                <dt data-count className="text-3xl font-semibold tracking-tight">{s.v}</dt>
                <span className="mt-2 block h-px w-4 bg-ink/40" />
                <dd className="mt-2 text-[9px] font-semibold uppercase tracking-widest text-muted">{s.l}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
