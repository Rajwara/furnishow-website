"use client";

import Image from "next/image";
import Link from "next/link";
import { Fragment, useCallback, useEffect, useRef, useState } from "react";
import { Bebas_Neue, Geist } from "next/font/google";
import { formatPrice, products, type Product } from "@/lib/products";
import { lenisStore } from "@/components/motion/MotionProvider";
import s from "./HomeV2.module.css";
import {
  ABOUT, ANGLES, BANNERS, bySlug, CAMPAIGN, COLLECTIONS, FAQ, HERO, LOOK, MENU, POSTS, SALE, SHOP_MAIN, SHOP_SEATING, STATS, TICKER,
} from "./data";

const bebas = Bebas_Neue({ weight: "400", subsets: ["latin"], variable: "--font-bebas" });
const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });

const cx = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(" ");
const onSale = (p: Product) => p.salePrice != null && p.price != null && p.salePrice < p.price;

/* ---------- small pieces ---------- */
const Arrow = ({ dir }: { dir: -1 | 1 }) => (
  <svg className={s.ic} viewBox="0 0 20 20" aria-hidden>
    <path d={dir < 0 ? "M18 10H2M7 5l-5 5 5 5" : "M2 10h16M13 5l5 5-5 5"} />
  </svg>
);

function Price({ p }: { p: Product }) {
  return (
    <>
      {formatPrice(onSale(p) ? p.salePrice : p.price)}
      {onSale(p) && <s>{formatPrice(p.price)}</s>}
    </>
  );
}

/* ---------- product card ---------- */
type Quick = (slug: string) => void;

function Card({ p, i = 0, num, on, onQuick, onHover }: { p: Product; i?: number; num?: number; on?: boolean; onQuick: Quick; onHover?: () => void }) {
  const off = onSale(p) ? Math.round((1 - p.salePrice! / p.price!) * 100) : 0;
  return (
    <div className={cx(s.pc, on && s.on)} style={{ "--i": i } as React.CSSProperties} onMouseEnter={onHover}>
      <div className={s.ptop}>
        <button type="button" className={s.pm} onClick={() => onQuick(p.slug)} aria-label={`Quick view: ${p.name}`} tabIndex={-1}>
          <span className={s.art}>
            <Image src={p.images[0]} alt={p.name} fill sizes="(min-width:1000px) 25vw, (min-width:600px) 42vw, 72vw" />
          </span>
          {p.images[1] && (
            <span className={cx(s.art, s.b)}>
              <Image src={p.images[1]} alt="" fill sizes="(min-width:1000px) 25vw, (min-width:600px) 42vw, 72vw" />
            </span>
          )}
          {off > 0 && <span className={cx(s.badge, s.sale)}>-{off}%</span>}
          {p.model && <span className={s.badge}>3D</span>}
        </button>
        <button type="button" className={cx(s.btn, s.qv)} onClick={() => onQuick(p.slug)} aria-label={`Quick view: ${p.name}`}>
          Quick View
        </button>
      </div>
      <div className={s.pi}>
        {num && <span className={s.num}>{num}</span>}
        <h3 style={{ font: "inherit" }}>
          <Link href={`/shop/${p.slug}`}>{p.name}</Link>
        </h3>
        <p>
          <Price p={p} />
        </p>
      </div>
    </div>
  );
}

