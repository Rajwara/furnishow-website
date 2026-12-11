import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

type Variant = "dark" | "light" | "outline-dark" | "outline";

const styles: Record<Variant, string> = {
  dark: "bg-ink text-white hover:bg-ink-soft",
  light: "bg-white text-ink hover:bg-cream",
  "outline-dark": "border border-white/20 text-white hover:bg-white/10",
  outline: "border border-line bg-white/60 text-ink hover:bg-white",
};

export default function Button({
  href = "#",
  children,
  variant = "dark",
  className = "",
  arrow = true,
}: {
  href?: string;
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
  arrow?: boolean;
}) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-[13px] font-semibold transition-colors ${styles[variant]} ${className}`}
    >
      {children}
      {arrow && <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.25} />}
    </Link>
  );
}
