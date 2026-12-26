"use client";

import { useRef, useState } from "react";
import OpenSource from "@/components/OpenSource";
import PageHeader from "@/components/fx/PageHeader";
import { useScrollReveal } from "@/components/fx/hooks";
import { RollText } from "@/components/fx/primitives";
import { ArrowUpRight } from "@/components/icons";
import { EXPERIENCE } from "@/data/work";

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
          description="My roles, research, community work and open source contributions. Open any row to read more and see its references."
          lines={["Collaborating. Building.", "Learning continuously."]}
          bordered
        />

        {/* Experience index — editorial rows */}
        <div ref={listRef} className="w-full mb-20 md:mb-28">
          <div className="hidden md:grid grid-cols-[4rem_minmax(0,1fr)_13rem_10.5rem_2.5rem] gap-6 px-3 pb-4">
            <span className="fx-label">(No.)</span>
            <span className="fx-label">(Organisation)</span>
            <span className="fx-label">(Role)</span>
            <span className="fx-label">(Period)</span>
            <span />
          </div>

          <ul className="border-t border-edge/25">
            {EXPERIENCE.map((work, i) => {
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
                    className="fx-row group/row w-full grid grid-cols-[2.25rem_minmax(0,1fr)_auto] md:grid-cols-[4rem_minmax(0,1fr)_13rem_10.5rem_2.5rem] items-center gap-4 md:gap-6 px-3 py-6 md:py-8 text-left cursor-pointer"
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
                    inert={!isExpanded}
                    className={`grid transition-[grid-template-rows,opacity] duration-500 ease-out ${
                      isExpanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="grid md:grid-cols-[4rem_minmax(0,1fr)_13rem_10.5rem_2.5rem] gap-6 px-3 pt-1 pb-9 md:pb-11">
                        <span className="hidden md:block" />
                        <div className="max-w-2xl">
                          <p className="text-secondary text-sm md:text-[15px] leading-[1.8]">{work.description}</p>
                          {work.links && (
                            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
                              {work.links.map((link) => (
                                <a
                                  key={link.href}
                                  href={link.href}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="group/l inline-flex items-center gap-1.5 text-[13px] font-bold text-foreground hover:text-accent transition-colors duration-300"
                                >
                                  <RollText text={link.label} />
                                  <ArrowUpRight className="w-3 h-3 text-accent transition-transform duration-300 group-hover/l:rotate-45" />
                                </a>
                              ))}
                            </div>
                          )}
                        </div>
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

        <OpenSource />
      </div>
    </div>
  );
}
