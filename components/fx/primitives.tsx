"use client";

import React, { Fragment, useLayoutEffect, useRef } from "react";
import { gsap, ScrollTrigger, onIntroDone, prefersReducedMotion } from "@/lib/fx";
import { useMagnetic, useTilt } from "./hooks";

/**
 * Per-letter "roll" on hover: the label slides up and an identical copy
 * rolls in from below. Triggered by hovering the closest a / button /
 * .roll-host ancestor.
 */
export function RollText({ text, className = "" }: { text: string; className?: string }) {
  const chars = Array.from(text);
  const line = (variant: string) => (
    <span className={`roll-line ${variant}`} aria-hidden="true">
      {chars.map((c, i) => (
        <span key={i} className="roll-char" style={{ "--i": i } as React.CSSProperties}>
          {c === " " ? " " : c}
        </span>
      ))}
    </span>
  );
  return (
    <span className={`roll ${className}`}>
      <span className="sr-only">{text}</span>
      {line("")}
      {line("roll-line--b")}
    </span>
  );
}

/**
 * Splits a heading into masked words of `.split-char` spans so a timeline
 * can raise each letter out of its word's clipping box.
 */
export function SplitChars({ text, className = "" }: { text: string; className?: string }) {
  const words = text.split(" ");
  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((w, wi) => (
          <Fragment key={wi}>
            <span className="split-word">
              {Array.from(w).map((c, ci) => (
                <span key={ci} className="split-char">
                  {c}
                </span>
              ))}
            </span>
            {wi < words.length - 1 && " "}
          </Fragment>
        ))}
      </span>
    </span>
  );
}

/** Splits running text into `.split-word` inline-blocks (text stays readable). */
export function SplitWords({ text }: { text: string }) {
  const words = text.split(/\s+/).filter(Boolean);
  return (
    <>
      {words.map((w, i) => (
        <Fragment key={i}>
          <span className="split-w">{w}</span>
          {i < words.length - 1 && " "}
        </Fragment>
      ))}
    </>
  );
}

export function Magnetic({
  children,
  strength = 0.35,
  className = "",
}: {
  children: React.ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  useMagnetic(ref, strength);
  return (
    <span ref={ref} className={`inline-flex ${className}`}>
      {children}
    </span>
  );
}

/** Div with 3D pointer tilt + glare. Accepts any div props. */
export function TiltCard({
  max = 6,
  className = "",
  children,
  ...rest
}: React.HTMLAttributes<HTMLDivElement> & { max?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useTilt(ref, max);
  return (
    <div ref={ref} className={`fx-tilt ${className}`} {...rest}>
      {children}
    </div>
  );
}

/**
 * Counts up to `value` when scrolled into view, and on from the number already
 * shown if `value` changes later. SSR renders the final value.
 */
export function CountUp({
  value,
  suffix = "",
  className = "",
}: {
  value: number;
  suffix?: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const shown = useRef(0);
  const final = `${value}${suffix}`;

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const obj = { v: shown.current };
    el.textContent = `${Math.round(obj.v)}${suffix}`;
    let tween: gsap.core.Tween | undefined;
    let st: ScrollTrigger | undefined;
    const off = onIntroDone(() => {
      st = ScrollTrigger.create({
        trigger: el,
        start: "top 92%",
        once: true,
        onEnter: () => {
          tween = gsap.to(obj, {
            v: value,
            duration: 2,
            ease: "power3.out",
            onUpdate: () => {
              shown.current = obj.v;
              el.textContent = `${Math.round(obj.v)}${suffix}`;
            },
          });
        },
      });
    });
    return () => {
      off();
      st?.kill();
      tween?.kill();
      el.textContent = `${value}${suffix}`;
    };
  }, [value, suffix]);

  return (
    <span ref={ref} className={className}>
      {final}
    </span>
  );
}
