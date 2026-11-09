import React from "react";
import Link from "next/link";
import { RollText } from "./fx/primitives";

interface Project {
  title: string;
  shortDescription: string;
  description: string;
  github?: string;
  demo?: string;
  status: "Completed" | "In Progress";
  mobileOnly?: boolean;
}

interface WorkHistory {
  title: string;
  role: string;
  duration: string;
  icon: string;
}

interface ProjectGridProps {
  projects: Project[];
  workHistory: WorkHistory[];
  onOpenInfo: (title: string) => void;
}

const ArrowUpRight = ({ className = "" }: { className?: string }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <line x1="7" y1="17" x2="17" y2="7" />
    <polyline points="7 7 17 7 17 17" />
  </svg>
);

const SectionHead = ({ label, href }: { label: string; href: string }) => (
  <div className="flex items-start justify-between mb-5 w-full">
    <div className="flex flex-col gap-1 items-start">
      <h3 className="text-xs font-bold text-accent uppercase tracking-widest leading-none">{label}</h3>
      <div className="w-7 h-[2px] bg-accent/60 mt-1.5 rounded" />
    </div>
    <Link
      href={href}
      className="group/va flex items-center gap-1.5 text-[10px] font-bold tracking-[0.2em] uppercase text-secondary hover:text-accent transition-colors duration-300"
    >
      <RollText text="View all" />
      <ArrowUpRight className="w-3 h-3 transition-transform duration-300 group-hover/va:rotate-45" />
    </Link>
  </div>
);

export default function ProjectGrid({ projects, workHistory, onOpenInfo }: ProjectGridProps) {
  return (
    <div
      data-spotlight-card
      className="md:col-span-3 lg:col-span-2 flex flex-col p-6 md:p-7 bg-card transition-colors duration-200 delay-75 w-full h-full relative overflow-hidden"
    >
      {/* ==================== WORK ==================== */}
      <SectionHead label="Work" href="/work" />
      <ul className="-mx-6 md:-mx-7 border-t border-edge/15">
        {workHistory.map((work, i) => (
          <li key={work.title}>
            <Link
              href="/work"
              className="fx-row group/row grid grid-cols-[2rem_minmax(0,1fr)_auto] items-center gap-3 sm:gap-4 px-6 md:px-7 py-4 border-b border-edge/15 no-underline"
            >
              <span className="fx-row-fill" aria-hidden="true" />
              <span className="relative font-mono text-[11px] text-accent">{String(i + 1).padStart(2, "0")}</span>
              <span className="relative min-w-0">
                <span className="block font-display text-[15px] md:text-[17px] font-semibold tracking-tight text-foreground line-clamp-2 sm:line-clamp-1 transition-[color,translate] duration-500 group-hover/row:text-accent group-hover/row:translate-x-1">
                  {work.title}
                </span>
                <span className="block text-[11px] font-medium text-muted mt-0.5">{work.role}</span>
              </span>
              <span className="relative flex items-center gap-2 text-[10px] font-bold tracking-[0.16em] uppercase text-secondary/80 whitespace-nowrap">
                <span className="hidden min-[480px]:inline">{work.duration}</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-accent opacity-0 -translate-x-1 transition-[opacity,translate] duration-300 group-hover/row:opacity-100 group-hover/row:translate-x-0" />
              </span>
            </Link>
          </li>
        ))}
      </ul>

      {/* ==================== PROJECTS ==================== */}
      <div className="mt-9">
        <SectionHead label="Projects" href="/projects" />
      </div>
      <div className="-mx-6 md:-mx-7 -mb-6 md:-mb-7 flex-1 grid grid-cols-1 sm:grid-cols-3 border-t border-edge/15">
        {projects.map((project, i) => (
          <article
            key={project.title}
            data-cursor="Open"
            onClick={() => onOpenInfo(project.title)}
            className="mini-project fx-row group/p flex flex-col px-6 md:px-7 py-6 cursor-pointer border-edge/15 [&:not(:first-child)]:border-t sm:[&:not(:first-child)]:border-t-0 sm:[&:not(:first-child)]:border-l"
          >
            <span className="fx-row-fill" aria-hidden="true" />

            <div className="relative flex items-center justify-between">
              <span className="font-mono text-[11px] text-accent">{String(i + 1).padStart(2, "0")}</span>
              <span className="flex items-center gap-1.5 text-[9px] font-bold tracking-[0.18em] uppercase text-muted">
                <span
                  className={`w-1.5 h-1.5 rounded-full ${project.status === "Completed" ? "bg-accent" : "bg-amber-400"}`}
                />
                {project.status}
              </span>
            </div>

            <h4 className="relative mt-8 font-display text-xl md:text-[22px] font-bold tracking-tight leading-tight text-foreground transition-colors duration-300 group-hover/p:text-accent">
              {project.title}
            </h4>
            <p className="relative mt-2 text-[12.5px] leading-relaxed text-secondary/80 line-clamp-3">
              {project.shortDescription}
            </p>

            <div className="relative mt-auto pt-6 flex items-center gap-4 text-[10px] font-bold tracking-[0.18em] uppercase">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenInfo(project.title);
                }}
                className="uppercase tracking-[0.18em] text-secondary hover:text-accent transition-colors duration-300 cursor-pointer"
                aria-label={`Details about ${project.title}`}
              >
                <RollText text="Details" />
              </button>
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="group/l flex items-center gap-1 text-secondary hover:text-accent transition-colors duration-300"
                  aria-label={`${project.title} source code on GitHub`}
                >
                  <RollText text="Code" />
                  <ArrowUpRight className="w-2.5 h-2.5 transition-transform duration-300 group-hover/l:rotate-45" />
                </a>
              )}
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="group/l flex items-center gap-1 text-secondary hover:text-accent transition-colors duration-300"
                  aria-label={`${project.title} live demo`}
                >
                  <RollText text="Live" />
                  <ArrowUpRight className="w-2.5 h-2.5 transition-transform duration-300 group-hover/l:rotate-45" />
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
