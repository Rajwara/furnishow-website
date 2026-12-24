import Link from "next/link";
import s from "./ArrowButton.module.css";

type Variant = "dark" | "light" | "outline-dark" | "outline";

/**
 * Class names for the site button (the homepage's pill + round arrow), for elements that can't
 * use <Button>, such as a <button> or a <span> inside a card link. Put <ButtonInner> inside.
 */
export const buttonClass = (variant: Variant = "dark", full = false) =>
  [s.btn, variant === "light" && s.light, variant === "outline" && s.outline, variant === "outline-dark" && s.outlineLight, full && s.full].filter(Boolean).join(" ");

const Arrow = () => (
  <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M6 14 14 6M7 6h7v7" />
  </svg>
);

/** The label pill and arrow circle. */
export const ButtonInner = ({ children }: { children: React.ReactNode }) => (
  <>
    <span className={s.pill}>
      <span>{children}</span>
      <span aria-hidden>{children}</span>
    </span>
    <span className={s.dot} aria-hidden>
      <Arrow />
      <Arrow />
    </span>
  </>
);

/**
 * Site-wide link button, in the homepage style: a label pill with a round ↗ beside it.
 * `outline` is the ringed version for a second choice. Same-page "#..." links stay plain anchors
 * so the smooth scroller handles them.
 */
export default function Button({
  href = "#",
  children,
  variant = "dark",
  full,
  className = "",
  ...props
}: {
  href?: string;
  children: React.ReactNode;
  variant?: Variant;
  /** Stretch to the full width of its container. */
  full?: boolean;
  className?: string;
} & Omit<React.ComponentProps<typeof Link>, "href" | "className" | "children">) {
  const cls = `${buttonClass(variant, full)} ${className}`;
  if (href.startsWith("#")) {
    const { prefetch: _p, replace: _r, scroll: _s, ...aProps } = props as Record<string, unknown>;
    void _p;
    void _r;
    void _s;
    return (
      <a {...(aProps as React.AnchorHTMLAttributes<HTMLAnchorElement>)} href={href} className={cls}>
        <ButtonInner>{children}</ButtonInner>
      </a>
    );
  }
  return (
    <Link {...props} href={href} className={cls}>
      <ButtonInner>{children}</ButtonInner>
    </Link>
  );
}
