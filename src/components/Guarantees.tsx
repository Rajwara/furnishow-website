import { Check, Moon, PenTool, ShieldCheck, Star, Truck } from "lucide-react";
import Button from "./Button";
import { Eyebrow } from "./SectionHeading";

const items = [
  { icon: Truck, title: "Free white-glove delivery", text: "Two people carry it in, place it exactly where you want it, assemble it and take every last scrap of packaging away with them.", foot: "Free on orders over $999" },
  { icon: Moon, title: "100-night home trial", text: "Live with it properly — through dinner parties, lazy Sundays, and everything in between. Not right? We collect it for free.", foot: "No questions, no restocking fee" },
  { icon: ShieldCheck, title: "10-year frame warranty", text: "Kiln-dried hardwood frames and hand-tied joinery, made to last decades. Most of our pieces outlive the guarantee by years.", foot: "Covers frames, joints & suspension" },
  { icon: PenTool, title: "A designer on call", text: "Send us your floor plan and our studio team will lay out the room, match the materials, and answer every “Will it fit?”.", foot: "Free, one-to-one room plans" },
];

export default function Guarantees() {
  return (
    <section className="bg-sand py-24">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <Eyebrow num="05">Why Furnishow</Eyebrow>
            <h2 data-split className="t-h2 mt-3.5">
              Buying Furniture
              <br />
              Without the Risk.
            </h2>
          </div>
          <p data-reveal className="t-body max-w-[300px]">
            Big pieces are a big decision. So we take the pressure off: try it at home, keep it for decades, and lean on
            us the whole way.
          </p>
        </div>

        <div data-stagger className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((it, i) => (
            <div key={it.title} className="group flex flex-col rounded-2xl bg-card p-5 transition-colors duration-500 hover:bg-white">
              <div className="flex items-start justify-between">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-sand-light text-accent transition-transform duration-500 group-hover:rotate-[-12deg] group-hover:scale-110">
                  <it.icon className="h-4 w-4" />
                </span>
                <span className="text-[12px] font-semibold leading-[18px] tracking-[1.2px] text-faint">0{i + 1}</span>
              </div>
              <h3 className="mt-5 font-heading text-[20px] font-bold leading-6 tracking-[-0.4px]">{it.title}</h3>
              <p className="mt-2.5 flex-1 text-[14px] leading-[22.4px] text-body">{it.text}</p>
              <p className="mt-5 flex items-center gap-1.5 border-t border-line pt-3 text-[12.5px] font-semibold leading-[15px] tracking-[-0.125px]">
                <Check className="h-3 w-3" /> {it.foot}
              </p>
            </div>
          ))}
        </div>

        <div data-reveal className="mt-4 flex flex-col gap-5 rounded-2xl bg-ivory px-5 py-4 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-sand-light">
              <Star className="h-4 w-4 text-accent" />
            </span>
            <div>
              <p className="text-[16px] font-bold leading-[19.2px] tracking-[-0.4px]">Rated 4.9 out of 5 by 24,000+ homes</p>
              <p className="mt-1 text-[12px] leading-[14.4px] text-muted">Verified reviews across every collection</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-8">
            <div>
              <p data-count className="text-[24px] font-bold leading-9 tracking-[-1.08px]">16+</p>
              <p className="text-[12px] font-medium uppercase leading-[18px] tracking-[0.96px] text-muted">Years of craft</p>
            </div>
            <div>
              <p data-count className="text-[24px] font-bold leading-9 tracking-[-1.08px]">98%</p>
              <p className="text-[12px] font-medium uppercase leading-[18px] tracking-[0.96px] text-muted">Would recommend</p>
            </div>
            <Button href="#contact">Talk to our team</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
