import React from "react";
import Link from "next/link";
import LocalTime from "./fx/LocalTime";
import { Magnetic, RollText, SplitWords } from "./fx/primitives";

export default function AboutCard() {
  return (
    <div
      data-spotlight-card
      className="bg-card p-7 transition-colors duration-200 delay-75 overflow-hidden md:col-span-2 lg:col-span-2 flex flex-col justify-between w-full h-full min-h-[340px] lg:min-h-[380px]"
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex flex-col gap-1 items-start">
          <h3 className="text-xs font-bold text-accent uppercase tracking-widest leading-none">
            ABOUT
          </h3>
          <div className="w-7 h-[2px] bg-accent/60 mt-1.5 rounded" />
        </div>
        <LocalTime className="hidden sm:inline text-[10px] font-bold tracking-[0.18em] uppercase text-muted whitespace-nowrap" />
      </div>

      {/* Paragraphs - centered vertically inside flex-1 */}
      <div className="about-copy flex-1 flex flex-col justify-center gap-4 my-6 text-[15px] md:text-[16px] text-secondary leading-[1.75] text-justify">
        <p>
          <SplitWords text="Computer Science student and full-stack developer focused on building clean, practical, and user-friendly applications. Skilled in modern web technologies like React and Node.js, with a strong interest in solving real-world problems through efficient and scalable solutions." />
        </p>
        <p>
          <SplitWords text="Emphasis on performance, usability, and thoughtful design, along with active involvement in tech communities to strengthen communication and leadership skills." />
        </p>
      </div>

      {/* Button */}
      <Magnetic strength={0.25} className="about-cta w-fit">
        <Link
          href="/projects"
          className="group/cta inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-accent/25 bg-white dark:bg-zinc-950 text-accent hover:bg-accent hover:text-white hover:border-accent transition-colors duration-300 text-xs md:text-sm font-bold shadow-sm no-underline w-fit focus-visible:outline-accent focus-visible:outline-offset-1"
        >
          <RollText text="View My Work" />
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="inline-block transition-transform duration-300 group-hover/cta:rotate-45"
            aria-hidden="true"
          >
            <line x1="7" y1="17" x2="17" y2="7" />
            <polyline points="7 7 17 7 17 17" />
          </svg>
        </Link>
      </Magnetic>
    </div>
  );
}
