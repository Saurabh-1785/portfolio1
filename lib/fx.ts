"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export { gsap, ScrollTrigger };

/** Signature ease shared by every showcase animation. */
export const EASE_OUT = "expo.out";
export const EASE_IN_OUT = "power4.inOut";

const INTRO_EVENT = "fx:intro-done";

type FxWindow = Window & { __introDone?: boolean };

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function isFinePointer(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(hover: hover) and (pointer: fine)").matches;
}

export function isIntroDone(): boolean {
  return typeof window !== "undefined" && (window as FxWindow).__introDone === true;
}

export function markIntroDone(): void {
  if (typeof window === "undefined" || isIntroDone()) return;
  (window as FxWindow).__introDone = true;
  window.dispatchEvent(new Event(INTRO_EVENT));
}

/* ── Route curtain ─────────────────────────────────────────────── */

let curtainCovering = false;
let curtainOut: (() => void) | null = null;

export function isCurtainCovering(): boolean {
  return curtainCovering;
}

export function setCurtainCovering(v: boolean): void {
  curtainCovering = v;
}

export function registerCurtain(out: () => void): () => void {
  curtainOut = out;
  return () => {
    if (curtainOut === out) curtainOut = null;
  };
}

/** Called by app/template.tsx when a new route has mounted. */
export function revealRoute(): void {
  curtainOut?.();
}

/** How long new-page entrances wait so they play as the curtain lifts. */
const CURTAIN_LIFT_MS = 380;

/**
 * Runs `cb` once the intro preloader has finished (or right away if it
 * already has / was skipped). If a route curtain is covering the screen the
 * call is deferred so the animation plays while it lifts. Returns an
 * unsubscribe function.
 */
export function onIntroDone(cb: () => void): () => void {
  let timer: number | undefined;
  const run = () => {
    if (curtainCovering) timer = window.setTimeout(cb, CURTAIN_LIFT_MS);
    else cb();
  };
  if (isIntroDone()) {
    run();
    return () => window.clearTimeout(timer);
  }
  window.addEventListener(INTRO_EVENT, run, { once: true });
  return () => {
    window.removeEventListener(INTRO_EVENT, run);
    window.clearTimeout(timer);
  };
}
