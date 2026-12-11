export function Eyebrow({ num, children }: { num?: string; children: React.ReactNode }) {
  return (
    <span className="eyebrow t-subtitle">
      {num && <span className="num">{num}</span>}
      <span className="bar" />
      {children}
    </span>
  );
}
