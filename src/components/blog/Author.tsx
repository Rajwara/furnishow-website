export default function Author({
  name,
  sub,
  dark = false,
  nameClass = "text-[12px] font-semibold leading-[1.2] text-ink",
  subClass = "text-[12px] leading-[1.5] text-body",
}: {
  name: string;
  sub?: string;
  dark?: boolean;
  nameClass?: string;
  subClass?: string;
}) {
  const initials = name.split(" ").map((n) => n[0]).join("");
  return (
    <div className="flex items-center gap-2.5">
      <span
        className={`grid h-8 w-8 shrink-0 place-items-center rounded-full text-[10px] font-semibold ${
          dark ? "bg-white/20 text-white" : "bg-sand-dark text-ink"
        }`}
      >
        {initials}
      </span>
      <div>
        <p className={dark ? `${nameClass} !text-white` : nameClass}>{name}</p>
        {sub && <p className={`mt-0.5 ${dark ? `${subClass} !text-white/70` : subClass}`}>{sub}</p>}
      </div>
    </div>
  );
}
