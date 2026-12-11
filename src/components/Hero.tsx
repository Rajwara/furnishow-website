import Button from "./Button";
import HeroStage from "./HeroStage";
import Photo from "./Photo";
import { images } from "@/lib/images";

export default function Hero() {
  return (
    <section className="bg-cream pb-24 pt-14">
      <div className="container-x">
        <span data-reveal className="inline-flex items-center gap-2 rounded-full bg-white/70 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.18em] text-ink/70 shadow-sm">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          Furnishow · Handcrafted Furniture
        </span>

        <div className="mt-6 flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div>
            <h1 data-split data-delay="0.35" className="heading text-[44px] uppercase sm:text-6xl lg:text-[76px]">
              Crafted for
              <br />
              Modern Living
            </h1>
            <Button href="#contact" className="mt-7" data-reveal data-delay="0.8">Book a Studio Visit</Button>
          </div>

          <div className="w-full max-w-[250px]" data-reveal data-delay="0.6">
            <div className="relative aspect-[3/2] overflow-hidden rounded-xl shadow-sm">
              <Photo src={images.heroSmall} alt="New arrival sofa" sizes="250px" />
              <span className="absolute left-2 top-2 rounded-full bg-white/90 px-2 py-0.5 text-[8px] font-semibold uppercase tracking-wider">
                New · Autumn &rsquo;26
              </span>
            </div>
            <p className="mt-3 text-[11px] leading-relaxed text-muted">
              Handcrafted sofas, chairs and tables designed to{" "}
              <strong className="font-semibold text-ink">bring warmth, character and enduring quality</strong>{" "}
              to every room in your home.
            </p>
          </div>
        </div>

        <HeroStage />
      </div>
    </section>
  );
}
