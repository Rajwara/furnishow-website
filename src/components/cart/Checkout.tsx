"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState, useSyncExternalStore } from "react";
import { Banknote, CreditCard, Lock, Minus, Plus, ShieldCheck, Truck } from "lucide-react";
import ArrowButton from "@/components/ArrowButton";
import SubHeading from "@/components/SubHeading";
import { cartSummary, clearCart, removeFromCart, setQty, useCart } from "@/lib/cart";
import { CONTACT } from "@/lib/contact";
import { CITIES, checkCustomer, orderText, whatsappLink, type OrderRequest, type PricedOrder } from "@/lib/order";
import { formatPrice } from "@/lib/products";

type Customer = OrderRequest["customer"];
const EMPTY: Customer = { name: "", phone: "", email: "", address: "", city: "Lahore", notes: "" };
const LAST = "furnishow:last-order";
const noop = () => () => {};
function readLast() {
  if (typeof window === "undefined") return null;
  try {
    return JSON.parse(sessionStorage.getItem(LAST) ?? "null");
  } catch {
    return null;
  }
}

const box = (err?: string) =>
  `block w-full rounded-2xl border bg-white px-4 py-3.5 text-[15px] text-ink outline-none transition-[border-color,box-shadow] placeholder:text-muted/70 focus:border-ink focus:shadow-[0_0_0_4px_rgba(12,11,10,.06)] ${
    err ? "border-[#ba0f26]/60" : "border-line"
  }`;

function Field({ label, name, error, hint, children }: { label: string; name: string; error?: string; hint?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={`co-${name}`} className="mb-2 block text-[12.5px] font-semibold uppercase tracking-[0.08em] text-body">
        {label}
      </label>
      {children}
      {error ? (
        <p id={`co-${name}-err`} className="mt-1.5 text-[12.5px] font-medium text-[#ba0f26]">
          {error}
        </p>
      ) : hint ? (
        <p className="mt-1.5 text-[12.5px] text-muted">{hint}</p>
      ) : null}
    </div>
  );
}

