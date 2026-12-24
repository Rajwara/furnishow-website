"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ChevronDown, Menu, Search, ShoppingBag, UserRound, X } from "lucide-react";
import Logo from "./Logo";
import SearchField from "./SearchField";
import { formatPrice } from "@/lib/products";
import { aboutImage, aboutLinks, blogLatest, blogLinks, rooms, shopFeatured, shopGroups, shopQuick, type MenuLink } from "@/lib/menu";

type MegaKey = "shop" | "rooms" | "about" | "blog";
/** `pill`: shown as a small black rounded button to make it stand out. */
const links: { label: string; href: string; mega?: MegaKey; pill?: boolean }[] = [
  { label: "Shop", href: "/shop", mega: "shop" },
  { label: "Rooms", href: "/#spaces", mega: "rooms" },
  { label: "Custom Furniture", href: "/custom-furniture", pill: true },
  { label: "About", href: "/about", mega: "about" },
  { label: "Blog", href: "/blog", mega: "blog" },
  { label: "Contact", href: "#contact" },
];

/** Same-page "#..." links stay plain anchors so the smooth scroller handles them. */
function MLink({ href, className, onClick, children }: { href: string; className?: string; onClick?: () => void; children: React.ReactNode }) {
  return href.startsWith("#") ? (
    <a href={href} className={className} onClick={onClick}>
      {children}
    </a>
  ) : (
    <Link href={href} className={className} onClick={onClick}>
      {children}
    </Link>
  );
}

const colTitle = "mb-4 text-[11.5px] font-semibold uppercase leading-[1.2] tracking-[0.16em] text-accent";
const rowLink =
  "group/l flex items-baseline justify-between gap-4 rounded-lg py-[7px] text-[15px] font-semibold leading-[1.3] tracking-[-0.15px] text-ink transition-colors hover:text-accent";
const count = "text-[12px] font-medium text-muted transition-colors group-hover/l:text-accent";

