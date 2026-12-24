"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import ArrowButton from "@/components/ArrowButton";
import SubHeading from "@/components/SubHeading";
import { lenisStore } from "@/components/motion/MotionProvider";
import { CONTACT } from "@/lib/contact";
import {
  ADVISE,
  budgets,
  MATERIALS,
  PIECES,
  ROOMS,
  SHORT,
  STEPS,
  TIMELINES,
  type MaterialGroup,
  type PieceId,
  type RoomId,
} from "@/lib/customQuiz";
import s from "./CustomQuiz.module.css";

type Answers = {
  piece?: PieceId;
  room?: RoomId;
  details: Record<string, string>;
  idea: string;
  dims: { w: string; d: string; h: string };
  materials: Partial<Record<MaterialGroup, string>>;
  budget?: string;
  timeline?: string;
  link: string;
  name: string;
  email: string;
  phone: string;
  location: string;
  notes: string;
};

const EMPTY: Answers = { details: {}, idea: "", dims: { w: "", d: "", h: "" }, materials: {}, link: "", name: "", email: "", phone: "", location: "", notes: "" };
const GROUP_ORDER: MaterialGroup[] = ["upholstery", "wood", "top", "metal"];
const LAST = STEPS.length - 1;

const field =
  "w-full rounded-xl border border-line bg-white px-4 py-3.5 text-[15px] text-ink transition-colors placeholder:text-muted hover:border-ink/30 focus:border-ink focus:outline-none";
const fieldLabel = "mb-2 block text-[12px] font-semibold uppercase tracking-[0.12em] text-muted";
const qLabel = "font-heading text-[16px] font-bold uppercase leading-[1.2] tracking-[-0.03em] text-ink sm:text-[17px]";

function Recommended() {
  return (
    <span className="pointer-events-none absolute -top-2 right-3 rounded-full border border-accent/25 bg-ivory px-2 py-[2px] text-[9.5px] font-bold uppercase leading-[1.3] tracking-[0.1em] text-accent">
      Recommended
    </span>
  );
}

/** An answer card: a real radio button underneath, so it works with the keyboard and screen readers. */
function Choice({
  name,
  value,
  checked,
  onPick,
  recommended,
  swatch,
}: {
  name: string;
  value: string;
  checked: boolean;
  onPick: (v: string) => void;
  recommended?: boolean;
  swatch?: string;
}) {
  return (
    <label className="group relative block cursor-pointer">
      <input type="radio" name={name} value={value} checked={checked} onChange={() => onPick(value)} className="peer sr-only" />
      <span className="flex h-full items-center gap-3 rounded-2xl border border-line bg-white px-4 py-3.5 transition-[border-color,background-color,box-shadow] duration-200 hover:border-ink/35 peer-checked:border-ink peer-checked:bg-cream peer-checked:shadow-[0_0_0_1px_var(--color-ink)] peer-focus-visible:ring-2 peer-focus-visible:ring-accent peer-focus-visible:ring-offset-2">
        <span className="grid h-[18px] w-[18px] shrink-0 place-items-center rounded-full border border-ink/25 transition-colors group-has-[input:checked]:border-ink group-has-[input:checked]:bg-ink">
          <svg viewBox="0 0 12 12" className="h-2.5 w-2.5 text-white opacity-0 transition-opacity group-has-[input:checked]:opacity-100" aria-hidden>
            <path d="M2.5 6.2 5 8.6l4.5-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        {swatch && (
          <span
            className={`h-6 w-6 shrink-0 rounded-full border border-ink/10 ${swatch === "transparent" ? s.none : ""}`}
            style={swatch === "transparent" ? undefined : { background: swatch }}
            aria-hidden
          />
        )}
        <span className="min-w-0 flex-1 text-[14.5px] font-medium leading-[1.3] text-ink">{value}</span>
        {recommended && <Recommended />}
      </span>
    </label>
  );
}

function Question({
  name,
  label,
  options,
  value,
  onPick,
  recommended,
  swatches,
  note,
  cols = "sm:grid-cols-2",
}: {
  name: string;
  label: string;
  options: string[];
  value?: string;
  onPick: (v: string) => void;
  recommended?: string;
  swatches?: Record<string, string>;
  note?: string;
  cols?: string;
}) {
  return (
    <fieldset>
      <legend className={`${qLabel} mb-3.5`}>
        {label}
        {note && <span className="ml-2 font-sans text-[13px] font-normal normal-case tracking-normal text-muted">{note}</span>}
      </legend>
      <div className={`grid gap-2.5 ${cols}`}>
        {options.map((o) => (
          <Choice key={o} name={name} value={o} checked={value === o} onPick={onPick} recommended={o === recommended} swatch={swatches?.[o]} />
        ))}
      </div>
    </fieldset>
  );
}

