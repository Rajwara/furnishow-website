import { CONTACT } from "@/lib/contact";
import { orderText, priceOrder, type OrderRequest, type PricedOrder } from "@/lib/order";

/**
 * Places a cash-on-delivery order.
 *
 * The order is checked and priced from the catalogue, then emailed to the studio through Resend
 * (https://resend.com) when these are set in Vercel → Settings → Environment Variables:
 *   RESEND_API_KEY   your Resend API key (required to email orders)
 *   ORDER_EMAIL      where orders go (default: CONTACT.email)
 *   ORDER_FROM       sender, on a domain verified in Resend (default: Resend's test sender)
 * Without a key the order is still accepted and the customer is asked to send it on WhatsApp.
 */
export async function POST(request: Request) {
  let body: OrderRequest;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid order." }, { status: 400 });
  }
  const id = `FS-${Date.now().toString(36).toUpperCase().slice(-6)}${Math.floor(Math.random() * 1296).toString(36).toUpperCase().padStart(2, "0")}`;
  const order = priceOrder(body, id);
  if (typeof order === "string") return Response.json({ error: order }, { status: 422 });

  const emailed = await sendEmails(order);
  return Response.json({ order, emailed });
}

async function sendEmails(o: PricedOrder) {
  const key = process.env.RESEND_API_KEY;
  if (!key) return false;
  const from = process.env.ORDER_FROM || "Furnishow <onboarding@resend.dev>";
  const send = (to: string, subject: string, text: string, replyTo?: string) =>
    fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to: [to], subject, text, ...(replyTo ? { reply_to: replyTo } : {}) }),
    }).then((r) => r.ok, () => false);

  const toStudio = await send(process.env.ORDER_EMAIL || CONTACT.email, `New order ${o.id}: ${o.customer.name}, Rs ${o.total.toLocaleString("en-PK")}`, orderText(o), o.customer.email || undefined);
  if (o.customer.email) {
    await send(
      o.customer.email,
      `Your Furnishow order ${o.id}`,
      [
        `Thank you, ${o.customer.name.split(" ")[0]}. We've received your order.`,
        "",
        "We'll call you within one working day to confirm delivery. Payment is cash on delivery.",
        "",
        orderText(o).split("\n").slice(2).join("\n"),
        "",
        `Questions? Call ${CONTACT.phone} or reply to this email.`,
      ].join("\n"),
      CONTACT.email,
    );
  }
  return toStudio;
}
