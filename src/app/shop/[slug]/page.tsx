import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Box, Check, ChevronRight, ShieldCheck, Truck } from "lucide-react";
import AnnouncementBar from "@/components/promo/AnnouncementBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageMotion from "@/components/motion/PageMotion";
import Button from "@/components/Button";
import ProductGallery from "@/components/shop/ProductGallery";
import RelatedGrid from "@/components/shop/RelatedGrid";
import AddToBag from "@/components/cart/AddToBag";
import SubHeading from "@/components/SubHeading";
import { categorySlug, formatPrice, getProduct, products } from "@/lib/products";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return {};
  return {
    title: p.name,
    description: p.summary,
    alternates: { canonical: `/shop/${p.slug}` },
    openGraph: { title: p.name, description: p.summary, images: [{ url: p.images[0], width: 1200, height: 1425 }] },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) notFound();

  const onSale = p.salePrice != null && p.price != null && p.salePrice < p.price;
  const sameCat = products.filter((x) => x.category === p.category && x.slug !== p.slug);
  const related = [...sameCat, ...products.filter((x) => x.category !== p.category)].slice(0, 4);

  const sections = [
    { title: "Description", lines: p.details.description.length ? p.details.description : [p.summary] },
    { title: "Dimensions", lines: p.details.dimensions },
    { title: "Materials & finish", lines: p.details.material },
    { title: "Delivery & returns", lines: p.details.delivery },
  ].filter((s) => s.lines.length);

  return (
    <>
      <AnnouncementBar />
      <Navbar />
      <main className="bg-ivory">
        <div className="container-x pb-20 pt-8">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-[13px] text-body">
            <Link href="/" className="hover:text-ink">Home</Link>
            <ChevronRight className="h-3.5 w-3.5 text-faint" />
            <Link href="/shop" className="hover:text-ink">Shop</Link>
            <ChevronRight className="h-3.5 w-3.5 text-faint" />
            <Link href={`/shop?category=${categorySlug(p.category)}`} className="hover:text-ink">{p.category}</Link>
            <ChevronRight className="h-3.5 w-3.5 text-faint" />
            <span className="text-ink">{p.name}</span>
          </nav>

          <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-16">
            <ProductGallery images={p.images} name={p.name} model={p.model} />

            <div>
              <SubHeading>{p.category}</SubHeading>
              <h1 className="mt-4 font-heading text-[clamp(32px,3.6vw,52px)] font-bold uppercase leading-[1] tracking-[-0.05em] text-ink">{p.name}</h1>

              <div className="mt-5 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span className="font-heading text-[30px] font-bold tracking-[-0.03em] text-ink">{formatPrice(onSale ? p.salePrice : p.price)}</span>
                {onSale && (
                  <>
                    <span className="text-[18px] text-muted line-through">{formatPrice(p.price)}</span>
                    <span className="rounded-full bg-ink px-2.5 py-0.5 text-[12px] font-bold uppercase leading-[18px] tracking-[0.36px] text-white">
                      Save {formatPrice(p.price! - p.salePrice!)}
                    </span>
                  </>
                )}
              </div>

              <p className="t-body mt-6">{p.summary}</p>

              <ul className="mt-6 space-y-2 text-[14px] text-ink">
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-accent" strokeWidth={2.4} /> {p.inStock ? "In stock" : "Made to order"}
                </li>
                <li className="flex items-center gap-2"><Truck className="h-4 w-4 text-accent" /> Delivered in 3–6 weeks</li>
                <li className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-accent" /> 10-year craftsmanship warranty</li>
                {p.model && <li className="flex items-center gap-2"><Box className="h-4 w-4 text-accent" /> View it in 3D from the gallery</li>}
              </ul>

              <div className="mt-8 flex flex-wrap gap-x-4 gap-y-3">
                <AddToBag slug={p.slug} />
                <Button href="/contact" variant="outline">Enquire</Button>
              </div>
              <p className="mt-3 text-[12px] text-body">SKU: {p.sku}</p>

              <div className="mt-10 border-t border-line">
                {sections.map((s, i) => (
                  <details key={s.title} open={i === 0} className="group border-b border-line">
                    <summary className="flex cursor-pointer list-none items-center justify-between py-5 font-heading text-[16px] font-bold uppercase tracking-[-0.03em] text-ink [&::-webkit-details-marker]:hidden">
                      {s.title}
                      <span aria-hidden className="text-[22px] font-normal leading-none text-body transition-transform group-open:rotate-45">+</span>
                    </summary>
                    <div className="space-y-2 pb-6 text-[15px] leading-[1.6] text-body">
                      {s.lines.map((l, j) =>
                        /^[A-Z][A-Za-z &/-]{1,30}:\s*$/.test(l) ? (
                          <p key={j} className="pt-2 font-semibold text-ink">{l.replace(/:\s*$/, "")}</p>
                        ) : l.includes(": ") && l.indexOf(": ") < 32 ? (
                          <p key={j}>
                            <span className="font-semibold text-ink">{l.slice(0, l.indexOf(": "))}:</span> {l.slice(l.indexOf(": ") + 2)}
                          </p>
                        ) : (
                          <p key={j}>{l}</p>
                        ),
                      )}
                    </div>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </div>

        <section className="border-t border-line py-20">
          <div className="container-x">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <SubHeading>Keep browsing</SubHeading>
                <h2 data-split className="mt-4 font-heading text-[length:var(--heading-2)] font-bold uppercase leading-[1.05] tracking-[-0.05em] text-ink">You may also like</h2>
              </div>
              <Button href={`/shop?category=${categorySlug(p.category)}`} variant="outline">More {p.category}</Button>
            </div>
            <div className="mt-10">
              <RelatedGrid products={related} />
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <PageMotion />
    </>
  );
}
