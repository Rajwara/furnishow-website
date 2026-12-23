import ArrowButton from "./ArrowButton";
import HeroProductSwap from "./HeroProductSwap";
import HeroStage from "./HeroStage";
import Photo from "./Photo";
import { images } from "@/lib/images";

export default function Hero() {
  return (
    <section className="hero-grain relative overflow-hidden bg-cream pb-24 pt-14">
      <div className="container-x relative">
        {/* sub-heading in the test page style: spinning asterisk + uppercase label */}
        <span data-reveal className="hero-eyebrow">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden>
            <path d="M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9 4.9 19.1" />
          </svg>
          Furnishow · Handcrafted Furniture
        </span>

        <div className="mt-6 flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div>
            <h1 data-split data-delay="0.35" className="t-h1">
              Crafted for
              <br />
              Modern Living <HeroProductSwap />
            </h1>
            <div className="mt-7" data-reveal data-delay="0.8">
              <ArrowButton href="#contact">Book a Studio Visit</ArrowButton>
            </div>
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

        <HeroStage />
      </div>
    </section>
  );
}
