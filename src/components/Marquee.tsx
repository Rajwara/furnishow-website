import { Asterisk } from "lucide-react";

const words = ["Handcrafted in 14 days", "Solid oak & walnut", "10-year frame warranty", "White-glove delivery", "Sustainably sourced", "Made to be handed down"];

/** Endless ticker strip between sections. Pure CSS, pauses on hover. */
export default function Marquee() {
  const row = [...words, ...words];
  return (
    <div className="group overflow-hidden border-y border-line bg-cream py-5" aria-label={words.join(", ")}>
      <div className="animate-marquee flex w-max group-hover:[animation-play-state:paused]" aria-hidden>
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0 items-center">
            {row.map((w, i) => (
              <span key={i} className="flex items-center gap-8 px-4 font-heading text-[length:var(--heading-4)] font-bold uppercase tracking-[-0.04em] text-ink/80 md:text-[length:var(--heading-3)]">
                {w}
                <Asterisk className="h-6 w-6 text-accent" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
