import Link from "next/link";
import { ArrowRight, ArrowUp, Lock, RotateCcw, ShieldCheck, Truck } from "lucide-react";
import Logo from "./Logo";
import SubHeading from "./SubHeading";
import ArrowButton from "./ArrowButton";
import SocialIcon from "./SocialIcon";
import { CONTACT } from "@/lib/contact";

const perks = [
  { icon: Truck, label: "Free white-glove delivery" },
  { icon: ShieldCheck, label: "10-year warranty" },
  { icon: RotateCcw, label: "30-day easy returns" },
  { icon: Lock, label: "Secure checkout" },
];

const cols = [
  { title: "Shop", links: [["All Products", "/shop"], ["Sofas", "/shop?category=sofa-sets"], ["Beds", "/shop?category=beds"], ["Dining Tables", "/shop?category=dining-tables"], ["Credenzas", "/shop?category=credenza"]] },
  { title: "Company", links: [["Home", "/"], ["About Us", "/about"], ["Contact Us", "#contact"], ["Blog", "/blog"]] },
  { title: "Utility Pages", links: [["Password Protected", "#"], ["Page Not Found", "#"], ["Style Guide", "#"], ["Changelog", "#"], ["Licenses", "#"]] },
];


export default function Footer() {
  return (
    <footer id="contact" className="bg-ink text-white">
      <div className="container-x">
        <ul data-stagger className="grid grid-cols-2 gap-4 border-b border-white/10 py-5 md:grid-cols-4">
          {perks.map((p, i) => (
            <li key={p.label} className={`flex items-center gap-2 text-[13.5px] font-semibold leading-[16.2px] tracking-[-0.135px] ${i === 3 ? "md:justify-end" : ""}`}>
              <p.icon className="h-3.5 w-3.5 text-accent" /> {p.label}
            </li>
          ))}
        </ul>

        <div data-stagger className="grid gap-12 py-14 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo dark />
            <p className="mt-4 max-w-[300px] text-[16px] leading-6 text-white/55">
              Handcrafted furniture designed to bring warmth, character and lasting quality to every home.
            </p>
            <ArrowButton href="/shop" light className="mt-6">
              Shop the collection
            </ArrowButton>
            <SubHeading className="mt-7 !text-white">Join our newsletter</SubHeading>
            <form className="mt-3 flex max-w-[240px] items-center rounded-full bg-white/10 p-1 pl-4">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full bg-transparent text-[14px] placeholder:text-white/40 focus:outline-none"
              />
              <button type="submit" aria-label="Subscribe" className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-white text-ink">
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </form>
            <div className="mt-6 flex gap-2">
              {CONTACT.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  className="grid h-9 w-9 place-items-center rounded-full border border-white/15 text-white/75 transition-colors hover:border-white hover:bg-white hover:text-ink"
                >
                  <SocialIcon name={s.label} className="h-[15px] w-[15px]" />
                </a>
              ))}
            </div>
          </div>
          {cols.map((c) => (
            <div key={c.title}>
              <p className="font-heading text-[16px] font-bold uppercase leading-[21px] tracking-[-0.03em] text-white">{c.title}</p>
              <ul className="mt-4 space-y-2.5">
                {c.links.map(([l, href]) => (
                  <li key={l}>
                    <Link href={href} className="font-heading text-[14px] font-medium leading-[16.8px] tracking-[-0.14px] text-white/[0.72] hover:text-white">{l}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p
          data-split
          aria-hidden
          className="select-none text-center text-[17vw] font-heading font-bold leading-[0.85] tracking-[-0.06em] text-white/[0.06] xl:text-[210px]"
        >
          FURNISHOW
        </p>
        <div className="flex items-center justify-between border-t border-white/10 py-5 text-[12px] leading-[18px] text-white/55">
          <p>© 2026 Furnishow — All rights reserved.</p>
          <a href="#top" className="flex shrink-0 items-center gap-2 whitespace-nowrap font-heading font-semibold uppercase leading-[14.4px] tracking-[0.02em] text-white/70 hover:text-white">
            Back to top
            <span className="grid h-6 w-6 place-items-center rounded-full border border-white/20">
              <ArrowUp className="h-3 w-3" />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