/**
 * Custom Furniture quiz: six short steps. The piece chosen first decides what comes next —
 * which rooms, size and style questions, materials and budget ranges are shown and recommended.
 * Sending opens the visitor's email app with the full brief, addressed to the studio.
 */
export default function CustomQuiz() {
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);
  const [a, setA] = useState<Answers>(EMPTY);
  const [err, setErr] = useState("");
  const card = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const auto = useRef<ReturnType<typeof setTimeout>>(undefined);
  const first = useRef(true);

  const piece = PIECES.find((p) => p.id === a.piece);
  const groups: MaterialGroup[] = piece ? (piece.id === "other" ? GROUP_ORDER : GROUP_ORDER.filter((g) => g in piece.materials)) : [];
  const budget = piece ? budgets(piece) : null;

  // Bring the card into view and move focus to the new question whenever the step changes.
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    heading.current?.focus({ preventScroll: true });
    const el = card.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top;
    if (top < 80 || top > innerHeight * 0.5) {
      if (lenisStore.current) lenisStore.current.scrollTo(el, { offset: -110 });
      else el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [step, done]);
  useEffect(() => () => clearTimeout(auto.current), []);

  const set = (patch: Partial<Answers>) => {
    setErr("");
    setA((c) => ({ ...c, ...patch }));
  };

  /** What's missing on a step, or "" when it's complete. */
  const missing = (i: number): string => {
    if (i === 0) return a.piece ? "" : "Choose the piece you'd like made.";
    if (i === 1) return a.room ? "" : "Choose the room it's for.";
    if (i === 2) {
      if (!piece) return "Choose a piece first.";
      if (piece.id === "other") return a.idea.trim().length >= 10 ? "" : "Tell us a little about your idea (a sentence is plenty).";
      const q = piece.questions.find((q) => !a.details[q.id]);
      return q ? `Please answer: ${q.label}` : "";
    }
    if (i === 3) {
      const g = groups.find((g) => !a.materials[g]);
      return g ? `Please choose a ${MATERIALS[g].label.toLowerCase()} (or "${ADVISE}").` : "";
    }
    if (i === 4) return !a.budget ? "Choose a budget range." : !a.timeline ? "Choose when you'd like it." : "";
    if (!a.name.trim()) return "Please add your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(a.email.trim())) return "Please add a valid email address.";
    return "";
  };

  const go = (i: number) => {
    clearTimeout(auto.current);
    setErr("");
    setStep(i);
  };

  const next = () => {
    const m = missing(step);
    if (m) return setErr(m);
    if (step < LAST) return go(step + 1);
    send();
  };

  /** Single-question steps move on by themselves after a pick. */
  const pickAndGo = (patch: Partial<Answers>) => {
    set(patch);
    clearTimeout(auto.current);
    auto.current = setTimeout(() => setStep((c) => Math.min(c + 1, LAST)), 320);
  };

  const choosePiece = (id: PieceId) => {
    // A different piece means different questions, so its answers start fresh.
    if (id !== a.piece) pickAndGo({ piece: id, details: {}, materials: {}, budget: undefined, idea: a.idea });
    else pickAndGo({});
  };

  const useSuggestions = () => {
    if (!piece) return;
    if (step === 2) {
      const d = { ...a.details };
      piece.questions.forEach((q) => (d[q.id] ||= q.recommended ?? q.options[0]));
      set({ details: d });
    } else if (step === 3) {
      const m = { ...a.materials };
      groups.forEach((g) => (m[g] ||= piece.materials[g] ?? ADVISE));
      set({ materials: m });
    }
  };

  /** The brief as label/value pairs: shown beside the quiz and sent in the email. */
  const brief: [string, string][] = [];
  if (piece) brief.push(["Piece", piece.label]);
  if (a.room) brief.push(["Room", ROOMS.find((r) => r.id === a.room)!.label]);
  if (piece?.id === "other" && a.idea.trim()) brief.push(["Idea", a.idea.trim()]);
  piece?.questions.forEach((q) => a.details[q.id] && brief.push([SHORT[q.id] ?? q.label, a.details[q.id]]));
  const dims = [a.dims.w && `W ${a.dims.w}`, a.dims.d && `D ${a.dims.d}`, a.dims.h && `H ${a.dims.h}`].filter(Boolean).join(" × ");
  if (dims) brief.push(["Size (cm)", dims]);
  groups.forEach((g) => a.materials[g] && brief.push([MATERIALS[g].label, a.materials[g]!]));
  if (a.budget) brief.push(["Budget", a.budget + (piece?.budgetNote ? ` ${piece.budgetNote}` : "")]);
  if (a.timeline) brief.push(["Timing", a.timeline]);
  if (a.link.trim()) brief.push(["Reference", a.link.trim()]);

  const send = () => {
    const lines = [
      "Hello Furnishow,",
      "",
      "I'd like a custom piece made. Here's my brief:",
      "",
      ...brief.map(([k, v]) => `${k}: ${v}`),
      "",
      `Name: ${a.name.trim()}`,
      `Email: ${a.email.trim()}`,
      ...(a.phone.trim() ? [`Phone: ${a.phone.trim()}`] : []),
      ...(a.location.trim() ? [`Location: ${a.location.trim()}`] : []),
      ...(a.notes.trim() ? ["", `Notes: ${a.notes.trim()}`] : []),
    ];
    const body = lines.join("\n");
    const subject = `Custom ${piece?.label.toLowerCase() ?? "furniture"} brief from ${a.name.trim()}`;
    window.location.assign(`mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`);
    setDone(true);
  };

  const restart = () => {
    setA(EMPTY);
    setDone(false);
    go(0);
  };

  const pct = done ? 100 : Math.round(((step + 1) / STEPS.length) * 100);

  return (
    <section className="bg-ivory pb-24 pt-12 sm:pb-32 sm:pt-16">
      <div className="container-x">
        {/* Intro */}
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,420px)] lg:items-end">
          <div>
            <SubHeading>Custom furniture</SubHeading>
            <h1 className="mt-5 font-heading text-[clamp(34px,6vw,84px)] font-bold uppercase leading-[0.95] tracking-[-0.05em] text-ink">
              Design your piece,
              <br />
              step by step.
            </h1>
          </div>
          <div>
            <p className="text-[16px] leading-[1.6] text-body">
              Answer a few quick questions and we&rsquo;ll recommend the right size, materials and budget as you go. Our makers reply with ideas and a
              quote within two working days.
            </p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {["6 quick steps", "About 2 minutes", "Free design consultation"].map((t) => (
                <li key={t} className="rounded-full border border-line bg-white px-3.5 py-1.5 text-[12.5px] font-medium text-ink">
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 grid gap-6 lg:mt-14 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] lg:items-start lg:gap-8">
          {/* Quiz card */}
          <div ref={card} className="rounded-[28px] border border-line bg-white/70 p-5 shadow-[0_30px_80px_-50px_rgba(12,11,10,.35)] sm:p-10">
            {/* Progress */}
            <div className="mb-8">
              <div className="flex items-center justify-between gap-4 text-[13px]">
                <span className="font-heading font-bold uppercase tracking-[-0.02em] text-ink">
                  {done ? "Brief ready" : `Step ${step + 1} of ${STEPS.length}`}
                  {!done && <span className="ml-2 font-sans font-medium normal-case tracking-normal text-muted">· {STEPS[step]}</span>}
                </span>
                <span className="tabular-nums text-muted">{pct}%</span>
              </div>
              <div className="mt-3 h-[3px] overflow-hidden rounded-full bg-line" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct} aria-label="Quiz progress">
                <div className="h-full rounded-full bg-ink transition-[width] duration-500 ease-out" style={{ width: `${pct}%` }} />
              </div>
              {/* Step names: completed ones can be revisited */}
              <ol className="mt-4 hidden gap-1 sm:flex">
                {STEPS.map((n, i) => {
                  const reach = !done && i < step;
                  return (
                    <li key={n} className="flex-1">
                      <button
                        type="button"
                        disabled={!reach}
                        onClick={() => go(i)}
                        aria-current={!done && i === step ? "step" : undefined}
                        className={`w-full truncate text-left text-[11.5px] font-semibold uppercase tracking-[0.08em] transition-colors ${
                          !done && i === step ? "text-ink" : reach || done ? "cursor-pointer text-accent hover:text-ink" : "text-muted/70"
                        } disabled:cursor-default`}
                      >
                        {n}
                      </button>
                    </li>
                  );
                })}
              </ol>
            </div>

            {done ? (
              <div key="done" className={s.step}>
                <SubHeading>Thank you</SubHeading>
                <h2 ref={heading} tabIndex={-1} className="mt-4 font-heading text-[clamp(28px,3.4vw,44px)] font-bold uppercase leading-[1.02] tracking-[-0.05em] text-ink outline-none">
                  Your brief is ready, {a.name.trim().split(" ")[0]}.
                </h2>
                <p className="mt-4 max-w-[560px] text-[15.5px] leading-[1.6] text-body">
                  Your email app should have opened with everything filled in &mdash; just press send. We&rsquo;ll reply within two working days with ideas,
                  sketches and a quote. If nothing opened, email us at{" "}
                  <a href={`mailto:${CONTACT.email}`} className="font-semibold text-ink underline underline-offset-4">
                    {CONTACT.email}
                  </a>
                  .
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <ArrowButton href="/shop">Explore the collection</ArrowButton>
                  <button type="button" onClick={send} className="text-[14px] font-semibold text-ink underline underline-offset-4 hover:text-accent">
                    Open the email again
                  </button>
                  <button type="button" onClick={restart} className="text-[14px] font-semibold text-muted hover:text-ink">
                    Start a new brief
                  </button>
                </div>
              </div>
            ) : (
              <form
                noValidate
                onSubmit={(e) => {
                  e.preventDefault();
                  next();
                }}
              >
                <div key={step} className={s.step}>
                  {step === 0 && (
                    <>
                      <StepHead ref={heading} title="What would you like made?" text="Pick the piece closest to your idea. Everything after this is tailored to it." />
                      <fieldset>
                        <legend className="sr-only">Piece</legend>
                        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-5">
                          {PIECES.map((p) => (
                            <label key={p.id} className="group relative block cursor-pointer">
                              <input type="radio" name="piece" value={p.id} checked={a.piece === p.id} onChange={() => choosePiece(p.id)} className="peer sr-only" />
                              <span className="flex h-full flex-col rounded-2xl border border-line bg-white p-2.5 transition-[border-color,box-shadow] duration-200 hover:border-ink/35 peer-checked:border-ink peer-checked:shadow-[0_0_0_1px_var(--color-ink)] peer-focus-visible:ring-2 peer-focus-visible:ring-accent peer-focus-visible:ring-offset-2">
                                <span className="relative block aspect-[4/3] overflow-hidden rounded-xl bg-sand transition-colors group-has-[input:checked]:bg-cream">
                                  <Image src={p.img} alt="" fill sizes="(min-width:1280px) 160px, (min-width:640px) 30vw, 45vw" className="object-contain p-2.5 transition-transform duration-500 group-hover:scale-[1.06]" />
                                </span>
                                <span className="mt-3 px-1 font-heading text-[13.5px] font-bold uppercase leading-[1.15] tracking-[-0.03em] text-ink">{p.label}</span>
                                <span className="mt-1 px-1 pb-1 text-[12px] leading-[1.35] text-muted">{p.note}</span>
                              </span>
                            </label>
                          ))}
                        </div>
                      </fieldset>
                    </>
                  )}

                  {step === 1 && piece && (
                    <>
                      <StepHead
                        ref={heading}
                        title="Which room is it for?"
                        text={piece.rooms.length ? `We've marked where a ${piece.label.toLowerCase()} usually lives, but any room works.` : "This helps us suggest sizes and finishes."}
                      />
                      <Question
                        name="room"
                        label="Room"
                        options={[...ROOMS].sort((x, y) => +piece.rooms.includes(y.id) - +piece.rooms.includes(x.id)).map((r) => r.label)}
                        value={ROOMS.find((r) => r.id === a.room)?.label}
                        recommended={ROOMS.find((r) => r.id === piece.rooms[0])?.label}
                        onPick={(v) => pickAndGo({ room: ROOMS.find((r) => r.label === v)!.id })}
                      />
                    </>
                  )}

                  {step === 2 && piece && (
                    <>
                      <StepHead
                        ref={heading}
                        title={piece.id === "other" ? "Tell us your idea" : `Your ${piece.label.toLowerCase()}`}
                        text={piece.id === "other" ? "Describe what you have in mind. Rough is fine." : "Choose what fits your space. Our usual choice is marked."}
                        action={piece.questions.length ? <SuggestButton onClick={useSuggestions} /> : undefined}
                      />
                      <div className="space-y-8">
                        {piece.id === "other" ? (
                          <label className="block">
                            <span className={fieldLabel}>Your idea *</span>
                            <textarea
                              value={a.idea}
                              onChange={(e) => set({ idea: e.target.value })}
                              rows={4}
                              placeholder="e.g. A low walnut bench for the end of our bed, with a cushioned top"
                              className={`${field} resize-y`}
                            />
                          </label>
                        ) : (
                          piece.questions.map((q) => (
                            <Question
                              key={q.id}
                              name={q.id}
                              label={q.label}
                              options={q.options}
                              value={a.details[q.id]}
                              recommended={q.recommended}
                              onPick={(v) => set({ details: { ...a.details, [q.id]: v } })}
                              cols={q.options.length > 3 ? "grid-cols-2 sm:grid-cols-3" : "sm:grid-cols-3"}
                            />
                          ))
                        )}
                        <div>
                          <p className={`${qLabel} mb-1`}>
                            Know your measurements? <span className="font-sans text-[13px] font-normal normal-case tracking-normal text-muted">Optional, in cm</span>
                          </p>
                          <p className="mb-3.5 text-[13.5px] text-muted">Skip it if you&rsquo;re not sure &mdash; we&rsquo;ll measure with you.</p>
                          <div className="grid grid-cols-3 gap-2.5">
                            {(["w", "d", "h"] as const).map((k) => (
                              <label key={k} className="block">
                                <span className={fieldLabel}>{{ w: "Width", d: "Depth", h: "Height" }[k]}</span>
                                <input
                                  inputMode="numeric"
                                  value={a.dims[k]}
                                  onChange={(e) => set({ dims: { ...a.dims, [k]: e.target.value.replace(/[^\d.]/g, "").slice(0, 5) } })}
                                  placeholder="cm"
                                  className={field}
                                />
                              </label>
                            ))}
                          </div>
                        </div>
                      </div>
                    </>
                  )}

                  {step === 3 && piece && (
                    <>
                      <StepHead
                        ref={heading}
                        title="Materials & finish"
                        text={`What we'd suggest for a ${piece.label.toLowerCase()} is marked. Not sure? Choose "${ADVISE}" and we'll bring samples.`}
                        action={<SuggestButton onClick={useSuggestions} />}
                      />
                      <div className="space-y-8">
                        {groups.map((g) => {
                          const opts = [...MATERIALS[g].options.map((o) => o.name), ADVISE];
                          return (
                            <Question
                              key={g}
                              name={g}
                              label={MATERIALS[g].label}
                              options={opts}
                              value={a.materials[g]}
                              recommended={piece.materials[g] ?? ADVISE}
                              swatches={Object.fromEntries(MATERIALS[g].options.map((o) => [o.name, o.swatch]))}
                              onPick={(v) => set({ materials: { ...a.materials, [g]: v } })}
                              cols="grid-cols-1 min-[420px]:grid-cols-2 sm:grid-cols-3"
                            />
                          );
                        })}
                      </div>
                    </>
                  )}

                  {step === 4 && piece && budget && (
                    <>
                      <StepHead ref={heading} title="Budget & timing" text="Prices for a handmade piece vary with size and materials. The usual range is marked." />
                      <div className="space-y-8">
                        <Question
                          name="budget"
                          label="Your budget"
                          note={piece.budgetNote}
                          options={budget.options}
                          value={a.budget}
                          recommended={budget.recommended}
                          onPick={(v) => set({ budget: v })}
                        />
                        <Question name="timeline" label="When would you like it?" options={TIMELINES} value={a.timeline} onPick={(v) => set({ timeline: v })} />
                        <label className="block">
                          <span className={fieldLabel}>Inspiration link (optional)</span>
                          <input value={a.link} onChange={(e) => set({ link: e.target.value })} placeholder="Pinterest, Instagram or any photo link" className={field} />
                        </label>
                      </div>
                    </>
                  )}

                  {step === 5 && (
                    <>
                      <StepHead ref={heading} title="Where should we send ideas?" text="We'll reply with sketches, material suggestions and a quote. No spam, ever." />
                      <div className="grid gap-4 sm:grid-cols-2">
                        <label className="block">
                          <span className={fieldLabel}>Name *</span>
                          <input autoComplete="name" value={a.name} onChange={(e) => set({ name: e.target.value })} placeholder="Your full name" className={field} />
                        </label>
                        <label className="block">
                          <span className={fieldLabel}>Email *</span>
                          <input type="email" autoComplete="email" value={a.email} onChange={(e) => set({ email: e.target.value })} placeholder="you@example.com" className={field} />
                        </label>
                        <label className="block">
                          <span className={fieldLabel}>Phone (optional)</span>
                          <input type="tel" autoComplete="tel" value={a.phone} onChange={(e) => set({ phone: e.target.value })} placeholder="For a quick call" className={field} />
                        </label>
                        <label className="block">
                          <span className={fieldLabel}>City / area (optional)</span>
                          <input autoComplete="address-level2" value={a.location} onChange={(e) => set({ location: e.target.value })} placeholder="Where it will be delivered" className={field} />
                        </label>
                        <label className="block sm:col-span-2">
                          <span className={fieldLabel}>Anything else? (optional)</span>
                          <textarea
                            rows={3}
                            value={a.notes}
                            onChange={(e) => set({ notes: e.target.value })}
                            placeholder="Stairs or narrow doors, pets, colours you love…"
                            className={`${field} resize-y`}
                          />
                        </label>
                      </div>
                    </>
                  )}
                </div>

                {/* Footer */}
                <p role="alert" className="mt-6 min-h-[20px] text-[13.5px] font-medium text-accent">
                  {err}
                </p>
                <div className="mt-3 flex items-center justify-between gap-4 border-t border-line pt-6">
                  {step > 0 ? (
                    <button type="button" onClick={() => go(step - 1)} className="group inline-flex items-center gap-2.5 text-[14px] font-semibold text-ink">
                      <span className="grid h-10 w-10 place-items-center rounded-full border border-line bg-white transition-colors group-hover:border-ink group-hover:bg-ink group-hover:text-white">
                        <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                          <path d="M16 10H4m5-5-5 5 5 5" />
                        </svg>
                      </span>
                      Back
                    </button>
                  ) : (
                    <span />
                  )}
                  <ArrowButton type="submit">{step === LAST ? "Send my brief" : "Continue"}</ArrowButton>
                </div>
              </form>
            )}
          </div>

          {/* The brief so far */}
          <aside className="lg:sticky lg:top-28" aria-label="Your brief so far">
            <div className="rounded-[28px] bg-sand p-5 sm:p-7">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-cream">
                {piece ? (
                  <Image key={piece.id} src={piece.img} alt={piece.label} fill sizes="(min-width:1024px) 400px, 90vw" className={`object-contain p-6 ${s.pop}`} />
                ) : (
                  <div className="absolute inset-0 grid place-items-center p-6 text-center">
                    <p className="max-w-[240px] text-[14px] leading-[1.5] text-muted">Choose a piece to start your brief. It builds here as you answer.</p>
                  </div>
                )}
              </div>
              <div className="mt-6 flex items-center justify-between">
                <SubHeading>Your brief</SubHeading>
                <span className="text-[12px] font-medium text-muted">{brief.length ? `${brief.length} answer${brief.length > 1 ? "s" : ""}` : "Empty"}</span>
              </div>
              <dl className="mt-4 divide-y divide-ink/10 border-t border-ink/10">
                {(brief.length ? brief : [["Piece", "—"] as [string, string]]).map(([k, v]) => (
                  <div key={k} className="flex items-baseline justify-between gap-4 py-2.5">
                    <dt className="shrink-0 text-[12.5px] text-muted">{k}</dt>
                    <dd className="min-w-0 break-words text-right font-heading text-[13.5px] font-semibold tracking-[-0.02em] text-ink">{v}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-5 text-[12.5px] leading-[1.5] text-muted">
                Prefer to talk? Call {CONTACT.phone} or email{" "}
                <a href={`mailto:${CONTACT.email}`} className="font-semibold text-ink hover:text-accent">
                  {CONTACT.email}
                </a>
                .
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

function StepHead({ ref, title, text, action }: { ref: React.Ref<HTMLHeadingElement>; title: string; text: string; action?: React.ReactNode }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div className="max-w-[560px]">
        <h2 ref={ref} tabIndex={-1} className="font-heading text-[clamp(26px,3vw,38px)] font-bold uppercase leading-[1.02] tracking-[-0.05em] text-ink outline-none">
          {title}
        </h2>
        <p className="mt-3 text-[15px] leading-[1.55] text-body">{text}</p>
      </div>
      {action}
    </div>
  );
}

function SuggestButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-white px-4 py-2 text-[13px] font-semibold text-ink transition-colors hover:border-ink hover:bg-ink hover:text-white"
    >
      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden>
        <path d="M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9 4.9 19.1" />
      </svg>
      Use our suggestions
    </button>
  );
}
