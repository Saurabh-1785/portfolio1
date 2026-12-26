"use client";

import { useRef } from "react";
import { OPEN_SOURCE, PULLS_FALLBACK, TRACKED_REPOS } from "@/data/openSource";
import { usePullRequests, type PullRequest } from "@/lib/github";
import { SITE } from "@/lib/site";
import { useScrollReveal } from "./fx/hooks";
import { RollText } from "./fx/primitives";
import { ArrowUpRight } from "./icons";

const SHOWN_PULLS = 3;
const ALL_PULLS = `https://github.com/pulls?q=is%3Apr+author%3A${SITE.githubUser}+-user%3A${SITE.githubUser}`;

/** Drops the "Closes #123" tail, which GitHub may have cut off with an ellipsis. */
const shortTitle = (title: string) => title.replace(/[.\s]*\bClos(e|es)?\s*(#\d+|…).*$/, "");

const PullList = ({ pulls }: { pulls: PullRequest[] }) => (
  <ul className="flex flex-col border-t border-edge/15">
    {pulls.slice(0, SHOWN_PULLS).map((pull) => (
      <li key={pull.number} className="border-b border-edge/15">
        <a
          href={`https://github.com/${pull.repo}/pull/${pull.number}`}
          target="_blank"
          rel="noopener noreferrer"
          className="group/pr flex items-baseline gap-3 py-2.5 text-[13px] leading-snug text-secondary hover:text-accent transition-colors duration-300"
        >
          <span
            aria-hidden="true"
            className={`w-1.5 h-1.5 shrink-0 rounded-full -translate-y-px ${pull.state === "merged" ? "bg-accent" : "bg-amber-400"}`}
          />
          <span className="min-w-0 flex-1">
            {shortTitle(pull.title)}
            <span className="sr-only"> ({pull.state})</span>
          </span>
          <span className="font-mono text-[11px] text-muted">#{pull.number}</span>
        </a>
      </li>
    ))}
  </ul>
);

export default function OpenSource() {
  const ref = useRef<HTMLElement>(null);
  const pulls = usePullRequests(TRACKED_REPOS, PULLS_FALLBACK);
  useScrollReveal(ref, ".reveal-card");

  return (
    <section ref={ref} id="open-source" aria-labelledby="open-source-title" className="scroll-mt-24 mb-16">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 md:mb-10">
        <div>
          <span className="fx-label">(Open source)</span>
          <h2 id="open-source-title" className="mt-3 font-display text-4xl md:text-5xl font-extrabold tracking-tight leading-[1.02] text-foreground">
            Code in the <span className="text-accent">open</span>
          </h2>
        </div>
        <a
          href={ALL_PULLS}
          target="_blank"
          rel="noopener noreferrer"
          className="group/all inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.18em] uppercase text-secondary hover:text-accent transition-colors duration-300"
        >
          <RollText text="All pull requests" />
          <ArrowUpRight className="w-3 h-3 transition-transform duration-300 group-hover/all:rotate-45" />
        </a>
      </div>

      <div className="grid md:grid-cols-2 border-t border-l border-edge/25">
        {OPEN_SOURCE.map((item) => {
          const own = pulls.filter((pull) => pull.repo === item.repo);
          const merged = own.filter((pull) => pull.state === "merged").length;
          const counts = [merged && `${merged} merged`, own.length - merged && `${own.length - merged} open`].filter(Boolean);
          return (
            <article key={item.name} className="reveal-card border-r border-b border-edge/25 p-5 md:p-8 flex flex-col">
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <h3 className="font-display text-2xl md:text-[30px] font-bold tracking-tight leading-tight text-foreground">
                    {item.name}
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-muted">
                    {item.org === item.name ? item.role : `${item.org} / ${item.role}`}
                  </p>
                </div>
                {counts.length > 0 && (
                  <span className="shrink-0 rounded-full border border-accent/30 bg-accent/5 px-3 py-1 font-mono text-[11px] font-bold text-accent">
                    {counts.join(", ")}
                  </span>
                )}
              </div>

              <p className="mt-5 mb-5 text-sm leading-[1.8] text-secondary">{item.description}</p>
              {own.length > 0 && <PullList pulls={own} />}

              <div className="mt-auto pt-6 flex flex-col gap-4">
                <p className="font-mono text-xs text-accent">{item.tech.join("  /  ")}</p>
                <div className="flex flex-wrap gap-x-5 gap-y-2">
                  {item.links.map((link) => (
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
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
