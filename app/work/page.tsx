"use client";

import PageHeader from "@/components/fx/PageHeader";
import { useRef, useState } from "react";
import { useScrollReveal } from "@/components/fx/hooks";

const workHistory = [
  {
    title: "Google Developers Groups Ludhiana - NITH Chapter",
    role: "Web Development Lead",
    description: "Actively involved in organizing technical workshops, hackathons, and community meetups to foster technological innovation and peer-to-peer learning. Working with the NITH Chapter to bridge the gap between academic learning and industry standards through Google technology-focused initiatives and collaborative projects.",
    duration: "2024 - Present",
    tags: ["Community", "Leadership", "Technical Events"],
  },
  {
    title: "TEDxNIT Hamirpur",
    role: "Core Team Member",
    description: "Designed and developed the official TEDx NIT Hamirpur 2026 website to represent the organization’s digital presence. Built with a modern, responsive interface, it delivers a seamless user experience across devices while showcasing events, speakers, and initiatives. The platform ensures structured content delivery, smooth navigation, and a professional interface for engaging audiences and promoting TEDx activities effectively.",
    duration: "2024 - Present",
    tags: ["Web Dev", "Branding", "Responsive Design"],
  },
  {
    title: "Google Student Ambassador",
    role: "Student Ambassador",
    description: "Representing Google technologies on campus, bridging the gap between developers and students. Organising peer-to-peer workshops, tech talks, and hackathons to build a vibrant developer community and help students grow their skill sets using Google Developer resources.",
    duration: "2026 - Present",
    tags: ["Community", "Google", "Advocacy"],
  },
];

export default function WorkPage() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  const listRef = useRef<HTMLDivElement>(null);
  useScrollReveal(listRef, ".reveal-card");

  const toggleExpand = (index: number) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <div className="relative min-h-screen">
      <div className="max-w-7xl mx-auto py-12 px-6 md:px-12 relative z-10">
        <PageHeader
          index="03"
          title="Work"
          accent="Experience"
          description="My professional journey, community initiatives, and roles. Click on any experience to learn more about my responsibilities and achievements."
          lines={["Collaborating. Building.", "Learning continuously."]}
          bordered
        />

        {/* Experience index — editorial rows */}
        <div ref={listRef} className="w-full mb-16">
          <div className="hidden md:grid grid-cols-[4rem_minmax(0,1fr)_13rem_9rem_2.5rem] gap-6 px-3 pb-4">
            <span className="fx-label">(No.)</span>
            <span className="fx-label">(Organisation)</span>
            <span className="fx-label">(Role)</span>
            <span className="fx-label">(Period)</span>
            <span />
          </div>

          <ul className="border-t border-edge/25">
            {workHistory.map((work, i) => {
              const isExpanded = expandedIndex === i;
              const panelId = `work-panel-${i}`;
              return (
                <li key={work.title} className="reveal-card border-b border-edge/25">
                  <button
                    type="button"
                    onClick={() => toggleExpand(i)}
                    aria-expanded={isExpanded}
                    aria-controls={panelId}
                    data-cursor={isExpanded ? "Close" : "Open"}
                    className="fx-row group/row w-full grid grid-cols-[2.25rem_minmax(0,1fr)_auto] md:grid-cols-[4rem_minmax(0,1fr)_13rem_9rem_2.5rem] items-center gap-4 md:gap-6 px-3 py-6 md:py-8 text-left cursor-pointer"
                  >
                    <span className="fx-row-fill" aria-hidden="true" />
                    <span className="relative font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</span>
                    <span className="relative min-w-0">
                      <span className="block font-display text-[22px] md:text-[34px] font-bold tracking-tight leading-[1.1] text-foreground transition-[color,translate] duration-500 group-hover/row:text-accent md:group-hover/row:translate-x-2">
                        {work.title}
                      </span>
                      <span className="md:hidden block mt-2 text-xs font-semibold text-secondary">
                        {work.role} <span className="text-muted mx-1">/</span> {work.duration}
                      </span>
                    </span>
                    <span className="relative hidden md:block text-sm font-semibold text-secondary">{work.role}</span>
                    <span className="relative hidden md:block text-[11px] font-bold tracking-[0.16em] uppercase text-muted tabular-nums">
                      {work.duration}
                    </span>
                    <span
                      className={`relative grid place-items-center w-9 h-9 rounded-full border transition-[background-color,border-color,color,rotate] duration-500 ${
                        isExpanded
                          ? "rotate-45 bg-accent border-accent text-white"
                          : "border-edge/40 text-foreground group-hover/row:bg-accent group-hover/row:border-accent group-hover/row:text-white"
                      }`}
                      aria-hidden="true"
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                        <line x1="12" y1="5" x2="12" y2="19" />
                        <line x1="5" y1="12" x2="19" y2="12" />
                      </svg>
                    </span>
                  </button>

                  <div
                    id={panelId}
                    role="region"
                    aria-label={work.title}
                    className={`grid transition-[grid-template-rows,opacity] duration-500 ease-out ${
                      isExpanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="grid md:grid-cols-[4rem_minmax(0,1fr)_13rem_9rem_2.5rem] gap-6 px-3 pt-1 pb-9 md:pb-11">
                        <span className="hidden md:block" />
                        <p className="text-secondary text-sm md:text-[15px] leading-[1.8] max-w-2xl">{work.description}</p>
                        <div className="flex flex-col gap-2 md:col-span-3">
                          <span className="fx-label">(Focus)</span>
                          <p className="font-mono text-xs text-accent leading-relaxed">{work.tags.join("  /  ")}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

      <div className="text-center pb-10">
        <p className="text-secondary text-sm opacity-60">
          More experiences coming soon...
        </p>
      </div>
    </div>
  </div>
  );
}
