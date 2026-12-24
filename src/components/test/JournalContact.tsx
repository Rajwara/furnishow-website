"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import TouchButton from "./TouchButton";
import { Lora } from "next/font/google";
import s from "./JournalContact.module.css";

const lora = Lora({ subsets: ["latin"], weight: "400", variable: "--font-lora" });

/* Placeholder photos from the site until the real ones are uploaded. */
const IMG = {
  card1: "/images/test/marquee-2-gold-ring.jpg",
  card2: "/images/test/marquee-4-wave-lamp.jpg",
  card3: "/images/test/marquee-3-starburst.jpg",
  scene: "/images/test/marquee-1-ring-lamp.jpg",
};

const posts = [
  { tag: "Light", meta: "June 8, 2026 . 08 min read", title: "Designing for the slow light of afternoon.", text: "Why we map a room by the hour before we draw a single elevation, and how changing daylight becomes the quiet client in nearly every residence we take on.", img: IMG.card1, href: "#" },
  { tag: "Material", meta: "June 8, 2026 . 08 min read", title: "Plaster, stone, and why we keep saying no to chrome.", text: "A look at the finish decisions that make an interior age with dignity instead of chasing the brief brightness of trend.", img: IMG.card2, href: "#" },
  { tag: "Hospitality", meta: "June 8, 2026 . 07 min read", title: "When a hotel needs to feel remembered.", text: "On building guest rooms that land like private residences, with enough character to stay in memory after checkout.", img: IMG.card3, href: "#" },
];

const Arrow = () => (
  <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
    <path d="M1.5 6h9M7 2.5 10.5 6 7 9.5" />
  </svg>
);

/**
 * Two dark sections: a three-card journal and a glass enquiry panel over a
 * room photo. Blocks fade up as they scroll in (cards staggered); cards zoom
 * their photo on hover. The form is a demo and is not connected yet.
 */
type Props = {
  /** Show only the enquiry panel (no journal). */
  enquiryOnly?: boolean;
  /** Options for the "Project type" dropdown. */
  types?: string[];
  /** If set, sending opens the visitor's email app with the enquiry addressed here. */
  mailTo?: string;
  /** Photo behind the panel. */
  scene?: string;
};

const DEFAULT_TYPES = ["Residential", "Workplace", "Hospitality", "Something else"];

export default function JournalContact({ enquiryOnly = false, types = DEFAULT_TYPES, mailTo, scene = IMG.scene }: Props = {}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState("");

  useEffect(() => {
    const root = rootRef.current!;
    root.classList.add(s.js);
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add(s.in);
          io.unobserve(e.target);
        }),
      { threshold: 0.08 },
    );
    root.querySelectorAll(`.${s.reveal}`).forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div ref={rootRef} className={`${s.sx} ${lora.variable}`}>
      {/* JOURNAL */}
      {!enquiryOnly && (
      <section className={s.journal} aria-labelledby="sx-journal-title">
        <div className="container-x">
          <div className={`${s.head} ${s.reveal}`}>
            <div>
              <p className={s.eyebrow}>Studio Journal</p>
              <h2 id="sx-journal-title" className={s.serif}>
                Design, Lifestyle
                <br />
                &amp; <span className={s.accent}>Inspiration</span>
              </h2>
            </div>
            <TouchButton href="/blog" className={s.allLink}>All journal entries</TouchButton>
          </div>

          <div className={s.grid}>
            {posts.map((p, i) => (
              <article key={p.title} className={`${s.card} ${s.reveal}`} style={{ "--d": `${i * 0.12}s` } as React.CSSProperties}>
                <div className={s.media}>
                  <Image src={p.img} alt="" fill sizes="(max-width:640px) 100vw, (max-width:960px) 50vw, 470px" />
                  <span className={s.tag}>{p.tag}</span>
                </div>
                <div className={s.body}>
                  <p className={s.meta}>{p.meta}</p>
                  <h3 className={s.serif}>
                    <a href={p.href}>{p.title}</a>
                  </h3>
                  <p className={s.text}>{p.text}</p>
                  <span className={s.more} aria-hidden="true">
                    Read more <Arrow />
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      )}

      {/* ENQUIRY */}
      <section id="enquiry" className={s.enquiry} aria-labelledby="sx-enquiry-title">
        <Image className={s.scene} src={scene} alt="" fill sizes="100vw" />
        <div className={s.shade} />
        <div className={`${s.panel} ${s.reveal}`}>
          <p className={s.eyebrow}>Begin a commission</p>
          <h2 id="sx-enquiry-title" className={s.serif}>Ready to talk about your space?</h2>
          <p className={s.lead}>Tell us about your space — we&rsquo;ll tell you honestly whether we&rsquo;re the right studio for it.</p>
          <form
            className={s.form}
            onSubmit={(e) => {
              e.preventDefault();
              if (!mailTo) {
                setStatus("Demo only: this form is not connected yet.");
                return;
              }
              const d = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
              const body = [`Name: ${d.name}`, `Email: ${d.email}`, `Project type: ${d.type}`, `Location: ${d.city}`, d.start ? `Preferred start: ${d.start}` : null]
                .filter((l) => l !== null)
                .join("\n");
              window.location.href = `mailto:${mailTo}?subject=${encodeURIComponent(`Custom furniture enquiry from ${d.name}`)}&body=${encodeURIComponent(body)}`;
              setStatus("Your email app should open with your enquiry ready to send.");
            }}
          >
            <label className={`${s.field} ${s.wide}`}>
              Full name *
              <input name="name" autoComplete="name" placeholder="Enter full name" required />
            </label>
            <label className={`${s.field} ${s.wide}`}>
              Email *
              <input type="email" name="email" autoComplete="email" placeholder="Enter email address" required />
            </label>
            <label className={s.field}>
              Project type *
              <select name="type" required defaultValue={types[0]}>
                {types.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </label>
            <label className={s.field}>
              Location *
              <input name="city" autoComplete="address-level2" placeholder="City & Location" required />
            </label>
            <label className={`${s.field} ${s.wide}`}>
              Preferred start
              <input type="date" name="start" />
            </label>
            <button className={s.submit} type="submit">Submit</button>
            <p className={s.status} role="status">{status}</p>
          </form>
        </div>
      </section>
    </div>
  );
}
