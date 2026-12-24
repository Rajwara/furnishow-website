"use client";

import { useState } from "react";

/** Newsletter sign-up. There is no mailing list behind it yet, so it only thanks the visitor. */
export default function Newsletter() {
  const [sent, setSent] = useState(false);
  const [err, setErr] = useState("");
  if (sent)
    return (
      <p role="status" className="flex h-14 items-center rounded-full bg-white/10 px-6 text-[14.5px] font-semibold text-white">
        Thank you. Look out for our first letter soon.
      </p>
    );
  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        const v = String(new FormData(e.currentTarget).get("email") ?? "").trim();
        if (!/^\S+@\S+\.\S+$/.test(v)) return setErr("Please enter a valid email address.");
        setSent(true);
      }}
    >
      <div className="flex h-14 items-center rounded-full bg-white p-1.5 pl-6 focus-within:ring-2 focus-within:ring-accent">
        <label htmlFor="footer-email" className="sr-only">
          Email address
        </label>
        <input
          id="footer-email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="Your email address"
          onChange={() => err && setErr("")}
          aria-invalid={!!err}
          aria-describedby={err ? "footer-email-err" : undefined}
          className="min-w-0 flex-1 bg-transparent text-[15px] text-ink placeholder:text-muted focus:outline-none"
        />
        <button type="submit" className="h-full shrink-0 rounded-full bg-ink px-5 text-[14px] font-semibold text-white transition-colors hover:bg-accent sm:px-7">
          Subscribe
        </button>
      </div>
      <p id="footer-email-err" role="alert" className="mt-2 min-h-[18px] pl-6 text-[12.5px] text-tan">
        {err}
      </p>
    </form>
  );
}
