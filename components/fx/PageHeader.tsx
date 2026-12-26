"use client";

import { useRef } from "react";
import { SplitChars } from "./primitives";
import { useIntroTimeline } from "./hooks";

interface PageHeaderProps {
  index: string;
  title: string;
  accent: string;
  description: string;
  lines: string[];
  bordered?: boolean;
}

/** Shared animated header + ambient backdrop for the inner pages. */
export default function PageHeader({ index, title, accent, description, lines, bordered = false }: PageHeaderProps) {
  const ref = useRef<HTMLDivElement>(null);

  useIntroTimeline(ref, (tl) => {
    tl.from(".ph-bignum", { opacity: 0, yPercent: 25, duration: 1.6 }, 0)
      .from(".ph-rule", { scaleX: 0, transformOrigin: "0% 50%", duration: 1 }, 0.05)
      .from(".ph-index", { opacity: 0, x: -10, duration: 0.8 }, 0.15)
      .from(".split-char", { yPercent: 120, rotate: 8, duration: 1.15, stagger: 0.028 }, 0.1)
      .from(".ph-desc", { opacity: 0, y: 18, filter: "blur(6px)", duration: 1, clearProps: "filter" }, 0.45)
      .from(".ph-term", { opacity: 0, y: 24, rotate: -3, duration: 1.1 }, 0.5)
      .from(".ph-term-line", { opacity: 0, x: -10, duration: 0.7, stagger: 0.15 }, 0.8);
  });

  return (
    <div ref={ref} className="relative">
      {/* Ambient backdrop */}
      <div className="pointer-events-none fixed inset-0 -z-10 flex justify-center overflow-hidden">
        <div className="absolute top-[-20%] w-[80%] md:w-[60%] h-[500px] bg-accent/10 blur-[120px] rounded-full" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,currentColor_1px,transparent_1px),linear-gradient(to_bottom,currentColor_1px,transparent_1px)] bg-[size:3rem_3rem] opacity-[0.03] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)]" />
      </div>

      {/* Giant outlined index number */}
      <span
        aria-hidden="true"
        className="ph-bignum pointer-events-none select-none absolute -top-10 right-0 md:-top-16 font-display font-extrabold leading-none tracking-tighter text-outline opacity-[0.18] text-[9rem] md:text-[15rem] -z-[1]"
      >
        {index}
      </span>

      <div
        className={`flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8 ${
          bordered ? "pb-8 md:pb-12 border-b border-edge/20" : ""
        }`}
      >
        <div>
          <div className="flex items-center gap-4 mb-4">
            <div className="ph-rule w-8 h-[1px] bg-accent" />
            <span className="ph-index text-accent font-mono text-sm tracking-widest">{index}</span>
          </div>
          <h1 className="font-display text-5xl md:text-7xl font-extrabold tracking-tight text-foreground mb-6 leading-[1.02]">
            <SplitChars text={title} /> <SplitChars text={accent} className="text-accent" />
          </h1>
          <p className="ph-desc text-secondary max-w-md leading-relaxed text-sm">{description}</p>
        </div>

        <div className="ph-term hidden md:block relative group">
          <div className="absolute inset-0 bg-accent/5 rounded-xl border border-accent/20 border-dashed transform -skew-x-6 transition-transform duration-500 group-hover:skew-x-0" />
          <div className="relative p-6 font-mono text-xs text-secondary leading-loose">
            {lines.map((line, i) => (
              <div key={line} className="ph-term-line flex items-center gap-3">
                <span className="text-accent">{">"}</span>
                {line}
                {i === lines.length - 1 && (
                  <span className="animate-cursor-blink inline-block w-[7px] h-[14px] bg-accent/80 -ml-1" aria-hidden="true" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
