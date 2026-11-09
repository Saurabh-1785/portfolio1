"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, isFinePointer, prefersReducedMotion } from "@/lib/fx";

const INTERACTIVE = "a, button, [role='button'], [data-cursor], input[type='submit'], label[for], summary";

/**
 * Two-part cursor: a dot that tracks the pointer exactly and a ring that
 * trails it. Over links the ring grows; over `[data-cursor="Label"]`
 * elements it fills and shows the label (e.g. "Open", "Read").
 */
export default function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const sync = () => setEnabled(isFinePointer() && !prefersReducedMotion());
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const dot = dotRef.current;
    const ring = ringRef.current;
    const label = labelRef.current;
    if (!dot || !ring || !label) return;

    const html = document.documentElement;
    html.classList.add("has-custom-cursor");

    gsap.set([dot, ring], { xPercent: -50, yPercent: -50, x: -100, y: -100 });
    const dotX = gsap.quickTo(dot, "x", { duration: 0.08, ease: "power3.out" });
    const dotY = gsap.quickTo(dot, "y", { duration: 0.08, ease: "power3.out" });
    const ringX = gsap.quickTo(ring, "x", { duration: 0.45, ease: "power3.out" });
    const ringY = gsap.quickTo(ring, "y", { duration: 0.45, ease: "power3.out" });

    let visible = false;
    const show = (v: boolean) => {
      if (v === visible) return;
      visible = v;
      gsap.to([dot, ring], { opacity: v ? 1 : 0, duration: 0.2, overwrite: "auto" });
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      show(true);
      dotX(e.clientX);
      dotY(e.clientY);
      ringX(e.clientX);
      ringY(e.clientY);
    };

    const setState = (state: "idle" | "link" | "label", text = "") => {
      ring.dataset.state = state;
      dot.dataset.state = state;
      label.textContent = text;
    };

    let lastTarget: EventTarget | null = null;
    const onOver = (e: { target: EventTarget | null }) => {
      lastTarget = e.target;
      const target = e.target as Element | null;
      if (!target || !(target instanceof Element)) return;
      if (target.closest("input:not([type='submit']), textarea, select, [contenteditable='true']")) {
        show(false);
        return;
      }
      show(true);
      const labelled = target.closest<HTMLElement>("[data-cursor]");
      if (labelled && labelled.dataset.cursor) {
        // An inner link/button inside a labelled card keeps the small link state.
        const inner = target.closest(INTERACTIVE);
        if (inner && inner !== labelled && labelled.contains(inner)) {
          setState("link");
        } else {
          setState("label", labelled.dataset.cursor);
        }
        return;
      }
      setState(target.closest(INTERACTIVE) ? "link" : "idle");
    };

    const onDown = () => gsap.to(ring, { scale: 0.85, duration: 0.15, overwrite: "auto" });
    const onUp = () => {
      gsap.to(ring, { scale: 1, duration: 0.3, ease: "power3.out", overwrite: "auto" });
      // Labels can change on click (e.g. "Open" → "Close"); re-read after React re-renders.
      window.setTimeout(() => onOver({ target: lastTarget }), 50);
    };
    const onLeave = () => show(false);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseover", onOver, { passive: true });
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    document.documentElement.addEventListener("mouseleave", onLeave);

    return () => {
      html.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseover", onOver);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      gsap.killTweensOf([dot, ring]);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <div ref={ringRef} className="fx-cursor-ring" data-state="idle" aria-hidden="true">
        <span className="fx-cursor-ring-shape" />
        <span ref={labelRef} className="fx-cursor-label" />
      </div>
      <div ref={dotRef} className="fx-cursor-dot" data-state="idle" aria-hidden="true">
        <span className="fx-cursor-dot-shape" />
      </div>
    </>
  );
}
