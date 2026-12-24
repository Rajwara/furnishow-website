import Image from "next/image";
import Link from "next/link";
import { formatPrice, type Product } from "@/lib/products";
import { COLORS, colorsOf, isBestSeller, onSale } from "@/lib/shopFilters";
import { toggleSaved, useSaved } from "@/lib/saved";
import { addToCart } from "@/lib/cart";
import s from "./ShopCard.module.css";

/**
 * Product card in the Home v2 style: square photo, the second photo on hover, Quick View rising
 * from below, sale / best seller / 3D badges, then the name, price and colour dots.
 */
export default function ShopCard({
  p,
  i = 0,
  onQuick,
  sizes = "(min-width:1280px) 25vw, (min-width:1024px) 30vw, 50vw",
  priority,
  dots,
}: {
  p: Product;
  i?: number;
  onQuick: (p: Product) => void;
  sizes?: string;
  priority?: boolean;
  /** Show the product's colours under the price. */
  dots?: boolean;
}) {
  const off = onSale(p) ? Math.round((1 - p.salePrice! / p.price!) * 100) : 0;
  const href = `/shop/${p.slug}`;
  const saved = useSaved().includes(p.slug);
  const colors = dots ? COLORS.filter((c) => colorsOf(p).includes(c.id)) : [];
  return (
    <div className={s.pc} style={{ "--i": i } as React.CSSProperties}>
      <div className={s.top}>
        <Link href={href} className={s.pm} tabIndex={-1} aria-hidden data-cursor="view">
          <span className={s.art}>
            <Image src={p.images[0]} alt="" fill sizes={sizes} priority={priority} />
          </span>
          {p.images[1] && (
            <span className={`${s.art} ${s.b}`}>
              <Image src={p.images[1]} alt="" fill sizes={sizes} />
            </span>
          )}
        </Link>
        <span className={s.badges}>
          {off > 0 && <span className={`${s.badge} ${s.sale}`}>-{off}%</span>}
          {isBestSeller(p) && <span className={`${s.badge} ${s.best}`}>Best seller</span>}
          {p.model && <span className={`${s.badge} ${s.d3}`}>3D</span>}
        </span>
        <span className={s.tools}>
          <button type="button" className={`${s.tool} ${saved ? s.on : ""}`} aria-pressed={saved} aria-label={saved ? `Remove ${p.name} from saved` : `Save ${p.name}`} onClick={() => toggleSaved(p.slug)}>
            <svg viewBox="0 0 24 24" aria-hidden>
              <path d="M12 20.3s-7.8-4.6-7.8-10.3A4.3 4.3 0 0 1 12 7.4a4.3 4.3 0 0 1 7.8 2.6c0 5.7-7.8 10.3-7.8 10.3Z" />
            </svg>
          </button>
          <button type="button" className={s.tool} aria-label={`Add ${p.name} to bag`} onClick={() => addToCart(p.slug)}>
            <svg viewBox="0 0 24 24" aria-hidden>
              <path d="M5.5 8.5h13l-1 11.5h-11l-1-11.5ZM9 8.5V7a3 3 0 0 1 6 0v1.5" />
            </svg>
          </button>
        </span>
        <button type="button" className={s.qv} onClick={() => onQuick(p)} aria-label={`Quick view: ${p.name}`}>
          Quick View
        </button>
      </div>
      <div className={s.pi}>
        <h3>
          <Link href={href}>{p.name}</Link>
        </h3>
        <div className={s.row}>
          <p>
            {formatPrice(onSale(p) ? p.salePrice : p.price)}
            {onSale(p) && <s>{formatPrice(p.price)}</s>}
          </p>
          {colors.length > 0 && (
            <span className={s.dots} title={colors.map((c) => c.label).join(", ")}>
              {colors.map((c) => (
                <i key={c.id} style={{ background: c.swatch }} />
              ))}
              <span className="sr-only">Colours: {colors.map((c) => c.label).join(", ")}</span>
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
