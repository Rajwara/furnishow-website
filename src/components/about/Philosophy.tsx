import SubHeading from "../SubHeading";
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
          <SubHeading data-reveal>Our philosophy</SubHeading>
          <RevealText
            className="mx-auto mt-4 max-w-[1000px] font-heading text-[26px] font-bold uppercase leading-[1.15] tracking-[-0.05em] text-ink sm:text-[32px] lg:text-[42px]"
            text="We Believe a Home Should Be Built Slowly — From Honest Materials, by Real Hands, To Last Not Seasons but Generations."
          />
        </div>
        <div data-stagger className="mt-14 grid gap-4 md:grid-cols-3">
          {values.map((v) => (
            <div key={v.title} className="rounded-2xl bg-card p-6">
              <h3 className="font-heading text-[length:var(--heading-4)] font-bold uppercase leading-[1.15] tracking-[-0.04em] text-ink">{v.title}</h3>
              <p className="mt-2 text-[14px] leading-[1.5] text-ink">{v.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
