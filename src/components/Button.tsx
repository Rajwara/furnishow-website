import Link from "next/link";

type Variant = "dark" | "light" | "outline-dark" | "outline";

/** Class names for the site button, for elements that can't use <Button> (e.g. a <button>). */
export const buttonClass = (variant: Variant = "dark") => `btn-touch${variant === "dark" ? "" : ` btn-touch--${variant}`}`;

/** The dot that floods the button on hover. Put it after the label. */
export const ButtonInner = ({ children }: { children: React.ReactNode }) => (
  <>
    <span className="bt-text">{children}</span>
    <span className="bt-dot" aria-hidden="true" />
  </>
);

/**
 * Site-wide button: a pill whose small dot grows to fill it on hover.
 * Same-page "#..." links stay plain anchors so the smooth scroller handles them.
 */
export default function Button({
  href = "#",
  children,
  variant = "dark",
  className = "",
  ...rest
}: {
  href?: string;
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
  /** @deprecated kept so older calls still compile; the dot replaces the arrow. */
  arrow?: boolean;
} & Omit<React.ComponentProps<typeof Link>, "href" | "className" | "children">) {
  const { arrow: _arrow, ...props } = rest as typeof rest & { arrow?: boolean };
  void _arrow;
  const cls = `${buttonClass(variant)} ${className}`;
  if (href.startsWith("#")) {
    const { prefetch: _p, replace: _r, scroll: _s, ...aProps } = props as Record<string, unknown>;
    void _p; void _r; void _s;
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
