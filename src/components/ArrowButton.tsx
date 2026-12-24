import Link from "next/link";
import s from "./ArrowButton.module.css";

const Arrow = () => (
  <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M6 14 14 6M7 6h7v7" />
  </svg>
);

/**
 * Label pill with a round ↗ arrow beside it. `light` is the white version for photos and dark sections.
 * On hover the label rolls, the arrow flies through and the circle changes colour.
 */
export default function ArrowButton({
  href,
  children,
  light,
  className = "",
  type = "button",
  onClick,
  disabled,
}: {
  /** A link when given; otherwise a <button> (use `type` and `onClick`). */
  href?: string;
  children: React.ReactNode;
  light?: boolean;
  className?: string;
  type?: "button" | "submit";
  onClick?: () => void;
  disabled?: boolean;
}) {
  const cls = `${s.btn} ${light ? s.light : ""} ${className}`;
  const inner = (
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
  if (!href)
    return (
      <button type={type} onClick={onClick} disabled={disabled} className={`${cls} cursor-pointer disabled:cursor-not-allowed disabled:opacity-50`}>
        {inner}
      </button>
    );
  return href.startsWith("#") ? (
    <a href={href} className={cls}>
      {inner}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}
