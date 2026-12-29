"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { gsap, EASE_OUT, markIntroDone } from "@/lib/fx";

/** Seconds; must match the .pl-bar animation in globals.css. */
const ENTRANCE_DELAY = 0.15;
const ENTRANCE_END = 1.65;

/**
 * First-visit intro. Rendered on the server so it covers the page before
 * hydration; an inline head script adds `intro-skip` to <html> for repeat
 * visits in the same session and for reduced-motion users.
 *
 * The entrance (text and bar) is CSS, so it moves from first paint instead of
 * sitting still until React is ready. The timeline below adds the counter and
 * the exit, and joins in at the point the CSS has already reached.
 */
export default function Preloader() {
  const rootRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const [done, setDone] = useState(false);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    if (document.documentElement.classList.contains("intro-skip")) {
      markIntroDone();
      setDone(true);
      return;
    }

    const html = document.documentElement;
    // Keep the scrollbar's space while scrolling is locked, so the page doesn't
    // jump sideways and lay out again when the scrollbar returns.
    html.style.scrollbarGutter = "stable";
    html.style.overflow = "hidden";

    // Browser-run animations: the page's entrance starts while the curtain is
    // still moving, and its work must not make the curtain stutter.
    const lifts: Animation[] = [];
    const lift = (selector: string) => {
      const animation = root.querySelector(selector)?.animate(
        { transform: ["translateY(0)", "translateY(-100%)"] },
        { duration: 900, easing: "cubic-bezier(0.86, 0, 0.07, 1)", fill: "forwards" }
      );
      if (animation) lifts.push(animation);
      return animation;
    };
    const finish = () => {
      try {
        sessionStorage.setItem("intro-seen", "1");
      } catch {}
      html.style.overflow = "";
      html.style.scrollbarGutter = "";
      setDone(true);
    };

    const ctx = gsap.context(() => {
      const count = { v: 0 };
      const tl = gsap.timeline({
        defaults: { ease: EASE_OUT },
      });

      tl.to(
        count,
        {
          v: 100,
          duration: 1.5,
          ease: "power2.inOut",
          onUpdate: () => {
            if (counterRef.current) {
              counterRef.current.textContent = String(Math.round(count.v)).padStart(3, "0");
            }
          },
        },
        ENTRANCE_DELAY
      )
        .to(".pl-line > span", { yPercent: -110, duration: 0.6, stagger: 0.04, ease: "power3.in" }, 1.75)
        .to([".pl-meta", ".pl-count", ".pl-bar-wrap"], { opacity: 0, duration: 0.3, ease: "power1.in" }, 1.8)
        .add(() => void lift(".pl-main"), 2.05)
        .add(() => void lift(".pl-teal")?.finished.then(finish, () => {}), 2.17)
        .add(() => markIntroDone(), 2.45);

      const bar = root.querySelector(".pl-bar")?.getAnimations?.()[0];
      const elapsed = Number(bar?.currentTime ?? 0) / 1000;
      tl.time(Math.min(elapsed, ENTRANCE_END));
    }, root);

    return () => {
      ctx.revert();
      lifts.forEach((animation) => animation.cancel());
      html.style.overflow = "";
      html.style.scrollbarGutter = "";
    };
  }, []);

  if (done) return null;

  return (
    <div ref={rootRef} className="preloader fixed inset-0 z-[10000] pointer-events-auto" aria-hidden="true">
      <div className="pl-teal absolute inset-0 bg-[#048379]" />
      <div className="pl-main absolute inset-0 bg-page text-foreground flex flex-col justify-between p-6 md:p-10 overflow-hidden">
        <div className="flex justify-between items-start text-[10px] md:text-xs font-bold tracking-[0.25em] uppercase text-secondary">
          <span className="pl-meta">Saurabh Chauhan</span>
          <span className="pl-meta">Portfolio — ©2026</span>
        </div>

        <div className="font-display font-extrabold leading-[0.95] tracking-tight text-[clamp(2.75rem,9vw,8.5rem)]">
          <div className="pl-line overflow-hidden">
            <span className="block">Full-stack</span>
          </div>
          <div className="pl-line overflow-hidden">
            <span className="block text-accent">developer.</span>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <div className="flex items-end justify-between">
            <span
              ref={counterRef}
              className="pl-count font-display font-extrabold text-[clamp(3.5rem,12vw,10rem)] leading-[0.8] tabular-nums text-accent"
            >
              000
            </span>
            <span className="pl-meta text-[10px] md:text-xs font-bold tracking-[0.25em] uppercase text-secondary pb-2">
              Loading experience
            </span>
          </div>
          <div className="pl-bar-wrap h-px w-full bg-edge/20 overflow-hidden">
            <div className="pl-bar h-full w-full bg-accent origin-left" />
          </div>
        </div>
      </div>
    </div>
  );
}
