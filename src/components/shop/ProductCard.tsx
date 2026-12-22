import Link from "next/link";
import Image from "next/image";
import { Box } from "lucide-react";
import { formatPrice, type Product } from "@/lib/products";

/** Shop card: front photo, second photo fades in on hover, sale and 3D badges. */
export default function ProductCard({ product: p, priority = false }: { product: Product; priority?: boolean }) {
  const onSale = p.salePrice != null && p.price != null && p.salePrice < p.price;
  const off = onSale ? Math.round((1 - p.salePrice! / p.price!) * 100) : 0;
  const sizes = "(min-width:1280px) 340px, (min-width:1024px) 30vw, (min-width:640px) 45vw, 50vw";
  return (
    <Link href={`/shop/${p.slug}`} className="group flex flex-col rounded-2xl bg-white p-2.5 shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition-[box-shadow,translate] duration-500 hover:-translate-y-1 hover:shadow-[0_18px_40px_-12px_rgba(60,40,20,0.25)]">
      <div className="relative aspect-[1200/1425] overflow-hidden rounded-xl bg-[#e6e2de]">
        <Image src={p.images[0]} alt={p.name} fill sizes={sizes} priority={priority} className="object-cover transition-[opacity,scale] duration-700 group-hover:scale-[1.03]" />
        {p.images[1] && (
          <Image src={p.images[1]} alt="" fill sizes={sizes} className="object-cover opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
        )}
        <div className="absolute left-2 top-2 flex gap-1.5">
          {onSale && (
            <span className="rounded-full bg-ink px-2.5 py-0.5 text-[12px] font-bold uppercase leading-[18px] tracking-[0.36px] text-white">-{off}%</span>
          )}
          {p.model && (
            <span className="inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-0.5 text-[12px] font-bold uppercase leading-[18px] tracking-[0.36px] text-ink">
              <Box className="h-3 w-3" strokeWidth={2.2} /> 3D
            </span>
          )}
        </div>
      </div>
      <div className="flex flex-1 flex-col px-1.5 pb-1.5 pt-3.5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-accent">{p.category}</p>
        <h3 className="mt-1.5 font-heading text-[18px] font-bold leading-[1.25] tracking-[-0.4px] text-ink sm:text-[20px]">{p.name}</h3>
        <p className="mt-auto flex flex-wrap items-baseline gap-x-2 pt-2">
          <span className="text-[17px] font-bold tracking-[-0.4px] text-ink sm:text-[18px]">{formatPrice(onSale ? p.salePrice : p.price)}</span>
          {onSale && <span className="text-[14px] text-muted line-through">{formatPrice(p.price)}</span>}
        </p>
      </div>
    </Link>
  );
}