/* ---------- horizontal slider with progress bar ---------- */
function Rail({ children, three, resetKey }: { children: React.ReactNode; three?: boolean; resetKey?: string }) {
  const el = useRef<HTMLDivElement>(null);
  const [st, setSt] = useState({ p: 0.25, start: true, end: false });
  const upd = useCallback(() => {
    const r = el.current;
    if (!r) return;
    const m = r.scrollWidth - r.clientWidth;
    setSt({ p: Math.min(1, (r.scrollLeft + r.clientWidth) / r.scrollWidth), start: r.scrollLeft < 4, end: r.scrollLeft > m - 4 });
  }, []);
  useEffect(() => {
    const r = el.current!;
    r.scrollLeft = 0;
    upd();
    const ro = new ResizeObserver(upd);
    ro.observe(r);
    return () => ro.disconnect();
  }, [upd, resetKey]);
  const go = (d: number) => {
    const r = el.current!;
    r.scrollBy({ left: d * ((r.firstElementChild as HTMLElement).offsetWidth + 16), behavior: "smooth" });
  };
  return (
    <>
      <div
        ref={el}
        className={cx(s.rail, three && s.three)}
        tabIndex={0}
        onScroll={upd}
        onKeyDown={(e) => {
          const d = ({ ArrowLeft: -1, ArrowRight: 1 } as Record<string, number>)[e.key];
          if (d && e.target === e.currentTarget) {
            e.preventDefault();
            go(d);
          }
        }}
      >
        {children}
      </div>
      <div className={cx(s.bar, s.pad)}>
        <i style={{ "--p": st.p } as React.CSSProperties} />
        <button type="button" aria-label="Previous" disabled={st.start} onClick={() => go(-1)}>
          <Arrow dir={-1} />
        </button>
        <button type="button" aria-label="Next" disabled={st.end} onClick={() => go(1)}>
          <Arrow dir={1} />
        </button>
      </div>
    </>
  );
}

function ShopSection({ tabs, eye, onQuick, id }: { tabs: Record<string, string[]>; eye?: string; onQuick: Quick; id?: string }) {
  const names = Object.keys(tabs);
  const [tab, setTab] = useState(names[0]);
  return (
    <section className={s.sec} id={id}>
      {eye && <p className={cx(s.eye, s.pad)}>{eye}</p>}
      <div className={cx(s.tabs, s.pad)} role="tablist">
        {names.map((n) => (
          <button key={n} type="button" role="tab" aria-selected={n === tab} onClick={() => setTab(n)}>
            <span>{n}</span>
          </button>
        ))}
      </div>
      <Rail resetKey={tab}>
        {tabs[tab].map((slug, i) => (
          <Card key={`${tab}-${slug}`} p={bySlug(slug)} i={i} onQuick={onQuick} />
        ))}
      </Rail>
    </section>
  );
}

/* ---------- slideshow ---------- */
function Show({ slides, full, label, priority }: { slides: { title: string; image: string }[]; full?: boolean; label: string; priority?: boolean }) {
  const [st, setSt] = useState({ n: 0, old: -1, first: true });
  const go = (t: number) => setSt((c) => ({ n: (t + slides.length) % slides.length, old: c.n, first: false }));
  return (
    <section className={cx(s.show, full && s.full)} aria-label={label}>
      {slides.map((sl, i) => (
        <div
          key={sl.image}
          className={cx(s.sl, i === st.n && s.on, i === st.n && !st.first && s.go, i === st.old && i !== st.n && !st.first && s.was)}
          inert={i !== st.n}
        >
          <div className={s.art}>
            <Image src={sl.image} alt="" fill sizes="100vw" priority={priority && i === 0} />
          </div>
          <div className={s.cap}>
            <h2 className={s.h}>{sl.title}</h2>
            <p>
              <Link className={cx(s.btn, s.white)} href="/shop">
                Shop all
              </Link>
            </p>
          </div>
        </div>
      ))}
      <div
        className={cx(s.ctl, s.run)} /* with reduced motion the bar never animates, so slides only change by the arrows */
        onAnimationEnd={(e) => {
          if (e.animationName.includes("bar")) go(st.n + 1);
        }}
      >
        <span>
          0{st.n + 1} <s>| 0{slides.length}</s>
        </span>
        <i key={`${st.n}-${st.old}`} />
        <button type="button" aria-label="Previous slide" onClick={() => go(st.n - 1)}>
          <Arrow dir={-1} />
        </button>
        <button type="button" aria-label="Next slide" onClick={() => go(st.n + 1)}>
          <Arrow dir={1} />
        </button>
      </div>
    </section>
  );
}

