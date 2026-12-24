import Link from "next/link";
import { ArrowUp, Clock, Lock, Mail, MapPin, Phone, RotateCcw, ShieldCheck, Truck } from "lucide-react";
import Logo from "./Logo";
import SubHeading from "./SubHeading";
import SocialIcon from "./SocialIcon";
import Newsletter from "./footer/Newsletter";
import { CONTACT } from "@/lib/contact";

const perks = [
  { icon: Truck, label: "Free white-glove delivery", note: "Placed in the room you choose" },
  { icon: ShieldCheck, label: "10-year warranty", note: "On every frame we make" },
  { icon: RotateCcw, label: "30-day easy returns", note: "If it doesn't feel like home" },
  { icon: Lock, label: "Secure checkout", note: "Encrypted, card or transfer" },
];

const cols: { title: string; links: [string, string][] }[] = [
  {
    title: "Shop",
    links: [
      ["All products", "/shop"],
      ["Sofas", "/shop?category=sofa-sets"],
      ["Arm chairs", "/shop?category=arm-chairs"],
      ["Beds", "/shop?category=beds"],
      ["Dining tables", "/shop?category=dining-tables"],
      ["Best sellers", "/shop?only=best"],
    ],
  },
  {
    title: "Company",
    links: [
      ["Our story", "/about"],
      ["How it's made", "/about#process"],
      ["Journal", "/blog"],
      ["Contact us", "/contact"],
    ],
  },
  {
    title: "Services",
    links: [
      ["Custom furniture", "/custom-furniture"],
      ["Book a studio visit", "/contact"],
      ["Pieces in 3D", "/shop?only=3d"],
      ["On sale", "/shop?only=sale"],
    ],
  },
];

const linkClass = "font-heading text-[14.5px] font-medium tracking-[-0.01em] text-white/60 transition-colors hover:text-white";

export default function Footer() {
  return (
    <footer id="contact" className="overflow-hidden bg-ink text-white">
      <div className="container-x">
        {/* Newsletter */}
        <div data-reveal className="grid gap-8 border-b border-white/10 py-14 md:py-16 grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,480px)] lg:items-center lg:gap-16">
          <div>
            <SubHeading className="!text-white/70">The Furnishow letter</SubHeading>
            <h2 className="mt-4 max-w-[640px] font-heading text-[clamp(30px,4vw,54px)] font-bold uppercase leading-[0.98] tracking-[-0.05em]">
              New pieces, studio stories &amp; early sale access
            </h2>
          </div>
          <div className="min-w-0">
            <Newsletter />
            <p className="pl-6 text-[12.5px] text-white/40">One letter a month. Unsubscribe any time.</p>
          </div>
        </div>

        {/* Perks */}
        <ul data-stagger className="grid grid-cols-2 gap-x-6 gap-y-6 border-b border-white/10 py-8 lg:grid-cols-4">
          {perks.map((p) => (
            <li key={p.label} className="flex items-start gap-3.5">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white/[0.07] text-tan">
                <p.icon className="h-[18px] w-[18px]" strokeWidth={1.7} aria-hidden />
              </span>
              <span>
                <span className="block text-[14px] font-semibold leading-[1.25]">{p.label}</span>
                <span className="mt-1 block text-[12.5px] leading-[1.35] text-white/45">{p.note}</span>
              </span>
            </li>
          ))}
        </ul>

        {/* Brand, links and visit */}
        <div data-stagger className="grid grid-cols-2 gap-x-6 gap-y-12 py-14 md:grid-cols-3 lg:grid-cols-[1.5fr_1fr_1fr_1fr_1.3fr] lg:gap-x-10">
          <div className="col-span-2 md:col-span-3 lg:col-span-1">
            <Logo dark />
            <p className="mt-5 max-w-[320px] text-[15px] leading-[1.6] text-white/55">
              Handcrafted furniture designed to bring warmth, character and lasting quality to every home.
            </p>
            <div className="mt-7 flex gap-2">
              {CONTACT.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-white/75 transition-colors hover:border-white hover:bg-white hover:text-ink"
                >
                  <SocialIcon name={s.label} className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {cols.map((c) => (
            <nav key={c.title} aria-label={c.title}>
              <p className="font-heading text-[13px] font-bold uppercase tracking-[0.06em] text-white/40">{c.title}</p>
              <ul className="mt-5 space-y-3">
                {c.links.map(([l, href]) => (
                  <li key={l}>
                    <Link href={href} className={linkClass}>
                      {l}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div className="col-span-2 md:col-span-3 lg:col-span-1">
            <p className="font-heading text-[13px] font-bold uppercase tracking-[0.06em] text-white/40">Visit the studio</p>
            <ul className="mt-5 space-y-3.5 text-[14px] leading-[1.45] text-white/70">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-tan" aria-hidden />
                <span>{CONTACT.address.slice(1).join(", ")}</span>
              </li>
              <li className="flex gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-tan" aria-hidden />
                <span>{CONTACT.hours}</span>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-tan" aria-hidden />
                <a href={`tel:${CONTACT.phone.replace(/\s/g, "")}`} className="hover:text-white">
                  {CONTACT.phone}
                </a>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-tan" aria-hidden />
                <a href={`mailto:${CONTACT.email}`} className="hover:text-white">
                  {CONTACT.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Wordmark */}
        <p
          data-reveal
          aria-hidden
          className="pointer-events-none -mb-[0.16em] select-none text-center font-heading text-[15.4vw] font-bold leading-[0.8] tracking-[-0.07em] bg-gradient-to-b from-white/[0.18] to-white/[0.02] bg-clip-text text-transparent min-[1470px]:text-[244px]"
        >
          FURNISHOW
        </p>
      </div>

      <div className="relative border-t border-white/10 bg-ink">
        <div className="container-x flex flex-wrap items-center justify-between gap-4 py-5 text-[12.5px] text-white/50">
          <p>© 2026 Furnishow. Handmade with care.</p>
          <a href="#top" className="group flex shrink-0 items-center gap-2.5 whitespace-nowrap font-heading font-semibold uppercase tracking-[0.04em] text-white/70 hover:text-white">
            Back to top
            <span className="grid h-8 w-8 place-items-center rounded-full border border-white/20 transition-colors group-hover:border-white group-hover:bg-white group-hover:text-ink">
              <ArrowUp className="h-3.5 w-3.5" aria-hidden />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
