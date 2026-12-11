import Photo from "../Photo";
import RevealText from "./RevealText";
import { aboutImages } from "@/lib/images";

const stats = [
  { v: "16", s: "+", l: "Years of craftsmanship" },
  { v: "24K", s: "+", l: "Pieces delivered worldwide" },
  { v: "40", s: "+", l: "Countries shipped to" },
  { v: "98", s: "%", l: "Customer satisfaction" },
];

export default function Numbers() {
  return (
    <section className="bg-ivory py-24">
      <div className="container-x">
        <div data-parallax="0.18" className="relative overflow-hidden rounded-3xl bg-ink text-white">
          <Photo src={aboutImages.numbers} alt="Walnut sideboard detail" sizes="100vw" />
          <div className="absolute inset-0 bg-gradient-to-b from-ink/80 via-ink/40 to-ink/85" />
          <div className="relative flex min-h-[420px] flex-col justify-between px-6 py-12 sm:px-12">
            <div className="text-center">
              <span className="eyebrow !text-white">
                <span className="num">04</span>
                <span className="bar" /> By the Numbers
              </span>
              <RevealText
                className="t-h2 mx-auto mt-4 max-w-3xl text-white"
                muted="text-white/25"
                text="Sixteen Years of Doing Things the Slow, Careful Way."
              />
            </div>
            <dl data-stagger className="mt-16 grid grid-cols-2 gap-8 border-t border-white/15 pt-8 md:grid-cols-4">
              {stats.map((s) => (
                <div key={s.l}>
                  <dt className="text-[40px] font-bold leading-[1.5] tracking-[-0.055em] text-white lg:text-[52px]">
                    <span data-count>{s.v}</span>
                    <span className="text-accent">{s.s}</span>
                  </dt>
                  <dd className="mt-2 text-[12px] leading-[1.2] text-offwhite">{s.l}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
