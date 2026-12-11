import Link from "next/link";
import { Armchair } from "lucide-react";

export default function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2">
      <span
        className={`grid h-8 w-8 place-items-center rounded-md ${
          dark ? "bg-white text-ink" : "bg-ink text-white"
        }`}
      >
        <Armchair className="h-[18px] w-[18px]" strokeWidth={2} />
      </span>
      <span className={`text-lg font-bold tracking-tight ${dark ? "text-white" : "text-ink"}`}>
        FURNISHOW
      </span>
    </Link>
  );
}
