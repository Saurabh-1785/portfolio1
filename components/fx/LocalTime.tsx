"use client";

import { useEffect, useState } from "react";

const fmt = () =>
  new Intl.DateTimeFormat("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "Asia/Kolkata",
  }).format(new Date());

/** Live IST clock — renders a placeholder until mounted to avoid hydration drift. */
export default function LocalTime({ className = "", place = true }: { className?: string; place?: boolean }) {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    setTime(fmt());
    const id = window.setInterval(() => setTime(fmt()), 15_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span className={className}>
      {place && (
        <>
          Hamirpur, IN <span className="opacity-40 mx-1">·</span>
        </>
      )}
      <span className="tabular-nums">{time ?? "--:--"}</span> IST
    </span>
  );
}
