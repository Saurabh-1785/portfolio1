"use client";

import { useRef, useState } from "react";
import HeroCard from "@/components/HeroCard";
import AboutCard from "@/components/AboutCard";
import SocialCard from "@/components/SocialCard";
import ExpertiseCard from "@/components/ExpertiseCard";
import ProjectGrid from "@/components/ProjectGrid";
import StatsBar from "@/components/StatsBar";
import ProjectModal from "@/components/ProjectModal";
import GitHubContributionCard from "@/components/GitHubContributionCard";
import SpotlightGrid from "@/components/SpotlightGrid";
import MarqueeBand from "@/components/fx/MarqueeBand";
import { useIntroTimeline } from "@/components/fx/hooks";
import { PINNED_PROJECTS, type Project } from "@/data/projects";
import { EXPERIENCE } from "@/data/work";

const skills = [
  "C/C++",
  "Go",
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "HTML/CSS",
  "Git/Github",
  "Node.js",
  "Express",
  "Python",
  "Tailwind",
  "MongoDB",
  "PostgreSQL",
  "Redis",
  "Docker",
  "Postman",
  "Linux",
];

const work = [
  ...EXPERIENCE.filter((item) => item.featured).map(({ title, role, duration }) => ({
    title,
    role,
    duration,
    href: "/work",
  })),
  {
    title: "GreedyBear - The Honeynet Project",
    role: "Open Source Contributor",
    duration: "Oct 2026 - Present",
    href: "/work#open-source",
  },
];

export default function HomePage() {
  const [open, setOpen] = useState<Project | null>(null);
  const bentoRef = useRef<HTMLDivElement>(null);

  // Bento entrance: cards rise in sequence, then the details. Only opacity and
  // position move: blurring or scaling cards this big repaints them every frame.
  useIntroTimeline(bentoRef, (tl, el) => {
    const grid = el.querySelector(".grid");
    const cards = grid
      ? Array.from(grid.children).filter((c) => !(c as HTMLElement).hasAttribute("data-spot"))
      : [];
    tl.from(cards, {
      opacity: 0,
      y: 70,
      duration: 1.3,
      stagger: 0.09,
      clearProps: "transform,opacity",
    }, 0)
      .from(".hero-chip", { opacity: 0, x: -16, duration: 0.9 }, 0.55)
      .from(".hero-badge", { scale: 0, rotate: -140, duration: 1.3, ease: "back.out(1.5)" }, 0.6)
      .from(".about-copy .split-w", {
        opacity: 0.06,
        y: 8,
        duration: 0.9,
        stagger: 0.01,
        clearProps: "transform,opacity",
      }, 0.35)
      .from(".about-cta", { opacity: 0, y: 16, duration: 0.9 }, 0.9)
      .from(".social-icon", { opacity: 0, y: 18, duration: 0.8, stagger: 0.07 }, 0.55)
      .from(".mini-project", { opacity: 0, y: 36, duration: 1, stagger: 0.1 }, 0.75);
  });

  return (
    <>
      <div ref={bentoRef} className="w-screen relative left-1/2 -translate-x-1/2 -mt-8 md:-mt-20">
        <SpotlightGrid className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-0 overflow-hidden shadow-2xl">
          <HeroCard />
          <AboutCard />
          <SocialCard />
          <ExpertiseCard skills={skills} />
          <ProjectGrid projects={PINNED_PROJECTS} work={work} onOpen={setOpen} />
          {/* Right side: GitHub chart on top, StatsBar on bottom */}
          <div className="col-span-1 md:col-span-3 lg:col-span-2 flex flex-col w-full h-full">
            <GitHubContributionCard />
            <StatsBar />
          </div>
        </SpotlightGrid>
      </div>

      <MarqueeBand />

      <ProjectModal project={open} onClose={() => setOpen(null)} />
    </>
  );
}