/** The checkout: delivery details and cash on delivery on the left, the order on the right. */
export default function Checkout() {
  const { lines } = useCart();
  const { items, count, subtotal, savings } = cartSummary(lines);
  const [c, setC] = useState<Customer>(EMPTY);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [fail, setFail] = useState("");
  // The last order, so a refresh of the thank-you screen still shows it.
  const [done, setDone] = useState<{ order: PricedOrder; emailed: boolean } | null>(readLast);
  const ready = useSyncExternalStore(noop, () => true, () => false);
  const top = useRef<HTMLDivElement>(null);

  const set = (k: keyof Customer) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setC({ ...c, [k]: e.target.value });
    if (errors[k]) {
      const next = { ...errors };
      delete next[k];
      setErrors(next);
    }
  };
  const aria = (k: string) => ({ id: `co-${k}`, name: k, "aria-invalid": !!errors[k], "aria-describedby": errors[k] ? `co-${k}-err` : undefined });

  const place = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = checkCustomer(c);
    setErrors(errs);
    setFail("");
    if (Object.keys(errs).length) {
      document.getElementById(`co-${Object.keys(errs)[0]}`)?.focus();
      return;
    }
    setBusy(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items: lines, customer: c, payment: "cod" } satisfies OrderRequest),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "We couldn't place your order.");
      sessionStorage.setItem(LAST, JSON.stringify(data));
      setDone(data);
      clearCart();
      top.current?.scrollIntoView({ block: "start" });
    } catch (err) {
      setFail(err instanceof Error ? err.message : "We couldn't place your order. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  if (!ready) return <div className="min-h-[60vh]" />;

  /* ---- thank you ---- */
  if (done && !items.length) {
    const o = done.order;
    return (
      <div ref={top} className="mx-auto max-w-[720px] scroll-mt-28 py-6 text-center">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-ink text-white">
          <svg viewBox="0 0 12 12" className="h-6 w-6" aria-hidden>
            <path d="M2.5 6.2 5 8.6l4.5-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <SubHeading className="mt-7 justify-center">Order {o.id}</SubHeading>
        <h1 className="mt-4 font-heading text-[clamp(34px,5vw,64px)] font-bold uppercase leading-[0.98] tracking-[-0.05em] text-ink">
          Thank you, {o.customer.name.split(" ")[0]}
        </h1>
        <p className="mx-auto mt-4 max-w-[520px] text-[16px] leading-[1.6] text-body">
          {done.emailed
            ? `Your order is placed. We'll call you on ${o.customer.phone} within one working day to confirm your delivery date.`
            : "One last step: send your order to our team on WhatsApp so we can confirm your delivery date."}{" "}
          You pay <strong className="text-ink">{formatPrice(o.total)}</strong> in cash when it arrives.
        </p>
        {!done.emailed && (
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <ArrowButton href={whatsappLink(orderText(o))}>Send order on WhatsApp</ArrowButton>
          </div>
        )}

        <div className="mt-10 rounded-[24px] border border-line bg-white p-6 text-left sm:p-8">
          <ul className="divide-y divide-line">
            {o.items.map((i) => (
              <li key={i.slug} className="flex justify-between gap-4 py-3 text-[14.5px]">
                <span className="text-ink">
                  <strong className="font-semibold">{i.qty} ×</strong> {i.name}
                </span>
                <span className="shrink-0 font-semibold text-ink">{formatPrice(i.total)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-2 flex items-baseline justify-between border-t border-line pt-4">
            <span className="font-heading text-[15px] font-bold uppercase tracking-[-0.03em] text-ink">Cash to pay on delivery</span>
            <span className="font-heading text-[22px] font-bold tracking-[-0.03em] text-ink">{formatPrice(o.total)}</span>
          </div>
          <div className="mt-6 grid gap-4 border-t border-line pt-5 text-[14px] leading-[1.55] text-body sm:grid-cols-2">
            <p>
              <span className="block text-[12px] font-semibold uppercase tracking-[0.08em] text-muted">Delivering to</span>
              {o.customer.name}
              <br />
              {o.customer.address}, {o.customer.city}
            </p>
            <p>
              <span className="block text-[12px] font-semibold uppercase tracking-[0.08em] text-muted">Questions?</span>
              Call{" "}
              <a href={`tel:${CONTACT.phone.replace(/\s/g, "")}`} className="font-semibold text-ink">
                {CONTACT.phone}
              </a>{" "}
              and quote {o.id}.
            </p>
          </div>
        </div>
        <div className="mt-8 flex justify-center">
          <Link href="/shop" className="text-[14px] font-semibold text-ink underline underline-offset-4 hover:text-accent">
            Continue shopping
          </Link>
        </div>
      </div>
    );
  }

  /* ---- empty bag ---- */
  if (!items.length) {
    return (
      <div className="mx-auto max-w-[480px] py-16 text-center">
        <h1 className="font-heading text-[clamp(34px,5vw,56px)] font-bold uppercase leading-[1] tracking-[-0.05em] text-ink">Your bag is empty</h1>
        <p className="mt-4 text-[16px] leading-[1.6] text-body">Add a piece or two, then come back here to check out with cash on delivery.</p>
        <ArrowButton href="/shop" className="mt-8">
          Shop the collection
        </ArrowButton>
      </div>
    );
  }

  /* ---- checkout ---- */
  return (
    <div ref={top}>
      <SubHeading>Checkout</SubHeading>
      <h1 className="mt-4 font-heading text-[clamp(40px,6vw,88px)] font-bold uppercase leading-[0.92] tracking-[-0.06em] text-ink">Almost yours</h1>

      <form noValidate onSubmit={place} className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,440px)] lg:items-start lg:gap-12">
        <div className="space-y-8">
          {/* Contact */}
          <section className="rounded-[24px] border border-line bg-white/70 p-6 sm:p-8">
            <h2 className="flex items-center gap-3 font-heading text-[20px] font-bold uppercase tracking-[-0.04em] text-ink">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-ink text-[13px] text-white">1</span> Your details
            </h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <Field label="Full name *" name="name" error={errors.name}>
                  <input {...aria("name")} autoComplete="name" value={c.name} onChange={set("name")} className={box(errors.name)} />
                </Field>
              </div>
              <Field label="Phone *" name="phone" error={errors.phone} hint="We call to confirm your delivery.">
                <input {...aria("phone")} type="tel" inputMode="tel" autoComplete="tel" placeholder="0300 1234567" value={c.phone} onChange={set("phone")} className={box(errors.phone)} />
              </Field>
              <Field label="Email" name="email" error={errors.email} hint="Optional, for your order confirmation.">
                <input {...aria("email")} type="email" autoComplete="email" value={c.email} onChange={set("email")} className={box(errors.email)} />
              </Field>
            </div>
          </section>

          {/* Delivery */}
          <section className="rounded-[24px] border border-line bg-white/70 p-6 sm:p-8">
            <h2 className="flex items-center gap-3 font-heading text-[20px] font-bold uppercase tracking-[-0.04em] text-ink">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-ink text-[13px] text-white">2</span> Delivery
            </h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-[minmax(0,1fr)_200px]">
              <Field label="Address *" name="address" error={errors.address}>
                <input {...aria("address")} autoComplete="street-address" placeholder="House, street, area" value={c.address} onChange={set("address")} className={box(errors.address)} />
              </Field>
              <Field label="City *" name="city" error={errors.city}>
                <select {...aria("city")} autoComplete="address-level2" value={c.city} onChange={set("city")} className={`${box(errors.city)} appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 20 20%22><path d=%22m5 8 5 5 5-5%22 fill=%22none%22 stroke=%22%230c0b0a%22 stroke-width=%221.6%22/></svg>')] bg-[length:18px] bg-[right_14px_center] bg-no-repeat pr-10`}>
                  {CITIES.map((x) => (
                    <option key={x}>{x}</option>
                  ))}
                </select>
              </Field>
              <div className="sm:col-span-2">
                <Field label="Notes for delivery" name="notes">
                  <textarea {...aria("notes")} rows={3} placeholder="Floor, lift access, best time to call…" value={c.notes} onChange={set("notes")} className={`${box()} resize-none`} />
                </Field>
              </div>
            </div>
          </section>

          {/* Payment */}
          <section className="rounded-[24px] border border-line bg-white/70 p-6 sm:p-8">
            <h2 className="flex items-center gap-3 font-heading text-[20px] font-bold uppercase tracking-[-0.04em] text-ink">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-ink text-[13px] text-white">3</span> Payment
            </h2>
            <fieldset className="mt-6 grid gap-3">
              <legend className="sr-only">Payment method</legend>
              <label className="flex cursor-pointer items-start gap-4 rounded-2xl border-2 border-ink bg-white p-4">
                <input type="radio" name="payment" value="cod" defaultChecked className="mt-1 h-4 w-4 accent-[#0c0b0a]" />
                <span className="flex-1">
                  <span className="flex items-center gap-2 font-semibold text-ink">
                    <Banknote className="h-5 w-5" strokeWidth={1.7} aria-hidden /> Cash on delivery
                  </span>
                  <span className="mt-1 block text-[13.5px] leading-[1.5] text-body">Pay in cash when your furniture arrives and is placed in your home. No advance needed.</span>
                </span>
              </label>
              <label className="flex cursor-not-allowed items-start gap-4 rounded-2xl border border-line bg-white/50 p-4 opacity-60">
                <input type="radio" name="payment" value="card" disabled className="mt-1 h-4 w-4" />
                <span className="flex-1">
                  <span className="flex items-center gap-2 font-semibold text-ink">
                    <CreditCard className="h-5 w-5" strokeWidth={1.7} aria-hidden /> Card or bank transfer
                    <span className="rounded-full bg-sand px-2 py-0.5 text-[11px] font-semibold text-body">Coming soon</span>
                  </span>
                </span>
              </label>
            </fieldset>
          </section>
        </div>

        {/* Order summary */}
        <aside className="rounded-[24px] bg-sand p-6 sm:p-8 lg:sticky lg:top-28" aria-label="Order summary">
          <div className="flex items-center justify-between">
            <h2 className="font-heading text-[20px] font-bold uppercase tracking-[-0.04em] text-ink">Your order</h2>
            <span className="text-[13px] text-body">
              {count} {count === 1 ? "piece" : "pieces"}
            </span>
          </div>
          <ul className="mt-5 divide-y divide-ink/10">
            {items.map(({ p, qty, total }) => (
              <li key={p.slug} className="flex gap-3.5 py-4">
                <span className="relative h-[72px] w-[72px] shrink-0 overflow-hidden rounded-xl bg-[#e4deda]">
                  <Image src={p.images[0]} alt="" fill sizes="72px" className="object-contain p-1" />
                </span>
                <div className="flex min-w-0 flex-1 flex-col">
                  <div className="flex justify-between gap-3">
                    <Link href={`/shop/${p.slug}`} className="min-w-0 font-heading text-[14px] font-bold uppercase leading-[1.15] tracking-[-0.03em] text-ink hover:underline">
                      {p.name}
                    </Link>
                    <span className="shrink-0 text-[14px] font-semibold text-ink">{formatPrice(total)}</span>
                  </div>
                  <div className="mt-auto flex items-center justify-between pt-2">
                    <div className="flex h-8 items-center rounded-full border border-ink/10 bg-white">
                      <button type="button" onClick={() => setQty(p.slug, qty - 1)} aria-label={`One fewer ${p.name}`} className="grid h-8 w-8 place-items-center rounded-full hover:bg-sand">
                        <Minus className="h-3 w-3" aria-hidden />
                      </button>
                      <span className="w-6 text-center text-[13px] font-semibold tabular-nums">{qty}</span>
                      <button type="button" onClick={() => setQty(p.slug, qty + 1)} aria-label={`One more ${p.name}`} className="grid h-8 w-8 place-items-center rounded-full hover:bg-sand">
                        <Plus className="h-3 w-3" aria-hidden />
                      </button>
                    </div>
                    <button type="button" onClick={() => removeFromCart(p.slug)} className="text-[12px] font-semibold text-muted underline underline-offset-4 hover:text-ink">
                      Remove
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <dl className="mt-2 space-y-2 border-t border-ink/10 pt-4 text-[14px]">
            <div className="flex justify-between text-body">
              <dt>Subtotal</dt>
              <dd className="font-semibold text-ink">{formatPrice(subtotal)}</dd>
            </div>
            {savings > 0 && (
              <div className="flex justify-between text-body">
                <dt>You save</dt>
                <dd className="font-semibold text-[#ba0f26]">{formatPrice(savings)}</dd>
              </div>
            )}
            <div className="flex justify-between text-body">
              <dt>White-glove delivery</dt>
              <dd className="font-semibold text-ink">Free</dd>
            </div>
            <div className="flex items-baseline justify-between border-t border-ink/10 pt-3">
              <dt className="font-heading text-[15px] font-bold uppercase tracking-[-0.03em] text-ink">Pay on delivery</dt>
              <dd className="font-heading text-[24px] font-bold tracking-[-0.03em] text-ink">{formatPrice(subtotal)}</dd>
            </div>
          </dl>
          <ArrowButton type="submit" disabled={busy} className="mt-6 w-full [&>span:first-child]:flex-1">
            {busy ? "Placing your order…" : "Place order"}
          </ArrowButton>
          {fail && (
            <p role="alert" className="mt-3 text-center text-[13px] font-medium text-[#ba0f26]">
              {fail}
            </p>
          )}
          <ul className="mt-5 space-y-2 text-[12.5px] text-body">
            <li className="flex items-center gap-2">
              <Truck className="h-4 w-4 text-accent" aria-hidden /> Delivered and placed in 3–6 weeks
            </li>
            <li className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-accent" aria-hidden /> 10-year warranty on every frame
            </li>
            <li className="flex items-center gap-2">
              <Lock className="h-4 w-4 text-accent" aria-hidden /> Your details are only used for this order
            </li>
          </ul>
        </aside>
      </form>
    </div>
  );
}
