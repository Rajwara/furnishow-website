import Link from "next/link";
import s from "./TouchButton.module.css";

/** Dark pill button whose yellow dot floods the whole button on hover. */
export default function TouchButton({
  href,
  children,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  const inner = (
    <>
      <span className={s.text}>{children}</span>
      <span className={s.dot} aria-hidden="true" />
    </>
  );
  // Same-page "#..." links stay plain anchors so the smooth scroller can handle them.
  return href.startsWith("#") ? (
    <a href={href} className={`${s.btn} ${className}`}>{inner}</a>
  ) : (
    <Link href={href} className={`${s.btn} ${className}`}>{inner}</Link>
  );
}

/** Stand-alone strip used to show the button on the test page. */
export function TouchButtonStrip() {
  return (
    <section className={s.strip}>
      <p>Have a room in mind?</p>
      <TouchButton href="#enquiry">Get in touch</TouchButton>
    </section>
  );
}
