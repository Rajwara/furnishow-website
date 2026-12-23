"use client";

import { useEffect, useState } from "react";
import { Sparkles } from "lucide-react";
import { ANNOUNCEMENTS, ROTATE_SECONDS, SALE } from "@/lib/announcements";
import { promoFonts } from "./fonts";
import s from "./promo.module.css";

function Countdown({ ends }: { ends: string }) {
  const [t, setT] = useState("00 : 00 : 00 : 00");
  useEffect(() => {
    const end = new Date(ends).getTime();
    const tick = () => {
      const sec = Math.max(0, ((end - Date.now()) / 1e3) | 0);
      setT([sec / 86400, (sec / 3600) % 24, (sec / 60) % 60, sec % 60].map((x) => String(x | 0).padStart(2, "0")).join(" : "));
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [ends]);
  return <b aria-label="Time left in the sale: days, hours, minutes, seconds">{t}</b>;
}

/** Black bar at the top of every page: the sale countdown and the announcements take turns. */
export default function AnnouncementBar() {
  const messages: React.ReactNode[] = [
    ...(SALE.ends
      ? [
          <>
            <span>{SALE.label}</span>
            <Countdown ends={SALE.ends} />
          </>,
        ]
      : []),
    ...ANNOUNCEMENTS.map((text) => (
      <>
        <Sparkles aria-hidden />
        {text}
      </>
    )),
  ];
  const kinds = [...(SALE.ends ? ["sale"] : []), ...ANNOUNCEMENTS.map(() => "note")];
  const [st, setSt] = useState({ cur: 0, prev: -1 });
  const [paused, setPaused] = useState(false);
  const count = messages.length;

  useEffect(() => {
    if (count < 2 || paused) return;
    const id = setInterval(() => setSt((c) => ({ cur: (c.cur + 1) % count, prev: c.cur })), ROTATE_SECONDS * 1000);
    return () => clearInterval(id);
  }, [count, paused]);

  if (!count) return null;
  return (
    <div
      className={`${s.ann} ${s.annBar} ${promoFonts}`}
      role="region"
      aria-label="Announcements"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {messages.map((m, i) => (
        <div
          key={i}
          className={`${s.msg} ${kinds[i] === "note" ? s.note : ""} ${i === st.cur ? s.cur : i === st.prev ? s.prev : ""}`}
          aria-hidden={i !== st.cur}
        >
          {m}
        </div>
      ))}
    </div>
  );
}
