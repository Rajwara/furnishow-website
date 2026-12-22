
const milestones = [
  { year: "2010", title: "One maker, one bench", text: "Furnishow begins in a small London garage — a set of hand tools and a single oak dining table, built for a friend who wanted something that would outlive them both." },
  { year: "2014", title: "Our first studio", text: "We outgrow the garage and open our own workshop, bringing five master artisans in-house rather than outsourcing a single joint." },
  { year: "2018", title: "Beyond borders", text: "Our first international order ships overseas. Word travels quietly — the way it tends to when something is made properly." },
  { year: "2022", title: "Closing the loop", text: "Every frame moves to certified sustainable timber and we launch a free repair service, because “lasts a lifetime” has to mean something." },
  { year: "Today", title: "Still the same bench", text: "Twenty-four thousand pieces later, nothing about the way we make has changed — only how many homes get to live with it." },
];

import Chair3D from "../motion/Chair3D";
import DustField from "../motion/DustField";

export default function Timeline() {
  return (
    <section id="story" className="relative overflow-hidden bg-ink py-24 text-white">
      <DustField count={700} opacity={0.6} />
      <div className="container-x relative grid gap-14 md:grid-cols-[1fr_1.4fr]">
        <div className="md:sticky md:top-28 md:self-start">
          <span className="eyebrow !text-white">
            <span className="num">03</span>
            <span className="bar" /> Our Story
          </span>
          <h2 data-split className="t-h2 mt-4 text-white">
            Sixteen Years, One
            <br />
            Obsession.
          </h2>
          <p className="mt-5 max-w-sm text-[16px] leading-[1.5] text-offwhite">
            From a single bench in a London garage to 24,000 homes across 40 countries — made the same slow, careful
            way the entire time.
          </p>
          <div className="mt-8 inline-block rounded-xl bg-white/[0.06] px-5 py-4">
            <p data-count className="text-[34px] font-bold leading-[1.5] tracking-[-0.05em] text-tan">24,000+</p>
            <p className="text-[12px] leading-[18px] text-white/50">Homes furnished to date</p>
          </div>
          <Chair3D className="mt-6 hidden h-[340px] w-full max-w-[380px] md:block" />
        </div>

        <ol data-stagger className="relative border-l border-white/10">
          <span data-line aria-hidden className="absolute -left-px top-0 h-full w-px origin-top bg-gradient-to-b from-accent via-accent/70 to-transparent" />
          {milestones.map((m) => (
            <li key={m.year} className="relative grid gap-2 border-b border-white/[0.06] py-8 pl-8 last:border-b-0 sm:grid-cols-[120px_1fr] sm:gap-6">
              <span className="absolute -left-[4px] top-10 h-2 w-2 rounded-full bg-accent ring-4 ring-accent/20" />
              <span className="text-[34px] font-bold leading-none tracking-[-0.05em] text-white/[0.32]">{m.year}</span>
              <div>
                <h3 className="font-heading text-[26px] font-semibold leading-[1.2] tracking-[-0.03em] text-white lg:text-[32px]">{m.title}</h3>
                <p className="mt-3 max-w-md text-[16px] leading-[1.5] text-white/[0.58]">{m.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
