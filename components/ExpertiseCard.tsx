"use client";

import React from "react";

interface ExpertiseCardProps {
  skills: string[];
}

const skillMap: Record<string, { iconUrl: string; darkInvert?: boolean }> = {
  "C/C++": {
    iconUrl: "/icons/cplusplus.svg",
  },
  Go: {
    iconUrl: "/icons/go.svg",
  },
  Redis: {
    iconUrl: "/icons/redis.svg",
  },
  Docker: {
    iconUrl: "/icons/docker.svg",
  },
  JavaScript: {
    iconUrl: "/icons/javascript.svg",
  },
  TypeScript: {
    iconUrl: "/icons/typescript.svg",
  },
  React: {
    iconUrl: "/icons/react.svg",
  },
  "Next.js": {
    iconUrl: "/icons/nextjs.svg",
    darkInvert: true,
  },
  "HTML/CSS": {
    iconUrl: "/icons/html5.svg",
  },
  "Git/Github": {
    iconUrl: "/icons/git.svg",
  },
  "Node.js": {
    iconUrl: "/icons/nodejs.svg",
  },
  Express: {
    iconUrl: "/icons/express.svg",
    darkInvert: true,
  },
  Linux: {
    // linux-plain (2.8 kB) instead of linux-original (194 kB)
    iconUrl: "/icons/linux.svg",
    darkInvert: true,
  },
  Python: {
    iconUrl: "/icons/python.svg",
  },
  Tailwind: {
    iconUrl: "/icons/tailwindcss.svg",
  },
  MongoDB: {
    iconUrl: "/icons/mongodb.svg",
  },
  PostgreSQL: {
    iconUrl: "/icons/postgresql.svg",
  },
  Postman: {
    iconUrl: "/icons/postman.svg",
  },
};

export default function ExpertiseCard({ skills }: ExpertiseCardProps) {
  return (
    <div
      data-spotlight-card
      className="bg-card p-7 transition-colors duration-200 delay-75 overflow-hidden md:col-span-3 lg:col-span-3 flex flex-col gap-4 w-full h-full"
    >
      <h3 className="text-xs font-bold text-accent uppercase tracking-widest leading-none">
        EXPERTISE
      </h3>
      <div className="w-7 h-[2px] bg-accent/60 mt-1.5 rounded" />
      <div className="marquee-container my-auto">
        <div className="marquee-content">
          {/* First set of skills for seamless infinite looping */}
          <div className="flex shrink-0 gap-8 items-center px-4">
            {skills.map((skill) => {
              const info = skillMap[skill];
              if (!info) return null;
              return (
                <div
                  key={`${skill}-1`}
                  className="flex flex-col items-center gap-2.5 shrink-0 group cursor-default"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={info.iconUrl}
                    alt={skill}
                    width={36}
                    height={36}
                    decoding="async"
                    className={`w-9 h-9 transition-all duration-300 grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-100${info.darkInvert ? " dark:invert" : ""
                      }`}
                  />
                  <span className="text-[10px] font-semibold text-muted transition-colors duration-300 group-hover:text-foreground whitespace-nowrap">
                    {skill}
                  </span>
                </div>
              );
            })}
          </div>
          {/* Duplicated set of skills for seamless looping (hidden from assistive technologies) */}
          <div className="flex shrink-0 gap-8 items-center px-4" aria-hidden="true">
            {skills.map((skill) => {
              const info = skillMap[skill];
              if (!info) return null;
              return (
                <div
                  key={`${skill}-2`}
                  className="flex flex-col items-center gap-2.5 shrink-0 group cursor-default"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={info.iconUrl}
                    alt={skill}
                    width={36}
                    height={36}
                    decoding="async"
                    className={`w-9 h-9 transition-all duration-300 grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-100${info.darkInvert ? " dark:invert" : ""
                      }`}
                  />
                  <span className="text-[10px] font-semibold text-muted transition-colors duration-300 group-hover:text-foreground whitespace-nowrap">
                    {skill}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
