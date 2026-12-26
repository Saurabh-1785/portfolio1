"use client";

import { useRef, useState } from "react";
import ProjectModal from "@/components/ProjectModal";
import PageHeader from "@/components/fx/PageHeader";
import { useScrollReveal } from "@/components/fx/hooks";
import { TiltCard } from "@/components/fx/primitives";
import { ArrowUpRight, GitHubIcon } from "@/components/icons";
import { CATEGORIES, PROJECTS, type Category, type Project } from "@/data/projects";

type Filter = "All" | Category;

const FILTERS = (["All", ...CATEGORIES] as Filter[]).map((label) => ({
  label,
  count: label === "All" ? PROJECTS.length : PROJECTS.filter((p) => p.category === label).length,
}));

export default function ProjectsPage() {
  const [open, setOpen] = useState<Project | null>(null);
  const [filter, setFilter] = useState<Filter>("All");
  const gridRef = useRef<HTMLDivElement>(null);
  useScrollReveal(gridRef, ".reveal-card", [filter]);

  const visible = filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <div className="relative min-h-screen">
      <div className="max-w-7xl mx-auto py-12 px-6 md:px-12 relative z-10">
        <PageHeader
          index="02"
          title="My"
          accent="Projects"
          description="A collection of things I've built, explored and shipped. Each project taught me something new."
          lines={["Building ideas. Solving problems.", "One project at a time."]}
        />

        <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2 md:gap-3 mb-8">
          {FILTERS.map(({ label, count }) => (
            <button
              key={label}
              type="button"
              aria-pressed={filter === label}
              onClick={() => setFilter(label)}
              className={`rounded-full border px-4 py-2 text-[11px] font-bold tracking-[0.14em] uppercase cursor-pointer transition-colors duration-300 ${
                filter === label
                  ? "bg-[#048379] border-[#048379] text-white"
                  : "border-edge/40 text-secondary hover:border-accent hover:text-accent"
              }`}
            >
              {label} <span className="ml-1 font-mono opacity-70">{count}</span>
            </button>
          ))}
        </div>

        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-16">
          {visible.map((project, idx) => (
            <TiltCard
              key={project.name}
              max={5}
              data-cursor="Details"
              className="reveal-card group flex flex-col bg-card/50 border border-edge rounded-[24px] overflow-hidden hover:border-accent/50 hover:bg-card transition-[border-color,background-color,box-shadow] duration-500 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] dark:hover:shadow-[0_8px_30px_rgba(0,0,0,0.3)] cursor-pointer"
              onClick={() => setOpen(project)}
            >
              <div className="relative h-[104px] overflow-hidden bg-card-alt shrink-0 transition-colors duration-500">
                <div className="absolute inset-0 bg-[radial-gradient(circle,#10b981_1.5px,transparent_1.5px)] bg-[size:20px_20px] opacity-20 group-hover:opacity-40 transition-[opacity,background-position] duration-700 group-hover:bg-[position:10px_10px]" />
                <span
                  aria-hidden="true"
                  className="absolute right-4 -bottom-[0.18em] font-display font-extrabold leading-none tracking-tighter text-[6rem] text-outline opacity-30 transition-[opacity,translate] duration-500 group-hover:opacity-80 group-hover:-translate-y-1.5"
                >
                  {String(idx + 1).padStart(2, "0")}
                </span>
                {project.pinned && (
                  <span className="absolute left-4 top-4 md:left-6 rounded-full bg-[#048379] px-3 py-1 text-[9px] font-bold tracking-[0.18em] uppercase text-white">
                    Pinned
                  </span>
                )}
              </div>

              <div className="p-4 md:p-6 flex flex-col flex-1 relative z-10">
                <div className="flex items-center gap-2 mb-2 md:mb-3 text-accent font-mono text-[10px] md:text-xs font-bold uppercase">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                  {project.date}
                  {project.team && <span className="text-muted">/ Team</span>}
                </div>

                <h2 className="font-display text-xl md:text-[24px] font-bold tracking-tight text-foreground group-hover:text-accent transition-colors leading-tight">
                  {project.name}
                </h2>
                <p className="text-[12px] font-semibold text-muted mt-1 mb-3">{project.tagline}</p>
                <p className="text-[13px] leading-relaxed text-secondary mb-4">{project.summary}</p>

                <div className="flex flex-wrap gap-1.5 mb-5">
                  {project.tech.map((tag) => (
                    <span
                      key={tag}
                      className="bg-accent/5 text-[9px] md:text-[10px] font-bold text-accent px-2 py-0.5 md:px-2.5 md:py-1 rounded-md border border-accent/10 uppercase tracking-wider"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-edge/40 mt-auto text-[10px] md:text-[11px] font-black tracking-widest uppercase">
                  <button
                    type="button"
                    className="uppercase tracking-widest text-secondary hover:text-accent transition-colors cursor-pointer py-1"
                    aria-label={`Details about ${project.name}`}
                  >
                    Details
                  </button>
                  <div className="flex items-center gap-4">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-secondary hover:text-accent transition-colors p-1"
                      aria-label={`${project.name} source code on GitHub`}
                      onClick={(e) => e.stopPropagation()}
                    >
                      <GitHubIcon className="w-5 h-5" />
                    </a>
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/link flex items-center gap-1.5 text-accent hover:text-accent/80 transition-colors py-1"
                        aria-label={`${project.name} live demo`}
                        onClick={(e) => e.stopPropagation()}
                      >
                        Live demo
                        <ArrowUpRight className="w-3 h-3 md:w-3.5 md:h-3.5 transition-transform duration-300 group-hover/link:rotate-45" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </TiltCard>
          ))}
        </div>
      </div>

      <ProjectModal project={open} onClose={() => setOpen(null)} />
    </div>
  );
}
