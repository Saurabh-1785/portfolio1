"use client";

import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import type { Project } from "@/data/projects";

const FormattedDescription = ({ text }: { text: string }) => (
  <div className="space-y-4">
    {text.split(/\n\s*\n/).map((para) => {
      const [, heading, body] = para.trim().match(/^(?:(Problem|Solution):\s*)?([\s\S]*)$/) ?? [];
      return (
        <div key={para} className="text-secondary text-[13px] md:text-[14px] leading-[1.7]">
          {heading && (
            <h4 className="font-black text-foreground uppercase tracking-wider text-[10px] md:text-[11px] mb-1.5 opacity-90">
              {heading}
            </h4>
          )}
          <p>{body}</p>
        </div>
      );
    })}
  </div>
);

export default function ProjectModal({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!project) return;
    const opener = document.activeElement as HTMLElement | null;
    closeRef.current?.focus({ preventScroll: true });

    // Lock the page behind, keeping its width when the scrollbar goes away.
    const { body, documentElement: html } = document;
    const gap = window.innerWidth - html.clientWidth;
    html.style.overflow = "hidden";
    body.style.paddingRight = gap ? `${gap}px` : "";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCloseRef.current();
      if (e.key !== "Tab") return;
      const items = dialogRef.current?.querySelectorAll<HTMLElement>("a[href], button");
      if (!items?.length) return;
      const edge = e.shiftKey ? items[0] : items[items.length - 1];
      if (document.activeElement === edge) {
        e.preventDefault();
        (e.shiftKey ? items[items.length - 1] : items[0]).focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      html.style.overflow = "";
      body.style.paddingRight = "";
      opener?.focus({ preventScroll: true });
    };
  }, [project]);

  if (!project) return null;

  const links = [
    { label: "Live Demo", href: project.demo },
    { label: "View Code", href: project.github },
  ];

  // Portalled so no page stacking context can put the header on top of it.
  return createPortal(
    <div className="fixed inset-0 z-[9000] flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-black/60 backdrop-blur-md" />
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        className="relative bg-card border-[1.5px] border-edge rounded-[28px] p-5 md:p-9 max-w-xl w-full shadow-[0_20px_60px_rgba(0,0,0,0.5)] animate-[modalIn_0.25s_ease-out] max-h-[85vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close details"
          className="absolute top-4 right-4 md:top-6 md:right-6 w-9 h-9 md:w-10 md:h-10 rounded-full border border-edge bg-transparent text-foreground cursor-pointer flex items-center justify-center hover:bg-accent/10 hover:text-accent hover:border-accent transition-colors duration-200 z-10"
        >
          <svg className="w-4 h-4 md:w-5 md:h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        <div className="mb-4 md:mb-6 pr-12 shrink-0">
          <p className="font-mono text-[11px] text-accent uppercase mb-2">
            {project.date} / {project.status}
            {project.team && " / Team project"}
          </p>
          <h3 id="project-modal-title" className="font-display text-2xl md:text-[32px] font-extrabold tracking-tight text-foreground leading-tight">
            {project.name}
          </h3>
          <p className="text-sm font-medium text-muted mt-1 mb-4">{project.tagline}</p>
          <div className="flex gap-1.5 md:gap-2 flex-wrap">
            {project.tech.map((tag) => (
              <span key={tag} className="bg-accent/10 text-accent px-2.5 py-1 rounded-full text-[10px] md:text-[11px] font-bold border border-accent/20 tracking-wide">
                {tag}
              </span>
            ))}
          </div>
        </div>
        <div className="flex-1 overflow-y-auto pr-2 min-h-0 py-4 border-t border-edge/20" tabIndex={-1}>
          <FormattedDescription text={project.description} />
        </div>
        <div className="mt-4 pt-4 md:pt-6 border-t border-edge/20 flex gap-3 md:gap-4 shrink-0">
          {links.map(
            (link) =>
              link.href && (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center py-3 rounded-xl bg-card-alt border border-edge hover:border-accent hover:text-accent transition-colors text-xs md:text-sm font-bold tracking-wider"
                >
                  {link.label}
                </a>
              )
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}
