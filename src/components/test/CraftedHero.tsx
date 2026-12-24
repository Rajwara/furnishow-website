import Button from "../Button";
import CraftedHeroStage from "./CraftedHeroStage";
import Photo from "../Photo";
import { images } from "@/lib/images";

/** Test-page copy of the homepage "Crafted for Modern Living" hero (src/components/Hero.tsx). Edit freely: the homepage is not affected. */
export default function CraftedHero() {
  return (
    <section className="hero-grain relative overflow-hidden bg-cream pb-24 pt-14">
      <div className="container-x relative">
        <span data-reveal className="inline-flex items-center gap-2 rounded-full bg-white/70 px-3.5 py-2 text-[12px] font-semibold uppercase leading-[14.4px] tracking-[1.44px] text-ink shadow-sm">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          Furnishow · Handcrafted Furniture
        </span>

        <div className="mt-6 flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div>
            <h1 data-split data-delay="0.35" className="t-h1">
              Crafted for
              <br />
              Modern Living
            </h1>
            <Button href="/contact" className="mt-7" data-reveal data-delay="0.8">Book a Studio Visit</Button>
          </div>

          <div className="w-full max-w-[250px]" data-reveal data-delay="0.6">
            <div className="relative aspect-[3/2] overflow-hidden rounded-xl shadow-sm">
              <Photo src={images.heroSmall} alt="New arrival sofa" sizes="250px" />
              <span className="absolute left-2 top-2 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-semibold leading-[15px] tracking-[0.2px]">
                New · Autumn &rsquo;26
              </span>
            </div>
            <p className="mt-3 text-[14px] leading-[21px] text-ink-2">
              Handcrafted sofas, chairs and tables designed to{" "}
              <strong className="font-bold text-ink-2">bring warmth, character and enduring quality</strong>{" "}
              to every room in your home.
            </p>
          </div>
        </div>

        <CraftedHeroStage />
      </div>
    </section>
  );
}
