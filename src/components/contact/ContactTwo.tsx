"use client";

import Image from "next/image";
import { useState } from "react";
import { CONTACT, CONTACT_IMAGES } from "@/lib/contact";
import SocialIcon from "@/components/SocialIcon";
import ArrowButton from "../ArrowButton";
import SubHeading from "../SubHeading";

const fields = [
  { name: "name", label: "Full name", type: "text", auto: "name", required: true },
  { name: "email", label: "Email address", type: "email", auto: "email", required: true },
  { name: "phone", label: "Phone number", type: "tel", auto: "tel", required: false },
  { name: "subject", label: "Subject", type: "text", auto: "off", required: false },
] as const;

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

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const body = [`Name: ${d.name}`, `Email: ${d.email}`, d.phone ? `Phone: ${d.phone}` : null, "", d.message].filter((l) => l !== null).join("\n");
    window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(d.subject || `Enquiry from ${d.name}`)}&body=${encodeURIComponent(body)}`;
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

          <div id="contact-form" className="c2-card relative rounded-[24px] bg-white p-8 shadow-[0_30px_70px_-40px_rgba(12,11,10,.35)] sm:p-12">
            <SubHeading>Contact form</SubHeading>
            <h2 className="mt-4 font-heading text-[length:var(--heading-3)] font-bold uppercase leading-[1.05] tracking-[-0.04em]">Tell us about your space</h2>
            <p className="t-body mt-3 max-w-[380px]">Fill this out so we can learn more about you and your needs. We reply within one working day.</p>

            <form onSubmit={submit} className="mt-8 grid gap-6">
              {fields.map((f) => (
                <label key={f.name} className="c2-field block">
                  <span className="sr-only">{f.label}</span>
                  <input name={f.name} type={f.type} autoComplete={f.auto} required={f.required} placeholder={f.label + (f.required ? " *" : "")} />
                </label>
              ))}
              <label className="c2-field block">
                <span className="sr-only">Message</span>
                <textarea name="message" rows={3} required placeholder="Your message *" />
              </label>
              <div className="mt-2 flex flex-wrap items-center justify-between gap-4">
                <p className="text-[13px] text-body" aria-live="polite">
                  {sent ? "Your email app should open with your message ready to send." : "* required"}
                </p>
                <button type="submit" className="btn-touch">
                  <span className="bt-text">Send message</span>
                  <span className="bt-dot" />
                </button>
              </div>
            </form>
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
