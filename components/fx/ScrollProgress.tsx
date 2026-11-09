"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

/** Thin teal bar along the header's bottom edge showing page scroll progress. */
export default function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      el.style.transform = `scaleX(${p})`;
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(raf);
    };
  }, [pathname]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="absolute left-0 bottom-0 h-[2px] w-full origin-left bg-accent shadow-[0_0_10px_rgba(20,184,166,0.7)] pointer-events-none"
      style={{ transform: "scaleX(0)" }}
    />
  );
}
