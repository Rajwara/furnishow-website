export default function Author({ name, sub, dark = false }: { name: string; sub?: string; dark?: boolean }) {
  const initials = name.split(" ").map((n) => n[0]).join("");
  return (
    <div className="flex items-center gap-2.5">
      <span
        className={`grid h-7 w-7 shrink-0 place-items-center rounded-full text-[9px] font-semibold ${
          dark ? "bg-white/20 text-white" : "bg-sand-dark text-ink"
        }`}
      >
        {initials}
      </span>
      <div>
        <p className="text-[11px] font-semibold">{name}</p>
        {sub && <p className={`text-[10px] ${dark ? "text-white/70" : "text-muted"}`}>{sub}</p>}
      </div>
    </div>
  );
}
