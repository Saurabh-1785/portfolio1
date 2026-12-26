"use client";

import { useEffect, useRef, useState } from "react";
import { useScrollReveal } from "@/components/fx/hooks";
import { ArrowUpRight } from "@/components/icons";
import { SITE, SOCIAL } from "@/lib/site";

const LINES = [
  { label: "LinkedIn", value: "Saurabh Chauhan", href: SOCIAL.linkedin },
  { label: "GitHub", value: `@${SITE.githubUser}`, href: SOCIAL.github },
  { label: "X / Twitter", value: "@master_Saurabh_", href: SOCIAL.x },
  { label: "Resume", value: "View PDF", href: SITE.resume },
];

const COPIED_MS = 2000;
const rowClass = "reveal-card flex items-center gap-4 border-b border-edge/20";

export default function DirectLines() {
  const ref = useRef<HTMLUListElement>(null);
  const timer = useRef<number | undefined>(undefined);
  const [copied, setCopied] = useState(false);
  useScrollReveal(ref, ".reveal-card");
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE.email);
    } catch {
      return; // Clipboard blocked: the address next to the button is still selectable.
    }
    setCopied(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), COPIED_MS);
  };

  return (
    <ul ref={ref} className="border-t border-edge/20">
      <li className={rowClass}>
        <a href={`mailto:${SITE.email}`} className="min-w-0 flex-1 py-4 hover:text-accent transition-colors duration-300">
          <span className="block text-xs font-semibold text-muted">Email</span>
          <span className="block truncate text-[15px] font-semibold">{SITE.email}</span>
        </a>
        <button
          type="button"
          onClick={copyEmail}
          className={`w-[78px] shrink-0 rounded-full border py-1.5 text-xs font-bold cursor-pointer transition-colors duration-300 ${
            copied ? "bg-[#048379] border-[#048379] text-white" : "border-edge/40 text-secondary hover:border-accent hover:text-accent"
          }`}
        >
          <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
        </button>
      </li>
      {LINES.map((line) => (
        <li key={line.label} className={rowClass}>
          <a
            href={line.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group/line flex flex-1 items-center justify-between gap-4 py-4 hover:text-accent transition-colors duration-300"
          >
            <span>
              <span className="block text-xs font-semibold text-muted">{line.label}</span>
              <span className="block text-[15px] font-semibold">{line.value}</span>
            </span>
            <ArrowUpRight className="w-4 h-4 text-accent transition-transform duration-300 group-hover/line:rotate-45" />
          </a>
        </li>
      ))}
    </ul>
  );
}
