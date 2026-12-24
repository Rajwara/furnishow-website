import SubHeading from "./SubHeading";

/**
 * Section label. Now drawn in the homepage style (spinning ✳ and an uppercase label);
 * `num` is accepted for older calls but no longer shown.
 */
export function Eyebrow({ children, className = "" }: { num?: string; children: React.ReactNode; className?: string }) {
  return <SubHeading className={className}>{children}</SubHeading>;
}
