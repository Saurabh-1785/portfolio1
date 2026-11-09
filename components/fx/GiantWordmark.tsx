"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap, ScrollTrigger, isFinePointer, prefersReducedMotion } from "@/lib/fx";

/**
 * Full-width name set in the display face at the foot of the page. Letters
 * rise as it scrolls in; a teal spotlight (a masked copy of the text)
 * follows the pointer across it.
 */
export default function GiantWordmark({ text = "SAURABH" }: { text?: string }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const chars = Array.from(text);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const glow = root.querySelector<HTMLElement>(".gw-glow-wrap") ?? root;
    const onMove = (e: PointerEvent) => {
      const r = glow.getBoundingClientRect();
      root.style.setProperty("--mx", `${e.clientX - r.left}px`);
      root.style.setProperty("--my", `${e.clientY - r.top}px`);
      root.style.setProperty("--spot", "1");
    };
    const onLeave = () => root.style.setProperty("--spot", "0");
    const fine = isFinePointer();
    if (fine) {
      root.addEventListener("pointermove", onMove);
      root.addEventListener("pointerleave", onLeave);
    }

    let ctx: gsap.Context | undefined;
    let id: number | undefined;
    if (!prefersReducedMotion()) {
      ctx = gsap.context(() => {
        const rows = gsap.utils.toArray<HTMLElement>(".gw-row", root);
        rows.forEach((row) => {
          gsap.from(row.querySelectorAll(".gw-char"), {
            yPercent: 100,
            ease: "none",
            stagger: 0.06,
            scrollTrigger: {
              trigger: root,
              start: "top bottom",
              end: "bottom bottom",
              scrub: 0.6,
            },
          });
        });
      }, root);
      // Layout above may still be settling (fonts, GitHub calendar).
      id = window.setTimeout(() => ScrollTrigger.refresh(), 800);
    }

    return () => {
      ctx?.revert();
      window.clearTimeout(id);
      if (fine) {
        root.removeEventListener("pointermove", onMove);
        root.removeEventListener("pointerleave", onLeave);
      }
    };
  }, []);

  const row = (variant: string) => (
    <div
      className={`gw-row ${variant} flex justify-center font-display font-extrabold leading-[0.78] tracking-[-0.04em] text-[clamp(4.5rem,21vw,19rem)]`}
    >
      {chars.map((c, i) => (
        <span key={i} className="gw-char inline-block">
          {c}
        </span>
      ))}
    </div>
  );

  return (
    <div ref={rootRef} className="giant-wordmark relative select-none overflow-hidden" aria-hidden="true">
      <div className="relative translate-y-[14%]">
        {row("gw-base")}
        <div className="gw-glow-wrap absolute inset-0">{row("gw-glow")}</div>
      </div>
    </div>
  );
}
