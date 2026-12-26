"use client";

import { useEffect, useState } from "react";
import { GitHubCalendar, type Activity } from "react-github-calendar";
import { SITE, SOCIAL } from "@/lib/site";
import { RollText } from "./fx/primitives";

type ThemeMode = "light" | "dark";

const WEEKS_SHOWN = 34;

export default function GitHubContributionCard() {
  const [mounted, setMounted] = useState(false);
  const [theme, setTheme] = useState<ThemeMode>("dark");

  useEffect(() => {
    setMounted(true);
    const syncTheme = () => {
      setTheme(
        document.documentElement.getAttribute("data-theme") === "dark"
          ? "dark"
          : "light"
      );
    };

    syncTheme();

    const observer = new MutationObserver(syncTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    return () => observer.disconnect();
  }, []);

  // Slice to a timeframe that fits the card
  const selectContributions = (contributions: Activity[]) => contributions.slice(-WEEKS_SHOWN * 7);

  // Skeleton loader during hydration
  if (!mounted) {
    return (
      <section
        data-spotlight-card
        className="bg-card transition-colors duration-200 delay-75 p-5 md:p-6 overflow-hidden w-full h-full"
      >
        <div className="animate-pulse">
          <div className="h-4 bg-accent/10 rounded w-1/3 mb-2" />
          <div className="h-[2px] bg-accent/10 rounded w-8 mb-5" />
          <div className="h-[130px] bg-accent/5 rounded w-full" />
        </div>
      </section>
    );
  }

  return (
    <section
      data-spotlight-card
      className="bg-card transition-colors duration-200 delay-75 p-5 md:p-6 overflow-hidden w-full h-full relative flex flex-col"
    >
      <div className="flex items-start justify-between gap-4 mb-4">
        <div className="flex flex-col gap-1 items-start">
          <h3 className="text-xs font-bold text-accent uppercase tracking-widest leading-none">
            Github Contributions
          </h3>
          <div className="w-7 h-[2px] bg-accent/60 mt-1.5 rounded" />
        </div>
        <a
          href={SOCIAL.github}
          target="_blank"
          rel="noopener noreferrer"
          className="group/gh flex items-center gap-1.5 text-[10px] font-bold tracking-[0.18em] uppercase text-secondary hover:text-accent transition-colors duration-300"
        >
          <RollText text={`@${SITE.githubUser}`} />
          <svg className="w-3 h-3 transition-transform duration-300 group-hover/gh:rotate-45" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <line x1="7" y1="17" x2="17" y2="7" />
            <polyline points="7 7 17 7 17 17" />
          </svg>
        </a>
      </div>
      <div className="flex-1 overflow-x-auto no-scrollbar w-full py-2 flex items-center justify-start min-[480px]:justify-center">
        <GitHubCalendar
          username={SITE.githubUser}
          labels={{ totalCount: `{{count}} contributions in the last ${WEEKS_SHOWN} weeks` }}
          transformData={selectContributions}
          colorScheme={theme}
          blockSize={13}
          blockMargin={4}
          fontSize={12}
          showTotalCount
          showWeekdayLabels
          showColorLegend
          showMonthLabels
          theme={{
            light: ["#ebedf0", "#ccebe8", "#99ded6", "#4db6ac", "#14B8A6"],
            dark: ["#161b22", "#07332f", "#0E5D57", "#128C84", "#14B8A6"],
          }}
        />
      </div>
    </section>
  );
}