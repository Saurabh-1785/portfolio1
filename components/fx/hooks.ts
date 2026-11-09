"use client";

import { RefObject, useEffect, useLayoutEffect } from "react";
import {
  gsap,
  ScrollTrigger,
  EASE_OUT,
  isFinePointer,
  onIntroDone,
  prefersReducedMotion,
} from "@/lib/fx";

/**
 * Builds a paused timeline scoped to `scope` and plays it once the intro
 * preloader is done. `from()` tweens render their start state immediately
 * (inside a layout effect, so before first paint) — no flash of content.
 */
export function useIntroTimeline(
  scope: RefObject<HTMLElement | null>,
  build: (tl: gsap.core.Timeline, el: HTMLElement) => void,
  deps: unknown[] = []
) {
  useLayoutEffect(() => {
    const el = scope.current;
    if (!el || prefersReducedMotion()) return;
    let off = () => {};
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ paused: true, defaults: { ease: EASE_OUT } });
      build(tl, el);
      off = onIntroDone(() => tl.play());
    }, el);
    return () => {
      off();
      ctx.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

/**
 * Staggered "rise from perspective + blur" reveal for every `selector`
 * match inside `scope` as it scrolls into view.
 */
export function useScrollReveal(
  scope: RefObject<HTMLElement | null>,
  selector: string,
  deps: unknown[] = []
) {
  useLayoutEffect(() => {
    const el = scope.current;
    if (!el || prefersReducedMotion()) return;
    let off = () => {};
    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray<HTMLElement>(selector, el);
      if (!items.length) return;
      gsap.set(items, {
        autoAlpha: 0,
        y: 56,
        rotateX: -10,
        transformPerspective: 1200,
        transformOrigin: "50% 0%",
        filter: "blur(6px)",
      });
      off = onIntroDone(() => {
        ScrollTrigger.batch(items, {
          start: "top 92%",
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              autoAlpha: 1,
              y: 0,
              rotateX: 0,
              filter: "blur(0px)",
              duration: 1.1,
              ease: EASE_OUT,
              stagger: 0.09,
              clearProps: "transform,filter",
            }),
        });
      });
    }, el);
    return () => {
      off();
      ctx.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

/** 3D pointer tilt + moving glare (via --gx/--gy custom properties). */
export function useTilt(ref: RefObject<HTMLElement | null>, max = 7) {
  useEffect(() => {
    const el = ref.current;
    if (!el || !isFinePointer() || prefersReducedMotion()) return;

    const rx = gsap.quickTo(el, "rotateX", { duration: 0.5, ease: "power3.out" });
    const ry = gsap.quickTo(el, "rotateY", { duration: 0.5, ease: "power3.out" });

    // Re-applied on every enter: scroll reveals clear transforms when done.
    const onEnter = () => gsap.set(el, { transformPerspective: 900 });
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      ry((px - 0.5) * max * 2);
      rx(-(py - 0.5) * max * 2);
      el.style.setProperty("--gx", `${px * 100}%`);
      el.style.setProperty("--gy", `${py * 100}%`);
    };
    const onLeave = () => {
      rx(0);
      ry(0);
    };

    el.addEventListener("pointerenter", onEnter);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      el.removeEventListener("pointerenter", onEnter);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      gsap.killTweensOf(el);
      gsap.set(el, { clearProps: "transform" });
    };
  }, [ref, max]);
}

/** Pulls the element toward the pointer while hovered. */
export function useMagnetic(ref: RefObject<HTMLElement | null>, strength = 0.35) {
  useEffect(() => {
    const el = ref.current;
    if (!el || !isFinePointer() || prefersReducedMotion()) return;

    const xTo = gsap.quickTo(el, "x", { duration: 0.6, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.6, ease: "power3.out" });

    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      xTo((e.clientX - (r.left + r.width / 2)) * strength);
      yTo((e.clientY - (r.top + r.height / 2)) * strength);
    };
    const onLeave = () => {
      xTo(0);
      yTo(0);
    };

    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      gsap.killTweensOf(el);
      gsap.set(el, { clearProps: "transform" });
    };
  }, [ref, strength]);
}
