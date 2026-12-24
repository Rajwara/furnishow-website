"use client";

import Image from "next/image";
import { useState } from "react";
import { CONTACT, CONTACT_IMAGES } from "@/lib/contact";
import SocialIcon from "@/components/SocialIcon";
import ArrowButton from "../ArrowButton";
import SubHeading from "../SubHeading";
import c from "./ContactTwo.module.css";

const fields = [
  { name: "name", label: "Full name", type: "text", auto: "name", required: true },
  { name: "email", label: "Email address", type: "email", auto: "email", required: true },
  { name: "phone", label: "Phone number", type: "tel", auto: "tel", required: false },
  { name: "subject", label: "Subject", type: "text", auto: "off", required: false },
] as const;

const TOPICS = ["General question", "Studio visit", "An order", "Custom piece", "Trade & projects"] as const;

/** A frosted-glass field whose label floats up when it has focus or a value. */
function Field({
  name,
  label,
  type = "text",
  auto,
  required,
  textarea,
  error,
  onInput,
  className = "",
}: {
  name: string;
  label: string;
  type?: string;
  auto?: string;
  required?: boolean;
  textarea?: boolean;
  error?: string;
  onInput: () => void;
  className?: string;
}) {
  const id = `c2-${name}`;
  const common = {
    id,
    name,
    placeholder: " ",
    required,
    onInput,
    "aria-invalid": !!error,
    "aria-describedby": error ? `${id}-err` : undefined,
    className: `peer block w-full rounded-2xl border bg-white/55 px-4 pb-2.5 pt-6 text-[15px] text-ink outline-none transition-[border-color,background-color,box-shadow] duration-200 placeholder:text-transparent hover:bg-white/75 focus:bg-white/90 focus:shadow-[0_0_0_4px_rgba(12,11,10,.06)] ${
      error ? "border-[#ba0f26]/60" : "border-white/80 focus:border-ink"
    }`,
  };
  return (
    <div className={className}>
      <div className="relative">
        {textarea ? <textarea {...common} rows={4} className={`${common.className} resize-none`} /> : <input {...common} type={type} autoComplete={auto} />}
        <label
          htmlFor={id}
          className="pointer-events-none absolute left-4 top-2.5 text-[11.5px] font-semibold uppercase tracking-[0.08em] text-body transition-all duration-200 peer-placeholder-shown:top-[18px] peer-placeholder-shown:text-[15px] peer-placeholder-shown:font-normal peer-placeholder-shown:normal-case peer-placeholder-shown:tracking-normal peer-focus:top-2.5 peer-focus:text-[11.5px] peer-focus:font-semibold peer-focus:uppercase peer-focus:tracking-[0.08em] peer-focus:text-ink"
        >
          {label}
          {required && " *"}
        </label>
      </div>
      {error && (
        <p id={`${id}-err`} className="mt-1.5 pl-4 text-[12.5px] font-medium text-[#ba0f26]">
          {error}
        </p>
      )}
    </div>
  );
}

/** The two heading lines. The copy over the photo is white, the rest is ink. */
function Heading({ white = false }: { white?: boolean }) {
  return (
    <h1
      aria-hidden={white || undefined}
      className={`absolute left-[4%] top-[clamp(70px,9vw,130px)] font-heading text-[clamp(30px,7vw,104px)] max-md:text-[9.5vw] font-bold uppercase leading-[0.98] tracking-[-0.05em] ${white ? "text-white" : "text-ink"}`}
    >
      <span className="c2-line block">Our doors are</span>
      <span className="c2-line block pl-[1.3em]">always open.</span>
    </h1>
  );
}

/**
 * Contact 2: a bright room with a cut-out chair in front, "Our doors are always open." across
 * both (white where it crosses the photo), then a contact form card and the studio details.
 * Sending opens the visitor's email app with the message filled in, addressed to CONTACT.email.
 */
