import { Eyebrow } from "../SectionHeading";
import RevealText from "./RevealText";

const values = [
  { title: "Material honesty", text: "Solid timber and natural textiles — nothing hidden, nothing synthetic where it matters. What you see is what you live with." },
  { title: "Made by hand", text: "Every joint, seam and finish is worked by a real maker — never a faceless production line — and inspected before it leaves." },
  { title: "Designed to last", text: "Timeless forms and repairable builds, so each piece can be lived with, loved and passed on for decades to come." },
];

export default function Philosophy() {
  return (
    <section id="philosophy" className="bg-sand py-24">
      <div className="container-x">
        <div className="text-center">
          <Eyebrow num="02">Our Philosophy</Eyebrow>
          <RevealText
            className="mx-auto mt-4 max-w-[1000px] font-heading text-[28px] font-semibold leading-[1.3] tracking-[-0.03em] text-ink sm:text-[34px] lg:text-[42px]"
            text="We Believe a Home Should Be Built Slowly — From Honest Materials, by Real Hands, To Last Not Seasons but Generations."
          />
        </div>
        <div data-stagger className="mt-14 grid gap-4 md:grid-cols-3">
          {values.map((v, i) => (
            <div key={v.title} className="rounded-2xl bg-card p-6">
              <span className="text-[14px] font-bold leading-[21px] tracking-[0.06em] text-accent">0{i + 1}</span>
              <span className="mt-3 block h-px w-5 bg-accent/60" />
              <h3 className="mt-5 font-heading text-[20px] font-bold leading-[1.2] tracking-[-0.03em] text-ink">{v.title}</h3>
              <p className="mt-2 text-[14px] leading-[1.5] text-ink">{v.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
