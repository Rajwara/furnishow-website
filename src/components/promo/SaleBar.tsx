"use client";

import { useEffect, useState } from "react";
import { SALE } from "@/components/home-v2/data";
import { promoFonts } from "./fonts";
import s from "./promo.module.css";

/** Black bar with the sale text and a live countdown. Text and end date: SALE in home-v2/data.ts. */
export default function SaleBar({ className = "" }: { className?: string }) {
  const [t, setT] = useState("00 : 00 : 00 : 00");
  useEffect(() => {
    if (!SALE.ends) return;
    const end = new Date(SALE.ends).getTime();
    const tick = () => {
      const sec = Math.max(0, ((end - Date.now()) / 1e3) | 0);
      setT([sec / 86400, (sec / 3600) % 24, (sec / 60) % 60, sec % 60].map((x) => String(x | 0).padStart(2, "0")).join(" : "));
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  if (!SALE.ends) return null;
  return (
    <div className={`${s.ann} ${promoFonts} ${className}`}>
      <span>{SALE.label}</span>
      <b aria-label="Time left in the sale: days, hours, minutes, seconds">{t}</b>
    </div>
  );
}