function ShopMega({ close }: { close: () => void }) {
  const [preview, setPreview] = useState(shopGroups[0].links[0]);
  return (
    <div className="grid grid-cols-[1fr_1fr_1fr_0.9fr_1.5fr] gap-10">
      {shopGroups.map((g) => (
        <div key={g.title} data-mega-item>
          <p className={colTitle}>{g.title}</p>
          <ul>
            {g.links.map((l) => (
              <li key={l.label}>
                <Link href={l.href} onClick={close} onMouseEnter={() => setPreview(l)} onFocus={() => setPreview(l)} className={rowLink}>
                  {l.label}
                  <span className={count}>{l.note}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
      <div data-mega-item>
        <p className={colTitle}>Quick Links</p>
        <ul>
          {shopQuick.map((l) => (
            <li key={l.label}>
              <Link href={l.href} onClick={close} className={rowLink}>
                {l.label}
                {l.note && <span className={count}>{l.note}</span>}
              </Link>
            </li>
          ))}
        </ul>
        <div className="relative mt-5 aspect-square overflow-hidden rounded-xl bg-[#e6e2de]">
          {preview.image && <Image key={preview.image} src={preview.image} alt="" fill sizes="200px" className="animate-[megaFade_.4s_ease] object-cover" />}
          <span className="absolute bottom-2 left-2 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-ink">{preview.label}</span>
        </div>
      </div>
      <div data-mega-item className="grid grid-cols-2 gap-3">
        {shopFeatured.map((p) => (
          <Link key={p.slug} href={`/shop/${p.slug}`} onClick={close} className="group/f block">
            <span className="relative block aspect-[1200/1425] overflow-hidden rounded-xl bg-[#e6e2de]">
              <Image src={p.images[0]} alt={p.name} fill sizes="220px" className="object-cover transition-transform duration-700 group-hover/f:scale-105" />
              <span className="absolute left-2 top-2 rounded-full bg-ink px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.06em] text-white">Featured</span>
            </span>
            <span className="mt-2.5 block font-heading text-[15px] font-bold leading-[1.25] tracking-[-0.2px] text-ink">{p.name}</span>
            <span className="mt-1 block text-[13px] font-semibold text-body">
              {formatPrice(p.salePrice ?? p.price)}
              {p.salePrice != null && p.price != null && <s className="ml-1.5 font-normal text-muted">{formatPrice(p.price)}</s>}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}

function RoomsMega({ close }: { close: () => void }) {
  return (
    <div className="grid grid-cols-4 gap-5">
      {rooms.map((r) => (
        <Link key={r.label} href={r.href} onClick={close} data-mega-item className="group/r block">
          <span className="relative block aspect-[4/3] overflow-hidden rounded-2xl bg-sand">
            <Image src={r.image} alt="" fill sizes="320px" className="object-cover transition-transform duration-700 group-hover/r:scale-105" />
          </span>
          <span className="mt-4 flex items-center justify-between font-heading text-[20px] font-bold tracking-[-0.4px] text-ink transition-colors group-hover/r:text-accent">
            {r.label}
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover/r:-translate-y-0.5 group-hover/r:translate-x-0.5" />
          </span>
          <span className="mt-1 block text-[13px] text-body">{r.note}</span>
        </Link>
      ))}
    </div>
  );
}

const DescList = ({ items, close }: { items: MenuLink[]; close: () => void }) => (
  <ul className="grid content-start gap-1">
    {items.map((l) => (
      <li key={l.label} data-mega-item>
        <MLink href={l.href} onClick={close} className="group/l block rounded-xl px-4 py-3 transition-colors hover:bg-cream">
          <span className="flex items-center gap-2 font-heading text-[17px] font-bold tracking-[-0.3px] text-ink">
            {l.label}
            <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-all group-hover/l:translate-x-0.5 group-hover/l:opacity-100" />
          </span>
          {l.note && <span className="mt-0.5 block text-[13px] text-body">{l.note}</span>}
        </MLink>
      </li>
    ))}
  </ul>
);

function AboutMega({ close }: { close: () => void }) {
  return (
    <div className="grid grid-cols-[1.1fr_1fr] items-start gap-10">
      <div className="grid grid-cols-2 gap-x-4">
        <DescList items={aboutLinks.slice(0, 3)} close={close} />
        <DescList items={aboutLinks.slice(3)} close={close} />
      </div>
      <Link href="/about" onClick={close} data-mega-item className="group/a relative block aspect-[16/8] overflow-hidden rounded-2xl bg-ink">
        <Image src={aboutImage} alt="" fill sizes="560px" className="object-cover opacity-70 transition-transform duration-700 group-hover/a:scale-105" />
        <span className="absolute inset-x-6 bottom-6 text-white">
          <span className="block text-[11.5px] font-semibold uppercase tracking-[0.16em] text-tan">Since 2010</span>
          <span className="mt-2 block font-heading text-[26px] font-bold leading-[1.15] tracking-[-0.6px]">Handcrafted furniture, made to be lived with.</span>
        </span>
      </Link>
    </div>
  );
}

function BlogMega({ close }: { close: () => void }) {
  return (
    <div className="grid grid-cols-[0.8fr_2fr] gap-10">
      <div data-mega-item>
        <p className={colTitle}>Categories</p>
        <ul>
          {blogLinks.map((l) => (
            <li key={l.label}>
              <Link href={l.href} onClick={close} className={rowLink}>
                {l.label}
                <span className={count}>{l.note}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div className="grid grid-cols-2 gap-5">
        {blogLatest.map((p) => (
          <Link key={p.slug} href={`/blog/${p.slug}`} onClick={close} data-mega-item className="group/b grid grid-cols-[140px_1fr] items-center gap-5 rounded-2xl bg-cream p-3 transition-colors hover:bg-sand">
            <span className="relative block aspect-square overflow-hidden rounded-xl">
              <Image src={p.image} alt="" fill sizes="140px" className="object-cover transition-transform duration-700 group-hover/b:scale-105" />
            </span>
            <span>
              <span className="block text-[10px] font-semibold uppercase tracking-[0.06em] text-accent">{p.category}</span>
              <span className="mt-2 block font-heading text-[17px] font-bold leading-[1.25] tracking-[-0.3px] text-ink">{p.title}</span>
              <span className="mt-2 inline-flex items-center gap-1 text-[12px] font-semibold text-body group-hover/b:text-ink">
                Read article <ArrowUpRight className="h-3 w-3" />
              </span>
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}

const megaPanels: Record<MegaKey, (p: { close: () => void }) => React.ReactNode> = {
  shop: ShopMega,
  rooms: RoomsMega,
  about: AboutMega,
  blog: BlogMega,
};

/** Mobile: the same links as the mega menus, as an accordion. */
const mobileSections: Record<MegaKey, MenuLink[]> = {
  shop: [...shopQuick.slice(0, 1), ...shopGroups.flatMap((g) => g.links)],
  rooms: rooms,
  about: aboutLinks,
  blog: blogLinks,
};

/** Profile icon with a small panel. There are no customer accounts yet, so it points to help instead. */
function AccountMenu() {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const off = (e: MouseEvent | KeyboardEvent) => {
      if (e instanceof KeyboardEvent ? e.key === "Escape" : !box.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", off);
    document.addEventListener("keydown", off);
    return () => {
      document.removeEventListener("mousedown", off);
      document.removeEventListener("keydown", off);
    };
  }, [open]);
  return (
    <div ref={box} className="relative">
      <button aria-label="Account" aria-expanded={open} onClick={() => setOpen(!open)} className="grid h-9 w-9 place-items-center rounded-full text-ink/80 transition-colors hover:bg-ink/5 hover:text-ink">
        <UserRound className="h-[19px] w-[19px]" />
      </button>
      {open && (
        <div className="absolute right-0 top-[calc(100%+10px)] z-[60] w-[260px] rounded-2xl border border-line bg-white p-5 shadow-[0_30px_70px_-30px_rgba(12,11,10,.45)]">
          <p className="font-heading text-[15px] font-bold uppercase tracking-[-0.03em] text-ink">Your account</p>
          <p className="mt-2 text-[13px] leading-[1.5] text-body">Online accounts are coming soon. Until then, we&rsquo;re happy to help with orders and custom pieces.</p>
          <div className="mt-4 flex flex-col gap-1 text-[13.5px] font-semibold">
            <Link href="/contact-2" onClick={() => setOpen(false)} className="flex items-center justify-between rounded-lg px-2 py-2 text-ink hover:bg-sand">
              Help with an order <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            <Link href="/custom-furniture" onClick={() => setOpen(false)} className="flex items-center justify-between rounded-lg px-2 py-2 text-ink hover:bg-sand">
              Design a custom piece <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [phoneSearch, setPhoneSearch] = useState(false);
  const [searching, setSearching] = useState(false);
  const [mega, setMega] = useState<MegaKey | null>(null);
  const [mobileSection, setMobileSection] = useState<MegaKey | null>(null);
  const pathname = usePathname();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      setHidden(y > 300 && y > last);
      if (Math.abs(y - last) > 4) setMega(null);
      last = y;
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMega(null);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  // Short delays so the menu doesn't flicker, and so a pointer passing over
  // another menu item on its way down into the open panel doesn't switch panels.
  const show = (k: MegaKey) => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setMega(k), mega ? 220 : 90);
  };
  const hide = () => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setMega(null), 160);
  };
  const close = () => {
    clearTimeout(timer.current);
    setMega(null);
    setOpen(false);
  };

  const isActive = (href: string) => !href.includes("#") && (href === "/" ? pathname === "/" : pathname.startsWith(href));
  return (
    <header
      onMouseLeave={hide}
      className={`sticky top-0 z-50 border-b transition-[transform,background-color,border-color,box-shadow] duration-500 ease-[cubic-bezier(.2,.8,.2,1)] ${
        hidden && !open && !mega && !searching && !phoneSearch ? "-translate-y-full" : "translate-y-0"
      } ${mega ? "border-black/[0.06] bg-white" : scrolled ? "border-black/[0.06] bg-cream/80 shadow-[0_8px_30px_-20px_rgba(0,0,0,0.25)] backdrop-blur" : "border-black/[0.04] bg-cream/90 backdrop-blur"}`}
    >
      {/* Pages on the left, logo in the centre, search, account and cart on the right */}
      <nav className={`container-x grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2 sm:gap-4 transition-[height] duration-500 ${scrolled ? "h-14" : "h-16"}`}>
        <div className="flex h-full min-w-0 items-center justify-self-start">
          <button
            className="-ml-2 grid h-9 w-9 place-items-center rounded-full hover:bg-ink/5 xl:hidden"
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => {
              setOpen(!open);
              setPhoneSearch(false);
            }}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
          <ul className="hidden h-full items-stretch gap-5 xl:flex min-[1400px]:gap-7">
            {links.map((l) => (
              <li
                key={l.label}
                className="flex items-center"
                onMouseEnter={() => (l.mega ? show(l.mega) : hide())}
                onFocus={() => l.mega && setMega(l.mega)}
              >
                <MLink
                  href={l.href}
                  onClick={close}
                  className={
                    l.pill
                      ? `flex items-center whitespace-nowrap rounded-full bg-ink px-4 py-2 font-heading text-[13.5px] font-semibold leading-none tracking-[-0.02em] text-white transition-colors hover:bg-accent ${
                          isActive(l.href) ? "bg-accent" : ""
                        }`
                      : `flex items-center gap-1 whitespace-nowrap font-heading text-[14px] font-semibold leading-[16.8px] tracking-[-0.02em] text-ink transition-colors hover:text-accent ${
                          isActive(l.href) ? "underline decoration-accent decoration-2 underline-offset-[6px]" : ""
                        } ${l.mega && mega === l.mega ? "text-accent" : ""}`
                  }
                >
                  {l.label}
                  {l.mega && <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-300 ${mega === l.mega ? "rotate-180" : ""}`} />}
                </MLink>
              </li>
            ))}
          </ul>
        </div>

        <div className="justify-self-center" onMouseEnter={hide}>
          <Logo />
        </div>

        <div className="flex items-center justify-self-end gap-1.5 sm:gap-2.5" onMouseEnter={hide}>
          <SearchField className="hidden w-[230px] lg:block min-[1400px]:w-[250px]" onOpenChange={setSearching} />
          <button
            aria-label="Search"
            aria-expanded={phoneSearch}
            onClick={() => {
              setPhoneSearch(!phoneSearch);
              setOpen(false);
            }}
            className="grid h-9 w-9 place-items-center rounded-full text-ink/80 hover:bg-ink/5 hover:text-ink lg:hidden"
          >
            {phoneSearch ? <X className="h-[18px] w-[18px]" /> : <Search className="h-[18px] w-[18px]" />}
          </button>
          <div className="hidden sm:block">
            <AccountMenu />
          </div>
          <button aria-label="Cart, 2 items" className="relative grid h-9 w-9 place-items-center rounded-full text-ink/80 transition-colors hover:bg-ink/5 hover:text-ink">
            <ShoppingBag className="h-[19px] w-[19px]" />
            <span className="absolute right-0.5 top-0.5 grid h-3.5 w-3.5 place-items-center rounded-full bg-accent text-[8px] font-medium text-white">2</span>
          </button>
        </div>
      </nav>

      {/* Phone and tablet: the search field opens as a full-width row under the bar */}
      {phoneSearch && (
        <div className="container-x pb-3 lg:hidden">
          <SearchField autoFocus onDone={() => setPhoneSearch(false)} />
        </div>
      )}

      {/* Desktop mega menus */}
      <div
        className={`absolute inset-x-0 top-full hidden border-b border-black/[0.06] bg-white shadow-[0_30px_60px_-30px_rgba(60,40,20,0.35)] transition-[opacity,visibility,translate] duration-300 ease-[cubic-bezier(.2,.8,.2,1)] xl:block ${
          mega ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"
        }`}
        onMouseEnter={() => clearTimeout(timer.current)}
        inert={!mega}
      >
        {(Object.keys(megaPanels) as MegaKey[]).map((k) => {
          const Panel = megaPanels[k];
          return (
            <div key={k} className={`container-x py-10 ${mega === k ? "block" : "hidden"}`} data-mega={mega === k ? "open" : undefined}>
              <Panel close={close} />
            </div>
          );
        })}
      </div>
      {/* Page dimmer under the open menu */}
      <div
        aria-hidden
        onMouseEnter={hide}
        className={`absolute inset-x-0 top-full -z-10 hidden h-screen bg-ink/25 transition-opacity duration-300 xl:block ${mega ? "opacity-100" : "pointer-events-none opacity-0"}`}
      />

      {open && (
        <ul className="container-x flex max-h-[calc(100svh-4rem)] flex-col gap-1 overflow-y-auto pb-5 xl:hidden" data-lenis-prevent>
          {links.map((l) => (
            <li key={l.label} className="border-b border-line last:border-0">
              {l.mega ? (
                <>
                  <button
                    className="flex w-full items-center justify-between py-3 font-heading text-[15px] font-semibold uppercase tracking-[-0.02em]"
                    aria-expanded={mobileSection === l.mega}
                    onClick={() => setMobileSection(mobileSection === l.mega ? null : l.mega!)}
                  >
                    {l.label}
                    <ChevronDown className={`h-4 w-4 transition-transform ${mobileSection === l.mega ? "rotate-180" : ""}`} />
                  </button>
                  {mobileSection === l.mega && (
                    <ul className="grid grid-cols-2 gap-x-4 pb-3">
                      {mobileSections[l.mega].map((m) => (
                        <li key={m.label}>
                          <MLink href={m.href} onClick={close} className="block py-1.5 text-[14px] text-body">
                            {m.label}
                          </MLink>
                        </li>
                      ))}
                    </ul>
                  )}
                </>
              ) : (
                <MLink href={l.href} onClick={close} className="block py-3 font-heading text-[15px] font-semibold uppercase tracking-[-0.02em]">
                  {l.pill ? <span className="inline-flex rounded-full bg-ink px-3.5 py-1.5 text-white">{l.label}</span> : l.label}
                </MLink>
              )}
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
