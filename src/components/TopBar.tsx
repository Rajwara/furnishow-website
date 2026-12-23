import { Sparkles } from "lucide-react";

export default function TopBar({
  text = "Autumn 2026 Collection is here — handcrafted in 14 days",
}: {
  text?: string;
}) {
  return (
    <div className="border-t border-white/10 bg-ink py-2 text-center text-[14px] leading-[21px] font-normal text-white/90">
      <span className="inline-flex items-center gap-1.5">
        <Sparkles className="h-3 w-3" />
        {text}
      </span>
    </div>
  );
}
