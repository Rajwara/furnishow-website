import { Sparkles } from "lucide-react";

export default function TopBar({
  text = "Autumn 2026 Collection is here — handcrafted in 14 days",
}: {
  text?: string;
}) {
  return (
    <div className="bg-ink py-2 text-center text-[11px] font-medium text-white/85">
      <span className="inline-flex items-center gap-1.5">
        <Sparkles className="h-3 w-3" />
        {text}
      </span>
    </div>
  );
}
