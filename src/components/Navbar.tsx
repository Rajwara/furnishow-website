"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, Search, ShoppingBag, X } from "lucide-react";
import Logo from "./Logo";
import Button from "./Button";

const links = [
  { label: "Shop", href: "/#products", dropdown: ["Living Room", "Bedroom", "Dining", "Home Office", "Storage"] },
  { label: "Lookbook", href: "/#collections" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const isActive = (href: string) => !href.includes("#") && (href === "/" ? pathname === "/" : pathname.startsWith(href));
  return (
    <header className="sticky top-0 z-50 border-b border-black/[0.04] bg-cream/90 backdrop-blur">
      <nav className="container-x flex h-16 items-center justify-between">
        <Logo />
        <ul className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <li key={l.label} className="group relative">
              <Link href={l.href} className={`flex items-center gap-1 text-[13px] font-medium hover:text-ink ${isActive(l.href) ? "text-ink" : "text-ink/80"}`}
                aria-current={isActive(l.href) ? "page" : undefined}>
                {l.label}
                {l.dropdown && <ChevronDown className="h-3.5 w-3.5" />}
              </Link>
              {l.dropdown && (
                <div className="invisible absolute left-1/2 top-full w-44 -translate-x-1/2 pt-3 opacity-0 transition-all group-hover:visible group-hover:opacity-100">
                  <ul className="rounded-xl border border-line bg-white p-2 shadow-lg">
                    {l.dropdown.map((d) => (
                      <li key={d}>
                        <Link href="/#spaces" className="block rounded-lg px-3 py-2 text-[13px] hover:bg-cream">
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
            <span className="absolute -right-1.5 -top-1.5 grid h-3.5 w-3.5 place-items-center rounded-full bg-accent text-[8px] font-bold text-white">
              2
            </span>
          </button>
          <Button href="/#products" className="hidden sm:inline-flex">Shop Now</Button>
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
