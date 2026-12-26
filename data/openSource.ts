import type { PullRequest } from "@/lib/github";

export interface OpenSourceItem {
  name: string;
  org: string;
  role: string;
  description: string;
  tech: string[];
  /** owner/name of a repo whose pull requests are listed live. */
  repo?: string;
  links: { label: string; href: string }[];
}

const pullsBy = (repo: string) => `https://github.com/${repo}/pulls?q=is%3Apr+author%3ASaurabh-1785`;

export const OPEN_SOURCE: OpenSourceItem[] = [
  {
    name: "GreedyBear",
    org: "The Honeynet Project",
    role: "Contributor",
    description:
      "Threat intelligence platform that turns honeypot attack data into feeds. My fixes cover feed filtering and tag matching, sensor selection, domain enrichment and password validation, each reviewed by the maintainers.",
    tech: ["Python", "Django", "Threat Intel"],
    repo: "GreedyBear-Project/GreedyBear",
    links: [
      { label: "My pull requests", href: pullsBy("GreedyBear-Project/GreedyBear") },
      { label: "Project", href: "https://greedybear-project.github.io/" },
    ],
  },
  {
    name: "Keploy",
    org: "Keploy",
    role: "Contributor",
    description:
      "Open-source platform for API, integration and end-to-end testing. My pull request makes the Postman importer accept requests written as plain URL strings.",
    tech: ["Go", "API Testing", "Postman"],
    repo: "keploy/keploy",
    links: [
      { label: "My pull requests", href: pullsBy("keploy/keploy") },
      { label: "Project", href: "https://keploy.io" },
    ],
  },
  {
    name: "NIT Hamirpur website",
    org: "National Institute of Technology Hamirpur",
    role: "Developer",
    description:
      "Built features for the Academic and Administration sections of the institute's official website, from the bilingual admin forms to the API and public pages. Awarded a Technical Contribution Certificate.",
    tech: ["Next.js", "TypeScript", "Express"],
    links: [
      { label: "nith.ac.in", href: "https://nith.ac.in" },
      { label: "Frontend", href: "https://github.com/Saurabh-1785/nith-main-frontend" },
      { label: "Backend", href: "https://github.com/Saurabh-1785/nith-backend" },
      { label: "Admin", href: "https://github.com/Saurabh-1785/nith-admin-frontend" },
    ],
  },
  {
    name: "GDG on Campus websites",
    org: "Google Developer Groups on Campus, NIT Hamirpur",
    role: "Web Development Lead",
    description:
      "Work on the chapter's main website, including the redesigned events timeline and event data, and on the 3D site for its hackathon, PeakHacks.",
    tech: ["Next.js", "React", "Events"],
    links: [
      { label: "GDG website", href: "https://gdg.nith.ac.in/" },
      { label: "PeakHacks", href: "https://gdg.nith.ac.in/peakhacks" },
      { label: "Website code", href: "https://github.com/Prashant-thakur77/gdg" },
      { label: "PeakHacks code", href: "https://github.com/GDSC-NITH/gdg-hackathon" },
    ],
  },
];

export const TRACKED_REPOS = OPEN_SOURCE.flatMap((item) => (item.repo ? [item.repo] : []));

/** Snapshot from 2026-12-26, replaced by live data when GitHub answers. */
export const PULLS_FALLBACK: PullRequest[] = [
  { repo: "GreedyBear-Project/GreedyBear", number: 1966, title: "Unify password validation across registration, reset and change", state: "merged" },
  { repo: "GreedyBear-Project/GreedyBear", number: 1908, title: "fix(enrichment): lowercase domain queries. Closes #1872", state: "merged" },
  { repo: "GreedyBear-Project/GreedyBear", number: 1881, title: "Match feed tag key and value on the same tag. Closes #1880", state: "merged" },
  { repo: "GreedyBear-Project/GreedyBear", number: 1843, title: "Exclude IOCs of inactive honeypots from the ASN feed. Closes #1794", state: "merged" },
  { repo: "GreedyBear-Project/GreedyBear", number: 1808, title: "Fix 500 on feeds for end_date=9999-12-31 and large max_age. Closes #1787", state: "merged" },
  { repo: "GreedyBear-Project/GreedyBear", number: 1772, title: "Only use internal sensors in SensorRepository. Closes #1766", state: "merged" },
  { repo: "keploy/keploy", number: 5572, title: "fix(import): accept Postman URL strings as GET requests. Closes #5571", state: "open" },
];
