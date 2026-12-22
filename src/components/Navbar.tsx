"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, Search, ShoppingBag, X } from "lucide-react";
import Logo from "./Logo";
import Button from "./Button";

const links = [
  {
    label: "Shop",
    href: "/shop",
    dropdown: [
      ["All products", "/shop"],
      ["Sofas", "/shop?category=sofa-sets"],
      ["Arm Chairs", "/shop?category=arm-chairs"],
      ["Beds", "/shop?category=beds"],
      ["Dining Tables", "/shop?category=dining-tables"],
      ["Coffee Tables", "/shop?category=coffee-tables"],
      ["Credenzas", "/shop?category=credenza"],
    ],
  },
  { label: "Lookbook", href: "/#collections" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      setHidden(y > 300 && y > last);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const isActive = (href: string) => !href.includes("#") && (href === "/" ? pathname === "/" : pathname.startsWith(href));
  return (
    <header
      className={`sticky top-0 z-50 border-b backdrop-blur transition-[transform,background-color,border-color,box-shadow] duration-500 ease-[cubic-bezier(.2,.8,.2,1)] ${
        hidden && !open ? "-translate-y-full" : "translate-y-0"
      } ${scrolled ? "border-black/[0.06] bg-cream/80 shadow-[0_8px_30px_-20px_rgba(0,0,0,0.25)]" : "border-black/[0.04] bg-cream/90"}`}
    >
      <nav className={`container-x flex items-center justify-between transition-[height] duration-500 ${scrolled ? "h-14" : "h-16"}`}>
        <Logo />
        <ul className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <li key={l.label} className="group relative">
              <Link href={l.href} className={`flex items-center gap-1 text-[14px] font-semibold leading-[16.8px] tracking-[-0.14px] hover:text-ink text-ink ${isActive(l.href) ? "underline decoration-accent decoration-2 underline-offset-[6px]" : ""}`}
                aria-current={isActive(l.href) ? "page" : undefined}>
                {l.label}
                {l.dropdown && <ChevronDown className="h-3.5 w-3.5" />}
              </Link>
              {l.dropdown && (
                <div className="invisible absolute left-1/2 top-full w-44 -translate-x-1/2 pt-3 opacity-0 transition-all group-hover:visible group-hover:opacity-100">
                  <ul className="rounded-xl border border-line bg-white p-2 shadow-lg">
                    {l.dropdown.map(([d, href]) => (
                      <li key={d}>
                        <Link href={href} className="block rounded-lg px-3 py-2 text-[13px] hover:bg-cream">
                          {d}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-4">
          <button aria-label="Search" className="text-ink/80 hover:text-ink">
            <Search className="h-[18px] w-[18px]" />
          </button>
          <button aria-label="Cart" className="relative text-ink/80 hover:text-ink">
            <ShoppingBag className="h-[18px] w-[18px]" />
            <span className="absolute -right-1.5 -top-1.5 grid h-3.5 w-3.5 place-items-center rounded-full bg-accent text-[8px] font-medium text-white">
              2
            </span>
          </button>
          <Button href="/shop" className="hidden sm:inline-flex">Shop Now</Button>
          <button className="md:hidden" aria-label="Menu" onClick={() => setOpen(!open)}>
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>
      {open && (
        <ul className="container-x flex flex-col gap-1 pb-4 md:hidden">
          {links.map((l) => (
            <li key={l.label}>
              <Link href={l.href} onClick={() => setOpen(false)} className="block py-2 text-sm font-medium">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
