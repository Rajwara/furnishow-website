import { Eyebrow } from "../SectionHeading";
import RevealText from "./RevealText";

const values = [
  { title: "Material honesty", text: "Solid timber and natural textiles — nothing hidden, nothing synthetic where it matters. What you see is what you live with." },
  { title: "Made by hand", text: "Every joint, seam and finish is worked by a real maker — never a faceless production line — and inspected before it leaves." },
  { title: "Designed to last", text: "Timeless forms and repairable builds, so each piece can be lived with, loved and passed on for decades to come." },
];

export default function Philosophy() {
  return (
    <section className="bg-sand py-24">
      <div className="container-x">
        <div className="text-center">
          <Eyebrow num="02">Our Philosophy</Eyebrow>
          <RevealText
            className="heading mx-auto mt-4 max-w-3xl text-2xl !leading-[1.25] sm:text-[32px]"
            text="We Believe a Home Should Be Built Slowly — From Honest Materials, by Real Hands, To Last Not Seasons but Generations."
          />
        </div>
        <div data-stagger className="mt-14 grid gap-4 md:grid-cols-3">
          {values.map((v, i) => (
            <div key={v.title} className="rounded-2xl bg-card p-6">
              <span className="text-[10px] font-semibold text-accent">0{i + 1}</span>
              <span className="mt-3 block h-px w-5 bg-accent/60" />
              <h3 className="mt-5 text-[15px] font-semibold tracking-tight">{v.title}</h3>
              <p className="mt-2 text-[12px] leading-relaxed text-muted">{v.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
