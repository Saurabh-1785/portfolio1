"use client";

import VelocityMarquee from "./VelocityMarquee";

/** Two crossed "tape" tickers moving in opposite directions. */
export default function MarqueeBand() {
  return (
    <section
      aria-label="Highlights"
      className="relative w-screen left-1/2 -translate-x-1/2 overflow-hidden pt-14 md:pt-20 pb-2"
    >
      <div className="relative h-[150px] md:h-[210px]">
        {/* Outlined tape (back) */}
        <div className="absolute left-[-5vw] w-[110vw] top-1/2 -translate-y-1/2 rotate-[2.5deg] border-y border-accent/30 bg-page py-3 md:py-4">
          <VelocityMarquee
            direction={-1}
            speed={1.6}
            items={["Build", "Ship", "Iterate", "Repeat"]}
            itemClassName="font-display font-extrabold uppercase text-[clamp(2.25rem,6vw,5rem)] leading-none tracking-tight text-outline"
            separator={<span className="mx-[0.35em] text-accent text-[0.6em]">✦</span>}
          />
        </div>
        {/* Solid teal tape (front) */}
        <div className="absolute left-[-5vw] w-[110vw] top-1/2 -translate-y-1/2 -rotate-[3deg] bg-[#048379] py-3 md:py-4 shadow-[0_20px_60px_-20px_rgba(4,131,121,0.6)]">
          <VelocityMarquee
            direction={1}
            speed={2}
            items={["Full-Stack Developer", "Distributed Systems", "Open to Work", "Go · Next.js · Node", "Problem Solver"]}
            itemClassName="font-display font-bold uppercase text-[clamp(1.25rem,3.2vw,2.75rem)] leading-none tracking-tight text-white"
            separator={<span className="mx-[0.6em] text-white/70 text-[0.7em]">✦</span>}
          />
        </div>
      </div>
    </section>
  );
}
