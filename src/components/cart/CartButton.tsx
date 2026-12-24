"use client";

import { ShoppingBag } from "lucide-react";
import { cartSummary, openCart, useCart } from "@/lib/cart";
import CartDrawer from "./CartDrawer";

/** The bag icon in the menu, with the number of pieces in it. Opens the bag panel. */
export default function CartButton() {
  const { count } = cartSummary(useCart().lines);
  return (
    <>
      <button
        type="button"
        onClick={openCart}
        aria-label={count ? `Bag, ${count} ${count === 1 ? "item" : "items"}` : "Bag, empty"}
        aria-haspopup="dialog"
        className="relative grid h-9 w-9 place-items-center rounded-full text-ink/80 transition-colors hover:bg-ink/5 hover:text-ink"
      >
        <ShoppingBag className="h-[19px] w-[19px]" aria-hidden />
        {count > 0 && (
          <span key={count} className="absolute -right-0.5 -top-0.5 grid h-[17px] min-w-[17px] animate-[pop_.4s_cubic-bezier(.34,1.56,.64,1)] place-items-center rounded-full bg-accent px-1 text-[10px] font-semibold text-white">
            {count > 99 ? "99+" : count}
          </span>
        )}
      </button>
      <CartDrawer />
    </>
  );
}
