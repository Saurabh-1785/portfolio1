"use client";

import { useGitHubStats } from "@/lib/github";
import { CountUp } from "./fx/primitives";

const EVENTS_ORGANIZED = 5;

export default function StatsBar() {
  // Public activity only, hence the "+".
  const { projects, commits, contributions } = useGitHubStats();
  const stats = [
    { value: projects, suffix: "+", label: "Projects" },
    { value: commits, suffix: "+", label: "GitHub Commits" },
    { value: contributions, suffix: "+", label: "Contributions Made" },
    { value: EVENTS_ORGANIZED, suffix: "", label: "Events Organized" },
  ];

  return (
    <div
      className="group bg-[#048379] overflow-hidden transition-colors duration-200 delay-75 h-full relative w-full flex items-center justify-center"
      data-spotlight-card
      data-tone="teal"
    >
      {/* Subtle HUD Grid Crosshairs (Dividing Lines) */}
      <div className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-gradient-to-b from-white/40 via-transparent to-white/40 -translate-x-1/2 pointer-events-none" />
      <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-gradient-to-r from-white/40 via-transparent to-white/40 -translate-y-1/2 pointer-events-none" />
      {/* Crosshair marker at the intersection */}
      <svg className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 text-white/80 pointer-events-none transition-transform duration-500 group-hover:rotate-90" viewBox="0 0 16 16" aria-hidden="true">
        <path d="M8 0v16M0 8h16" stroke="currentColor" strokeWidth="1.5" />
      </svg>

      <div className="grid grid-cols-2 grid-rows-2 h-full w-full relative z-10 p-6 md:p-8">
        {stats.map((s) => (
          <div key={s.label} className="flex flex-col items-center justify-center text-center p-2">
            <p className="font-display text-4xl md:text-5xl lg:text-[56px] font-extrabold text-white leading-none tracking-tight tabular-nums">
              <CountUp value={s.value} suffix={s.suffix} />
            </p>
            <p className="text-white/80 text-[10px] md:text-xs lg:text-[13px] font-bold uppercase tracking-[0.16em] mt-2 md:mt-3">
              {s.label}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