export default function ContactTwo() {
  const [sent, setSent] = useState(false);
  const [topic, setTopic] = useState<string>(TOPICS[0]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const clearError = (k: string) =>
    errors[k] &&
    setErrors((all) => {
      const next = { ...all };
      delete next[k];
      return next;
    });

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const errs: Record<string, string> = {};
    if (!d.name?.trim()) errs.name = "Please tell us your name.";
    if (!/^\S+@\S+\.\S+$/.test(d.email?.trim() ?? "")) errs.email = "Please enter a valid email address.";
    if (!d.message?.trim()) errs.message = "Please write a short message.";
    setErrors(errs);
    if (Object.keys(errs).length) {
      e.currentTarget.querySelector<HTMLElement>(`[name="${Object.keys(errs)[0]}"]`)?.focus();
      return;
    }
    const body = [`Name: ${d.name}`, `Email: ${d.email}`, d.phone ? `Phone: ${d.phone}` : null, `Topic: ${topic}`, "", d.message].filter((l) => l !== null).join("\n");
    window.location.assign(`mailto:${CONTACT.email}?subject=${encodeURIComponent(d.subject || `${topic}: enquiry from ${d.name}`)}&body=${encodeURIComponent(body)}`);
    setSent(true);
  };

  return (
    <section className="c2 relative overflow-hidden bg-cream pb-24">
      <div className="container-x relative">
        {/* ---- top: photo, chair and heading ---- */}
        <div className="relative h-[clamp(420px,46vw,640px)]">
          <div className="c2-photo absolute right-0 top-0 h-[78%] w-[66%] overflow-hidden rounded-b-[28px] max-md:w-[82%]">
            <Image src={CONTACT_IMAGES.room} alt="A bright Furnishow living room" fill priority sizes="66vw" className="object-cover" />
            <div className="absolute inset-0 bg-black/10" />
          </div>

          {/* heading twice: ink everywhere, white clipped to the photo's box */}
          <Heading />
          <div className="pointer-events-none absolute inset-0 [clip-path:inset(0_0_22%_34%_round_0_0_28px_28px)] max-md:[clip-path:inset(0_0_22%_18%_round_0_0_28px_28px)]">
            <Heading white />
          </div>

          <div className="c2-chair pointer-events-none absolute bottom-[0%] left-[63%] z-[2] h-[66%] w-auto max-md:left-[52%] max-md:h-[50%]">
            <div className="relative h-full aspect-[925/1290] drop-shadow-[0_36px_36px_rgba(60,40,20,0.22)]">
              <Image src={CONTACT_IMAGES.chair} alt="" fill sizes="320px" className="object-contain" />
            </div>
          </div>

          {/* vertical "drop us a line" marker */}
          <a href="#contact-form" className="absolute bottom-[14%] left-0 hidden items-center gap-3 text-[12px] uppercase tracking-[0.12em] text-body [writing-mode:vertical-rl] rotate-180 hover:text-ink md:flex">
            <span className="h-10 w-px bg-ink/40" /> Drop us a line
          </a>
        </div>

        {/* ---- bottom: form card and details ---- */}
        <div className="relative z-[3] mt-6 grid gap-12 md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] md:gap-16 lg:pl-[6%]">
          {CONTACT_IMAGES.plant && (
            <div className="pointer-events-none absolute -left-[6%] -top-[30%] hidden h-[130%] w-[22%] lg:block">
              <Image src={CONTACT_IMAGES.plant} alt="" fill sizes="22vw" className="object-contain object-left-bottom" />
            </div>
          )}

          {/* warm glows behind the glass card */}
          <div className="pointer-events-none absolute -left-[8%] top-[-6%] h-[115%] w-[70%] max-md:w-full" aria-hidden>
            <span className={`absolute left-[4%] top-[6%] h-[46%] w-[52%] rounded-full bg-[#d6ab80] opacity-75 blur-[70px] ${c.blob}`} />
            <span className={`absolute bottom-[4%] right-[6%] h-[44%] w-[48%] rounded-full bg-[#b07a50] opacity-50 blur-[80px] ${c.blob}`} style={{ animationDelay: "-6s" }} />
            <span className={`absolute left-[34%] top-[38%] h-[30%] w-[34%] rounded-full bg-white opacity-80 blur-[60px] ${c.blob}`} style={{ animationDelay: "-3s" }} />
          </div>

          <div
            id="contact-form"
            className="c2-card relative scroll-mt-28 overflow-hidden rounded-[28px] border border-white/70 bg-white/45 p-7 shadow-[0_40px_90px_-50px_rgba(80,50,25,.55),inset_0_1px_0_rgba(255,255,255,.9)] backdrop-blur-2xl backdrop-saturate-150 sm:p-11"
          >
            {/* glass sheen */}
            <span className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,.65),rgba(255,255,255,0)_45%)]" aria-hidden />
            <div className="relative">
              {sent ? (
                <div role="status" className="py-6">
                  <span className="grid h-14 w-14 place-items-center rounded-full bg-ink text-white">
                    <svg viewBox="0 0 12 12" className="h-5 w-5" aria-hidden>
                      <path d="M2.5 6.2 5 8.6l4.5-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  <h2 className="mt-6 font-heading text-[length:var(--heading-3)] font-bold uppercase leading-[1.05] tracking-[-0.04em]">Almost there</h2>
                  <p className="t-body mt-3 max-w-[420px]">
                    Your email app should have opened with your message ready &mdash; just press send. If nothing opened, write to{" "}
                    <a href={`mailto:${CONTACT.email}`} className="font-semibold text-ink underline underline-offset-4">
                      {CONTACT.email}
                    </a>
                    .
                  </p>
                  <button type="button" onClick={() => setSent(false)} className="mt-7 text-[14px] font-semibold text-ink underline underline-offset-4 hover:text-accent">
                    Write another message
                  </button>
                </div>
              ) : (
                <>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <SubHeading>Contact form</SubHeading>
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/60 px-3 py-1 text-[12px] font-semibold text-ink">
                      <span className="relative flex h-2 w-2">
                        <span className="absolute inset-0 animate-ping rounded-full bg-emerald-500/60" />
                        <span className="relative h-2 w-2 rounded-full bg-emerald-500" />
                      </span>
                      Replies within one working day
                    </span>
                  </div>
                  <h2 className="mt-5 font-heading text-[length:var(--heading-3)] font-bold uppercase leading-[1.05] tracking-[-0.04em]">Tell us about your space</h2>
                  <p className="t-body mt-3 max-w-[420px]">A few details help us come back with the right answer, first time.</p>

                  <form onSubmit={submit} noValidate className="mt-8">
                    <fieldset>
                      <legend className="mb-3 text-[12px] font-semibold uppercase tracking-[0.12em] text-body">What&rsquo;s it about?</legend>
                      <div className="flex flex-wrap gap-2">
                        {TOPICS.map((t) => (
                          <label key={t} className="cursor-pointer">
                            <input type="radio" name="topic" value={t} checked={topic === t} onChange={() => setTopic(t)} className="peer sr-only" />
                            <span className="inline-block rounded-full border border-white/80 bg-white/50 px-4 py-2 text-[13px] font-semibold text-ink transition-colors hover:bg-white peer-checked:border-ink peer-checked:bg-ink peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-accent">
                              {t}
                            </span>
                          </label>
                        ))}
                      </div>
                    </fieldset>

                    <div className="mt-6 grid gap-4 sm:grid-cols-2">
                      {fields.map((f) => (
                        <Field key={f.name} {...f} error={errors[f.name]} onInput={() => clearError(f.name)} />
                      ))}
                      <Field name="message" label="Your message" required textarea error={errors.message} onInput={() => clearError("message")} className="sm:col-span-2" />
                    </div>

                    <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
                      <p className="max-w-[260px] text-[12.5px] leading-[1.5] text-body">
                        * Required. We only use your details to reply to you.
                      </p>
                      <ArrowButton type="submit">Send message</ArrowButton>
                    </div>
                  </form>
                </>
              )}
            </div>
          </div>

          <aside className="c2-card pt-2 md:pt-20 lg:pl-[8%]">
            <h2 className="font-heading text-[length:var(--heading-4)] font-bold uppercase tracking-[-0.03em]">{CONTACT.name}</h2>
            <dl className="mt-8 grid gap-7 text-[15px] leading-[1.6] text-ink-2">
              <div>
                <dt className="text-[12px] font-semibold uppercase tracking-[0.12em] text-body">Address</dt>
                <dd className="mt-1.5">
                  {CONTACT.address.map((l) => (
                    <span key={l} className="block">
                      {l}
                    </span>
                  ))}
                </dd>
              </div>
              <div>
                <dt className="text-[12px] font-semibold uppercase tracking-[0.12em] text-body">Email us</dt>
                <dd className="mt-1.5">
                  <a href={`mailto:${CONTACT.email}`} className="underline-offset-4 hover:underline">
                    {CONTACT.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-[12px] font-semibold uppercase tracking-[0.12em] text-body">Call us</dt>
                <dd className="mt-1.5">
                  <a href={`tel:${CONTACT.phone.replace(/\s/g, "")}`} className="underline-offset-4 hover:underline">
                    {CONTACT.phone}
                  </a>
                  <span className="mt-1 block italic text-body">{CONTACT.hours}</span>
                </dd>
              </div>
            </dl>
            <ul className="mt-8 flex gap-2.5">
              {CONTACT.socials.map((s) => (
                <li key={s.short}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.label}
                    className="grid h-10 w-10 place-items-center rounded-full border border-line text-ink transition-colors hover:border-ink hover:bg-ink hover:text-white"
                  >
                    <SocialIcon name={s.label} className="h-4 w-4" />
                  </a>
                </li>
              ))}
            </ul>
            <ArrowButton href="/shop" className="mt-10">
              Visit the shop
            </ArrowButton>
          </aside>
        </div>
      </div>
    </section>
  );
}
