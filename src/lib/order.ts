import { products } from "./products";
import { CONTACT } from "./contact";

/** What the checkout form sends to /api/orders. */
export type OrderRequest = {
  items: { slug: string; qty: number }[];
  customer: { name: string; phone: string; email: string; address: string; city: string; notes: string };
  payment: "cod";
};

export type PricedOrder = {
  id: string;
  createdAt: string;
  items: { slug: string; name: string; sku: string; qty: number; unit: number; total: number }[];
  subtotal: number;
  delivery: number;
  total: number;
  customer: OrderRequest["customer"];
  payment: "Cash on delivery";
};

export const CITIES = ["Lahore", "Karachi", "Islamabad", "Rawalpindi", "Faisalabad", "Multan", "Peshawar", "Sialkot", "Gujranwala", "Quetta", "Other"];

/** Pakistani mobile or landline, with or without +92 / 0. */
export const validPhone = (v: string) => /^(\+?92|0)?[\s-]?\d{2,4}[\s-]?\d{6,8}$/.test(v.trim().replace(/[()]/g, ""));
export const validEmail = (v: string) => /^\S+@\S+\.\S+$/.test(v.trim());

/** Field errors for the customer details; empty when everything is fine. */
export function checkCustomer(c: Partial<OrderRequest["customer"]>) {
  const e: Record<string, string> = {};
  if (!c.name?.trim()) e.name = "Please enter your full name.";
  if (!c.phone?.trim() || !validPhone(c.phone)) e.phone = "Please enter a phone number we can call, e.g. 0300 1234567.";
  if (c.email?.trim() && !validEmail(c.email)) e.email = "Please check your email address.";
  if (!c.address?.trim() || c.address.trim().length < 8) e.address = "Please enter your full delivery address.";
  if (!c.city?.trim()) e.city = "Please choose your city.";
  return e;
}

/** Prices the order from the catalogue (never from the browser), or explains what's wrong. */
export function priceOrder(req: OrderRequest, id: string): PricedOrder | string {
  if (req.payment !== "cod") return "Only cash on delivery is available right now.";
  if (!Array.isArray(req.items) || !req.items.length) return "Your bag is empty.";
  const items: PricedOrder["items"] = [];
  for (const l of req.items) {
    const p = products.find((x) => x.slug === l.slug);
    const qty = Math.floor(Number(l.qty));
    if (!p || !(qty > 0 && qty <= 20)) return "Something in your bag is no longer available. Please refresh and try again.";
    const unit = p.salePrice ?? p.price ?? 0;
    if (!unit) return `${p.name} can't be ordered online right now.`;
    items.push({ slug: p.slug, name: p.name, sku: p.sku, qty, unit, total: unit * qty });
  }
  const c = req.customer ?? ({} as OrderRequest["customer"]);
  if (Object.keys(checkCustomer(c)).length) return "Please check your details.";
  const clip = (v: unknown, n: number) => String(v ?? "").trim().slice(0, n);
  const subtotal = items.reduce((n, i) => n + i.total, 0);
  return {
    id,
    createdAt: new Date().toISOString(),
    items,
    subtotal,
    delivery: 0,
    total: subtotal,
    customer: { name: clip(c.name, 120), phone: clip(c.phone, 40), email: clip(c.email, 160), address: clip(c.address, 500), city: clip(c.city, 60), notes: clip(c.notes, 1000) },
    payment: "Cash on delivery",
  };
}

const rs = (n: number) => `Rs ${n.toLocaleString("en-PK")}`;

/** The order as plain text, for emails and WhatsApp. */
export function orderText(o: PricedOrder) {
  return [
    `New order ${o.id} — Cash on delivery`,
    "",
    ...o.items.map((i) => `• ${i.qty} × ${i.name} (${i.sku}) — ${rs(i.total)}`),
    "",
    `Total to collect: ${rs(o.total)} (delivery free)`,
    "",
    `Name: ${o.customer.name}`,
    `Phone: ${o.customer.phone}`,
    ...(o.customer.email ? [`Email: ${o.customer.email}`] : []),
    `Address: ${o.customer.address}, ${o.customer.city}`,
    ...(o.customer.notes ? [`Notes: ${o.customer.notes}`] : []),
  ].join("\n");
}

/** WhatsApp link to the studio with the order filled in. */
export const whatsappLink = (text: string) => `https://wa.me/${CONTACT.phone.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`;
