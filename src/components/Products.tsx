import Button from "./Button";
import { Eyebrow } from "./SectionHeading";
import ProductCard from "./shop/ProductCard";
import { products } from "@/lib/products";

/** Homepage selection: one piece from each of the first eight categories. */
const picks = [...new Map(products.map((p) => [p.category, p])).values()].slice(0, 8);

export default function Products() {
  return (
    <section id="products" className="bg-sand py-24">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <Eyebrow num="03">Curated Selection</Eyebrow>
            <h2 data-split className="t-h2 mt-3.5">
              Pieces Made To
              <br />
              Live With
            </h2>
          </div>
          <Button href="/shop" className="self-start sm:self-auto">View all Products</Button>
        </div>

        <div data-stagger className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {picks.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
