export function Eyebrow({ num, children, className = "" }: { num?: string; children: React.ReactNode; className?: string }) {
  return (
    <span className={`eyebrow t-subtitle ${className}`}>
      {num && <span className="num">{num}</span>}
      <span className="bar" />
      {children}
    </span>
  );
}
