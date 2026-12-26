"use client";

import Link from "next/link";
import { useId } from "react";

/** Circular text badge that spins slowly; speeds up on hover. */
export default function RotatingBadge({
  text = "AVAILABLE FOR WORK • LET'S TALK • ",
  href = "/contact",
  className = "",
}: {
  text?: string;
  href?: string;
  className?: string;
}) {
  const id = useId().replace(/:/g, "");
  return (
    <Link
      href={href}
      aria-label="Available for work — get in touch"
      data-cursor="Say hi"
      className={`fx-badge group/badge place-items-center rounded-full ${className}`}
    >
      <svg viewBox="0 0 100 100" className="fx-badge-spin absolute inset-0 w-full h-full" aria-hidden="true">
        <defs>
          <path id={`badge-${id}`} d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
        </defs>
        <text className="fill-white text-[9.5px] font-bold">
          {/* 2πr for r=38 ≈ 238.8 — stretch spacing so the loop closes evenly */}
          <textPath href={`#badge-${id}`} textLength={236} lengthAdjust="spacing">
            {text}
          </textPath>
        </text>
      </svg>
      <span className="relative grid place-items-center w-[38%] h-[38%] rounded-full bg-white text-[#048379] transition-transform duration-300 group-hover/badge:scale-110">
        <svg viewBox="0 0 24 24" className="w-1/2 h-1/2 transition-transform duration-300 group-hover/badge:rotate-45" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <line x1="7" y1="17" x2="17" y2="7" />
          <polyline points="7 7 17 7 17 17" />
        </svg>
      </span>
    </Link>
  );
}