/* ---------- countdown ---------- */
function Clock({ ends }: { ends: string }) {
  const [t, setT] = useState("00 : 00 : 00 : 00");
  useEffect(() => {
    const end = new Date(ends).getTime();
    const tick = () => {
      const sec = Math.max(0, ((end - Date.now()) / 1e3) | 0);
      setT([sec / 86400, (sec / 3600) % 24, (sec / 60) % 60, sec % 60].map((x) => String(x | 0).padStart(2, "0")).join(" : "));
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [ends]);
  return <b aria-label="Time left in the sale: days, hours, minutes, seconds">{t}</b>;
}

/* ---------- about text that fills in as you scroll ---------- */
function FillText({ text }: { text: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    const h = ref.current!;
    const ch = [...h.querySelectorAll("span")];
    const on = () => {
      const r = h.getBoundingClientRect();
      const k = (innerHeight * 0.9 - r.top) / (innerHeight * 0.55);
      ch.forEach((c, i) => c.classList.toggle(s.f, i / ch.length < k));
    };
    on();
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);
  return (
    <h2 ref={ref} className={cx(s.h, s.h2)} aria-label={text}>
      {text.split(" ").map((w, i) => (
        <Fragment key={i}>
          <b aria-hidden style={{ fontWeight: 400, whiteSpace: "nowrap" }}>
            {[...w].map((c, j) => (
              <span key={j}>{c}</span>
            ))}
          </b>{" "}
        </Fragment>
      ))}
    </h2>
  );
}

function Stats() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add(s.in), io.unobserve(e.target))),
      { threshold: 0.3 },
    );
    ref.current!.querySelectorAll(":scope > div").forEach((d) => io.observe(d));
    return () => io.disconnect();
  }, []);
  return (
    <section ref={ref} className={cx(s.stats, s.pad)}>
      {STATS.map((st) => (
        <div key={st.h}>
          <div className={s.n} role="img" aria-label={st.n}>
            {[...st.n].map((c, i) => (
              <span key={i} style={{ "--i": i } as React.CSSProperties}>
                {c}
              </span>
            ))}
          </div>
          <h3>{st.h}</h3>
          <p>{st.p}</p>
        </div>
      ))}
    </section>
  );
}

/** A link inside a drawer or the footer: same-page anchors close the drawer, then scroll. */
function DrawerLink({ href, children, className, close }: { href: string; children: React.ReactNode; className?: string; close: () => void }) {
  if (!href.startsWith("#"))
    return (
      <Link href={href} className={className} onClick={close}>
        {children}
      </Link>
    );
  return (
    <a
      href={href}
      className={className}
      onClick={(e) => {
        e.preventDefault();
        close();
        setTimeout(() => scrollToId(href.slice(1)), 60);
      }}
    >
      {children}
    </a>
  );
}

function scrollToId(id: string) {
  const t = document.getElementById(id);
  if (!t) return;
  if (lenisStore.current) lenisStore.current.scrollTo(t, { offset: -60 });
  else t.scrollIntoView({ behavior: "smooth" });
}

/* ---------- page ---------- */
type PanelName = keyof typeof MENU | "search" | "menu";

