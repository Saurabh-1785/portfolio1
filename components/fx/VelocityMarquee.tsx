"use client";

import React, { useEffect, useRef } from "react";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/fx";

interface VelocityMarqueeProps {
  items: string[];
  /** 1 = moves left, -1 = moves right */
  direction?: 1 | -1;
  /** Percent of one copy's width travelled per second at rest. */
  speed?: number;
  className?: string;
  itemClassName?: string;
  separator?: React.ReactNode;
}

/**
 * Infinite ticker that accelerates with scroll velocity, flips direction
 * with scroll direction and skews slightly while moving fast.
 */
export default function VelocityMarquee({
  items,
  direction = 1,
  speed = 2.2,
  className = "",
  itemClassName = "",
  separator = <span className="mx-[0.4em] opacity-70">✦</span>,
}: VelocityMarqueeProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const track = trackRef.current;
    if (!root || !track || prefersReducedMotion()) return;

    let x = 0;
    let dir = direction;
    let boost = 0;
    // Only animate while visible; set from the trigger once it exists.
    let onScreen = false;
    const wrap = gsap.utils.wrap(-50, 0);
    const skewTo = gsap.quickTo(track, "skewX", { duration: 0.4, ease: "power3.out" });
    const setX = gsap.quickSetter(track, "xPercent") as (v: number) => void;

    const tick = (_t: number, dt: number) => {
      if (!onScreen) return;
      boost *= 0.92;
      x = wrap(x - (dir * (speed + boost) * dt) / 1000);
      setX(x);
    };
    gsap.ticker.add(tick);

    const st = ScrollTrigger.create({
      trigger: root,
      start: "top bottom",
      end: "bottom top",
      onUpdate: (self) => {
        const v = self.getVelocity();
        dir = (v < 0 ? -direction : direction) as 1 | -1;
        boost = Math.min(Math.abs(v) / 150, 12);
        skewTo(gsap.utils.clamp(-8, 8, -v / 250) * direction);
      },
      onToggle: (self) => {
        onScreen = self.isActive;
      },
    });
    // onToggle only fires on a change, so read the starting state explicitly.
    onScreen = st.isActive;

    let settle: number | undefined;
    const onScroll = () => {
      window.clearTimeout(settle);
      settle = window.setTimeout(() => skewTo(0), 120);
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      gsap.ticker.remove(tick);
      st.kill();
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(settle);
      gsap.killTweensOf(track);
    };
  }, [direction, speed]);

  // Each copy repeats the items enough to be wider than the viewport, and the
  // track holds two copies so a -50% shift loops seamlessly.
  const copy = (key: string) => (
    <div key={key} className="flex shrink-0 items-center" aria-hidden="true">
      {Array.from({ length: 3 }).flatMap((_, r) =>
        items.map((item, i) => (
          <span key={`${r}-${i}`} className={`flex items-center whitespace-nowrap ${itemClassName}`}>
            {item}
            {separator}
          </span>
        ))
      )}
    </div>
  );

  return (
    <div ref={rootRef} className={`overflow-hidden ${className}`}>
      <span className="sr-only">{items.join(", ")}</span>
      <div ref={trackRef} className="flex w-max will-change-transform">
        {copy("a")}
        {copy("b")}
      </div>
    </div>
  );
}
