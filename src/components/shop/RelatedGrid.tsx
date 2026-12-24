"use client";

import { useCallback, useState } from "react";
import QuickView from "@/components/QuickView";
import ShopCard from "./ShopCard";
import type { Product } from "@/lib/products";

/** A row of shop cards with Quick View, for "You may also like". */
export default function RelatedGrid({ products }: { products: Product[] }) {
  const [quick, setQuick] = useState<Product | null>(null);
  const close = useCallback(() => setQuick(null), []);
  return (
    <>
      <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-4 lg:grid-cols-4">
        {products.map((p, i) => (
          <ShopCard key={p.slug} p={p} i={i} onQuick={setQuick} dots />
        ))}
      </div>
      <QuickView product={quick} onClose={close} />
    </>
  );
}
