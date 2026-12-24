"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import ArrowButton from "@/components/ArrowButton";
import { addToCart } from "@/lib/cart";

/** Quantity stepper and "Add to bag", which adds the piece and opens the bag. */
export default function AddToBag({ slug, stepper = true }: { slug: string; stepper?: boolean }) {
  const [qty, setQty] = useState(1);
  return (
    <div className="flex flex-wrap items-center gap-3">
      {stepper && (
        <div className="flex h-[50px] items-center rounded-full border border-line bg-white max-sm:h-[46px]">
          <button type="button" onClick={() => setQty(Math.max(1, qty - 1))} aria-label="One fewer" className="grid h-full w-11 place-items-center rounded-full text-ink hover:bg-sand">
            <Minus className="h-4 w-4" aria-hidden />
          </button>
          <span className="w-7 text-center text-[15px] font-semibold tabular-nums text-ink" aria-live="polite" aria-label={`Quantity ${qty}`}>
            {qty}
          </span>
          <button type="button" onClick={() => setQty(Math.min(20, qty + 1))} aria-label="One more" className="grid h-full w-11 place-items-center rounded-full text-ink hover:bg-sand">
            <Plus className="h-4 w-4" aria-hidden />
          </button>
        </div>
      )}
      <ArrowButton
        onClick={() => {
          addToCart(slug, qty);
          setQty(1);
        }}
      >
        Add to bag
      </ArrowButton>
    </div>
  );
}
