import { Check } from "lucide-react";
import Photo from "../Photo";
import { Eyebrow } from "../SectionHeading";
import { aboutImages } from "@/lib/images";

const steps = [
  { n: "01", label: "Design & Source", title: "It starts with a sketch.", text: "Each collection begins on paper. We then source sustainably harvested timber and premium textiles from trusted partners — choosing every material for how it ages, feels and lasts.", chips: ["Sustainable timber", "Premium textiles"], img: aboutImages.step1, alt: "Floor lamp and side table" },
  { n: "02", label: "Handcraft & Finish", title: "Built and finished by hand.", text: "Our makers cut, join and hand-finish every piece in our London studio. Before anything leaves, it's inspected against a 40-point quality check — no shortcuts, no exceptions.", chips: ["40-point check", "14-day lead time"], img: aboutImages.step2, alt: "Leather chair in the studio" },
  { n: "03", label: "White-Glove Delivery", title: "Delivered & placed for you.", text: "Our own team delivers, assembles and places each piece exactly where you want it — then removes every bit of packaging before they leave, so all you do is enjoy it.", chips: ["Free delivery", "In-home assembly"], img: aboutImages.step3, alt: "Blue armchair with cushion" },
];

export default function Process() {
  return (
    <section className="bg-ivory pb-28">
      <div className="container-x">
        <div className="text-center">
          <Eyebrow num="06">How It&rsquo;s Made</Eyebrow>
          <h2 data-split className="heading mt-4 text-3xl sm:text-4xl">Every Piece, Made by Hand.</h2>
          <p className="mx-auto mt-4 max-w-md text-[12px] leading-relaxed text-muted">
            A slower, more considered way of making furniture — from the first sketch to your front door.
          </p>
        </div>

        <div className="mt-14 flex flex-col gap-6">
          {steps.map((s, i) => {
            const flip = i % 2 === 1;
            return (
              <div key={s.n} className="grid gap-6 md:grid-cols-2">
                <div data-img-reveal className={`relative aspect-[4/3] overflow-hidden rounded-2xl ${flip ? "md:order-2" : ""}`}>
                  <Photo src={s.img} alt={s.alt} sizes="(min-width:768px) 50vw, 100vw" />
                  <span className="absolute left-4 top-4 rounded-full bg-white/90 px-2.5 py-1 text-[9px] font-semibold">
                    ● Step {s.n}
                  </span>
                </div>
                <div data-reveal data-delay="0.15" className="flex flex-col justify-center rounded-2xl bg-sand-light p-8 sm:p-10">
                  <div className="flex items-center gap-6">
                    <span className="text-4xl font-light tracking-tight text-accent/70">{s.n}</span>
                    <span className="text-[9px] font-semibold uppercase tracking-[0.18em] text-ink/70">{s.label}</span>
                  </div>
                  <h3 className="heading mt-6 text-2xl">{s.title}</h3>
                  <p className="mt-3 max-w-sm text-[12px] leading-relaxed text-muted">{s.text}</p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {s.chips.map((c) => (
                      <span key={c} className="inline-flex items-center gap-1.5 rounded-full border border-line bg-card px-3 py-1.5 text-[10px] font-medium">
                        <Check className="h-3 w-3 text-accent" /> {c}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
