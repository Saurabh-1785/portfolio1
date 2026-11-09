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

const skills = [
  "C/C++",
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
  "Postman",
  "Linux",
];

const workHistory = [
  {
    title: "Google Developers Groups Ludhiana - NITH Chapter",
    role: "Web Development Lead",
    duration: "2024 - PRESENT",
    icon: "code",
  },
  {
    title: "TEDxNIT Hamirpur",
    role: "Core Team Member",
    duration: "2024 - PRESENT",
    icon: "people",
  },
];

const projects = [
  {
    title: "APE AI",
    shortDescription: "AI-powered platform that helps users generate, refine and optimize content using advanced language models.",
    description:
      `Problem: 
    Companies receive large volumes of customer feedback from multiple sources, but this data is unstructured and difficult to analyze. Product teams must manually review, categorize, and convert feedback into requirements, which is time-consuming, error-prone, and often leads to missed insights and delayed product improvements.

    Solution: 
    Automatically transforms raw customer feedback into structured product requirements. It analyzes feedback, identifies key issues, generates validated requirements, and converts them into engineering-ready tasks, enabling faster and more data-driven product decision-making.`,
    github: "https://github.com/Saurabh-1785/apeai.git",
    demo: "https://apeai-nine.vercel.app/",
    status: "Completed" as const,
  },
  {
    title: "GoSearch",
    shortDescription: "A high-performance search engine built in Go with concurrent indexing and BM25 ranking.",
    description: `Problem:
    Building a search engine that can quickly index and search web pages requires solving complex challenges in information retrieval, such as handling large-scale concurrent indexing, ranking documents accurately, and optimizing query performance.

    Solution:
    GoSearch is a high-performance search engine built from scratch in Go. It features concurrent indexing, an inverted index, BM25 ranking, Boolean search, snippet generation, binary-compressed postings, and a REST API, demonstrating core information retrieval concepts.`,
    github: "https://github.com/saurabh-1785/go-search.git",
    demo: "",
    status: "Completed" as const,
  },
  {
    title: "GoCrawl",
    shortDescription: "A high-performance concurrent web crawler in Go using goroutines and channels.",
    description: `Problem:
Crawling the web at high throughput can be slow and inefficient when implemented sequentially, leading to long runtimes, missed links, and duplicate visits.

Solution:
GoCrawl is a high-performance, concurrent web crawler written in Go that uses Goroutines and Channels for parallel fetching, efficient URL deduplication, and configurable traversal limits to maximize throughput while avoiding duplicates.`,
    github: "https://github.com/Saurabh-1785/gocrawl.git",
    demo: "",
    status: "Completed" as const,
  },
];

export default function HomePage() {
  const [infoOpen, setInfoOpen] = useState<string | null>(null);
  const bentoRef = useRef<HTMLDivElement>(null);

  // Bento entrance: cards rise out of a blur in sequence, then the details.
  useIntroTimeline(bentoRef, (tl, el) => {
    const grid = el.querySelector(".grid");
    const cards = grid
      ? Array.from(grid.children).filter((c) => !(c as HTMLElement).hasAttribute("data-spot"))
      : [];
    tl.from(cards, {
      opacity: 0,
      y: 70,
      scale: 0.97,
      filter: "blur(12px)",
      duration: 1.3,
      stagger: 0.09,
      clearProps: "transform,filter,opacity",
    }, 0)
      .from(".hero-chip", { opacity: 0, x: -16, duration: 0.9 }, 0.55)
      .from(".hero-badge", { scale: 0, rotate: -140, duration: 1.3, ease: "back.out(1.5)" }, 0.6)
      .from(".about-copy .split-w", {
        opacity: 0.06,
        y: 8,
        filter: "blur(4px)",
        duration: 0.9,
        stagger: 0.01,
        clearProps: "filter",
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
          <ProjectGrid projects={projects} workHistory={workHistory} onOpenInfo={setInfoOpen} />
          {/* Right side: GitHub chart on top, StatsBar on bottom */}
          <div className="col-span-1 md:col-span-3 lg:col-span-2 flex flex-col w-full h-full">
            <GitHubContributionCard />
            <StatsBar />
          </div>
        </SpotlightGrid>
      </div>

      <MarqueeBand />

      <ProjectModal
        projects={projects}
        infoOpen={infoOpen}
        onClose={() => setInfoOpen(null)}
      />
    </>
  );
}