export default function HomeV2() {
  const [panel, setPanel] = useState<PanelName | null>(null);
  const [quick, setQuick] = useState<string | null>(null);
  const [solid, setSolid] = useState(false);
  const [dark, setDark] = useState(false);
  const [pin, setPin] = useState(1);
  const [faq, setFaq] = useState(0);
  const [stopped, setStopped] = useState<Record<number, boolean>>({});
  const [query, setQuery] = useState("");
  const [mailMsg, setMailMsg] = useState("");
  const last = useRef<HTMLElement | null>(null);
  const hoverT = useRef<ReturnType<typeof setTimeout>>(undefined);
  const findRef = useRef<HTMLInputElement>(null);
  const quickRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLElement>(null);
  const isOpen = panel !== null || quick !== null;

  const openPanel = (n: PanelName) => {
    if (!isOpen) last.current = document.activeElement as HTMLElement;
    setQuick(null);
    setPanel(n);
  };
  const openQuick: Quick = (slug) => {
    if (!isOpen) last.current = document.activeElement as HTMLElement;
    setPanel(null);
    setQuick(slug);
  };
  const close = useCallback(() => {
    setPanel(null);
    setQuick(null);
    last.current?.focus?.({ preventScroll: true });
  }, []);

  // lock page scroll (and Lenis) while a drawer is open
  useEffect(() => {
    document.documentElement.style.overflow = isOpen ? "hidden" : "";
    if (isOpen) lenisStore.current?.stop();
    else lenisStore.current?.start();
    return () => {
      document.documentElement.style.overflow = "";
      lenisStore.current?.start();
    };
  }, [isOpen]);

  useEffect(() => {
    if (panel === "search") setTimeout(() => findRef.current?.focus(), 80);
    if (quick) quickRef.current?.querySelector<HTMLElement>(`.${s.x}`)?.focus({ preventScroll: true });
  }, [panel, quick]);

  useEffect(() => {
    const onScroll = () => setSolid(scrollY > innerHeight * 0.75);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key !== "Tab") return;
      const d = quick ? quickRef.current : panel ? panelRef.current : null;
      if (!d) return;
      const f = [...d.querySelectorAll<HTMLElement>("button:not(:disabled),input,a")];
      if (!f.length) return;
      if (!d.contains(document.activeElement)) {
        e.preventDefault();
        f[0].focus();
      } else if (e.shiftKey && document.activeElement === f[0]) {
        e.preventDefault();
        f.at(-1)!.focus();
      } else if (!e.shiftKey && document.activeElement === f.at(-1)) {
        e.preventDefault();
        f[0].focus();
      }
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("keydown", onKey);
    return () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("keydown", onKey);
    };
  }, [close, panel, quick]);

  const lookProducts = LOOK.pins.map((p) => bySlug(p.product));
  const qp = quick ? bySlug(quick) : null;
  const results = products.filter((p) => `${p.name} ${p.category}`.toLowerCase().includes(query.trim().toLowerCase()));
  const menuItems: [string, string][] =
    panel === "menu" ? [...MENU.Shop, ...MENU.About] : panel && panel !== "search" ? MENU[panel] : [];

  return (
    <div className={cx(s.root, bebas.variable, geist.variable)} data-theme={dark ? "dark" : "light"}>
      {SALE.ends && (
        <div className={cx(s.ann, s.pad)}>
          <span>{SALE.label}</span>
          <Clock ends={SALE.ends} />
        </div>
      )}

      <header className={cx(s.top, s.pad, solid && s.solid, panel !== null && s.open)}>
        <Link className={s.logo} href="/">
          FURNISHOW
        </Link>
        <div>
          <nav aria-label="Main" className={s.nav}>
            {(["Shop", "Collections", "About", "Blog"] as const).map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => openPanel(n)}
                onMouseEnter={() => {
                  if (matchMedia("(hover: hover)").matches) hoverT.current = setTimeout(() => openPanel(n), 120);
                }}
                onMouseLeave={() => clearTimeout(hoverT.current)}
              >
                {n}
              </button>
            ))}
          </nav>
          <div className={s.tools}>
            <button type="button" onClick={() => setDark((d) => !d)} aria-label="Switch light or dark">
              <svg className={s.ic} viewBox="0 0 20 20" aria-hidden>
                <path d="M16.5 12A7 7 0 0 1 8 3.5a7 7 0 1 0 8.5 8.5Z" />
              </svg>
            </button>
            <button type="button" onClick={() => openPanel("search")} aria-label="Search">
              <svg className={s.ic} viewBox="0 0 20 20" aria-hidden>
                <circle cx="9" cy="9" r="5.5" />
                <path d="m13 13 4 4" />
              </svg>
            </button>
            <Link href="/shop" aria-label="Shop all products">
              <svg className={s.ic} viewBox="0 0 20 20" aria-hidden>
                <path d="M3.5 3.5h13v13h-13zM7.5 7a2.5 2.5 0 0 0 5 0" />
              </svg>
            </Link>
            <button type="button" className={s.burger} onClick={() => openPanel("menu")} aria-label="Open menu">
              <svg className={s.ic} viewBox="0 0 20 20" aria-hidden>
                <path d="M3 7h14M3 13h14" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      <main>
        <Show slides={HERO} label="Featured" priority />
        <div className={s.tick} aria-label={TICKER.join(", ")}>
          <div aria-hidden>
            {Array.from({ length: 6 }, () => TICKER)
              .flat()
              .map((t, i) => (
                <span key={i}>{t}</span>
              ))}
          </div>
        </div>

        <ShopSection tabs={SHOP_MAIN} onQuick={openQuick} id="shop" />

        <section className={s.duo} aria-label="Shop by room">
          {BANNERS.map((b) => (
            <Link key={b.title} className={s.zoom} href={b.href}>
              <div className={s.art}>
                <Image src={b.image} alt="" fill sizes="(min-width:800px) 50vw, 100vw" />
              </div>
              <div>
                <p className={s.eye}>{b.eyebrow}</p>
                <h2 className={cx(s.h, s.h2)}>{b.title}</h2>
              </div>
            </Link>
          ))}
        </section>

        <section className={cx(s.sec, s.soft)} id="collections">
          <p className={cx(s.eye, s.pad, s.sh)}>Shop by category</p>
          <Rail three>
            {COLLECTIONS.map((c) => (
              <Link key={c.title} className={cx(s.col, s.zoom)} href={c.href}>
                <div className={s.art}>
                  <Image src={c.image} alt="" fill sizes="(min-width:1000px) 33vw, (min-width:600px) 42vw, 72vw" />
                </div>
                <h3 className={cx(s.h, s.h3)}>{c.title}</h3>
              </Link>
            ))}
          </Rail>
        </section>

        <ShopSection tabs={SHOP_SEATING.tabs} eye={SHOP_SEATING.eye} onQuick={openQuick} />

        <section className={cx(s.hot, s.pad)}>
          <div className={s.stage}>
            <Image src={LOOK.image} alt="A living room with a cream sofa, a round coffee table and an ottoman" fill sizes="(min-width:900px) 50vw, 100vw" />
            {LOOK.pins.map((p, i) => (
              <button
                key={p.product}
                type="button"
                className={cx(s.pin, pin === i + 1 && s.on)}
                style={{ left: `${p.x}%`, top: `${p.y}%` }}
                onMouseEnter={() => setPin(i + 1)}
                onClick={() => openQuick(p.product)}
                aria-label={`View ${lookProducts[i].name}`}
              >
                {i + 1}
              </button>
            ))}
          </div>
          <div className={s.side}>
            <div>
              <p className={s.eye}>Get the look</p>
              <h2 className={s.h}>A living room, start to finish</h2>
              <p className={s.note}>Similar pieces from our collection, numbered to match the photo.</p>
              <Link className={s.btn} href="/shop">
                View all
              </Link>
            </div>
            <div className={s.trio}>
              {lookProducts.map((p, i) => (
                <Card key={p.slug} p={p} i={i} num={i + 1} on={pin === i + 1} onQuick={openQuick} onHover={() => setPin(i + 1)} />
              ))}
            </div>
          </div>
        </section>

        <Show slides={CAMPAIGN} full label="Campaign" />

        <section className={cx(s.sec, s.soft)}>
          <div className={cx(s.pad, s.sh)}>
            <p className={s.eye}>Every angle</p>
            <p style={{ maxWidth: 440, marginTop: 14, color: "var(--mute)" }}>
              Up close with the details: the stitching, the grain and the finish. Tap a piece to see it from every side.
            </p>
          </div>
          <Rail>
            {ANGLES.map((a, i) => {
              const p = bySlug(a.product);
              return (
                <div key={a.product} className={cx(s.reel, stopped[i] && s.stop)}>
                  <div className={s.art}>
                    <Image src={a.image} alt={`${p.name}, close-up`} fill sizes="(min-width:1000px) 25vw, (min-width:600px) 42vw, 72vw" />
                  </div>
                  <header>
                    {p.category}
                    <button type="button" aria-label={stopped[i] ? "Play" : "Pause"} onClick={() => setStopped((o) => ({ ...o, [i]: !o[i] }))}>
                      {stopped[i] ? (
                        <svg className={s.ic} viewBox="0 0 20 20" aria-hidden>
                          <path d="M6 4l10 6-10 6Z" fill="currentColor" />
                        </svg>
                      ) : (
                        <svg className={s.ic} viewBox="0 0 20 20" aria-hidden>
                          <path d="M7 4v12M13 4v12" strokeWidth="3" />
                        </svg>
                      )}
                    </button>
                  </header>
                  <button type="button" className={s.pop} onClick={() => openQuick(p.slug)}>
                    <span className={s.thumb}>
                      <Image src={p.images[0]} alt="" fill sizes="64px" style={{ objectFit: "cover" }} />
                    </span>
                    <span>
                      {p.name}
                      <br />
                      {formatPrice(p.salePrice ?? p.price)}
                    </span>
                  </button>
                </div>
              );
            })}
          </Rail>
        </section>

        <section className={s.about} id="about">
          <p className={s.eye}>About us</p>
          <FillText text={ABOUT} />
          <Link className={cx(s.btn, s.soft)} href="/about">
            More about us
          </Link>
        </section>

        <Stats />

        <section className={cx(s.sec, s.pad)} id="blog">
          <div className={cx(s.row, s.sh)}>
            <p className={s.eye}>From the journal</p>
            <Link className={cx(s.btn, s.soft)} href="/blog">
              View all
            </Link>
          </div>
          <div className={s.posts}>
            {POSTS.map((p) => (
              <Link key={p.slug} className={cx(s.post, s.zoom)} href={`/blog/${p.slug}`}>
                <div className={s.art}>
                  <Image src={p.image} alt="" fill sizes="(min-width:800px) 33vw, 100vw" />
                </div>
                <div>
                  <p className={s.eye}>{p.category}</p>
                  <h3 className={s.h}>{p.title}</h3>
                  <Arrow dir={1} />
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className={cx(s.faq, s.pad)} id="faqs">
          <div>
            <h2 className={cx(s.h, s.h2)}>Delivery &amp; returns, in short</h2>
            <a className={cx(s.btn, s.soft)} href="#footer" onClick={(e) => {
                e.preventDefault();
                scrollToId("footer");
              }}>
              Get help
            </a>
          </div>
          <div>
            {FAQ.map(([q, a], i) => (
              <div key={q} className={cx(s.q, faq === i && s.on)}>
                <button type="button" aria-expanded={faq === i} onClick={() => setFaq(faq === i ? -1 : i)}>
                  <span className={cx(s.h, s.h3)}>{q}</span>
                  <u />
                </button>
                <div>
                  <p>{a}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className={cx(s.foot, s.pad)} id="footer">
        <div>
          <p>New pieces and restocks from Furnishow, about twice a month.</p>
          <form
            className={s.mail}
            onSubmit={(e) => {
              e.preventDefault();
              setMailMsg("Thanks! Demo only: this form is not connected to an email tool yet.");
              e.currentTarget.reset();
            }}
          >
            <input type="email" required placeholder="Enter your email" aria-label="Email" />
            <button aria-label="Sign up">
              <Arrow dir={1} />
            </button>
          </form>
          <p role="status" style={{ marginTop: 10 }}>
            {mailMsg}
          </p>
        </div>
        <div className={s.links}>
          {(
            [
              ["Shop", MENU.Shop.slice(0, 5)],
              ["Company", [["About us", "/about"], ["Journal", "/blog"], ["Classic home", "/"]]],
              ["Help", [["Delivery", "#faqs"], ["Returns", "#faqs"], ["Contact", "/#contact"]]],
            ] as [string, [string, string][]][]
          ).map(([t, ls]) => (
            <div key={t}>
              <h3>{t}</h3>
              {ls.map(([l, h]) => (
                <DrawerLink key={l} href={h} close={close}>
                  {l}
                </DrawerLink>
              ))}
            </div>
          ))}
        </div>
        <p className={s.fine}>Handcrafted furniture, made to be lived with.</p>
        <p className={s.fine}>© 2026 Furnishow</p>
      </footer>

      <div className={cx(s.veil, isOpen && s.on, quick !== null && s.hi)} onClick={close} />

      <aside ref={panelRef} className={cx(s.dr, s.panel, panel !== null && s.on)} role="dialog" aria-modal="true" aria-label={panel ?? "Menu"} inert={panel === null} data-lenis-prevent>
        {panel === "search" ? (
          <>
            <input ref={findRef} className={s.find} placeholder="Search products" aria-label="Search products" value={query} onChange={(e) => setQuery(e.target.value)} />
            <div className={s.res}>
              {results.slice(0, 9).map((p, i) => (
                <Card key={p.slug} p={p} i={i} onQuick={openQuick} />
              ))}
              {!results.length && <p>No matches. Try “sofa” or “table”.</p>}
            </div>
          </>
        ) : (
          <ul key={panel}>
            {menuItems.map(([l, h], i) => (
              <li key={l} style={{ "--i": i } as React.CSSProperties}>
                <DrawerLink href={h} className={s.big} close={close}>
                  {l}
                </DrawerLink>
              </li>
            ))}
          </ul>
        )}
      </aside>

      <aside ref={quickRef} className={cx(s.dr, s.quick, quick !== null && s.on)} role="dialog" aria-modal="true" aria-label="Quick view" inert={quick === null} data-lenis-prevent>
        {qp && (
          <>
            <div className={s.gal} data-lenis-prevent>
              {qp.images.map((src, v) => (
                <div key={src}>
                  <Image src={src} alt={v ? `${qp.name}, view ${v + 1}` : qp.name} fill sizes="(min-width:700px) 460px, 86vw" style={{ objectFit: "cover" }} />
                </div>
              ))}
            </div>
            <div className={s.inf}>
              <p className={s.fine}>{qp.category}</p>
              <h2 className={cx(s.h, s.h2)}>{qp.name}</h2>
              <p className={s.price}>
                <b>{formatPrice(onSale(qp) ? qp.salePrice : qp.price)}</b>
                {onSale(qp) && <s>{formatPrice(qp.price)}</s>}
              </p>
              <p style={{ margin: "14px 0 30px" }}>{qp.inStock ? "In stock" : "Made to order"}</p>
              <p style={{ color: "var(--mute)" }}>{qp.summary}</p>
              <ul className={s.chips}>
                {qp.tags.slice(0, 4).map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <div className={s.buy}>
                <Link className={s.btn} href={`/shop/${qp.slug}`} onClick={close}>
                  {qp.model ? "View details & 3D model" : "View full details"}
                </Link>
                <Link className={cx(s.btn, s.line)} href={`/shop/${qp.slug}#contact`} onClick={close}>
                  Enquire about this piece
                </Link>
              </div>
              <p style={{ margin: "14px 0 26px" }}>✓ &nbsp;Delivered in 3–6 weeks · 14-day returns</p>
              <button type="button" className={cx(s.btn, s.soft)} style={{ width: "100%" }} onClick={close}>
                Keep browsing
              </button>
            </div>
            <button type="button" className={s.x} onClick={close} aria-label="Close">
              <svg className={s.ic} viewBox="0 0 20 20" aria-hidden>
                <path d="m4 4 12 12M16 4 4 16" />
              </svg>
            </button>
          </>
        )}
      </aside>
    </div>
  );
}
