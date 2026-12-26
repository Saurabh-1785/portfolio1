import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects",
  description: "AI products, search engines, distributed systems, Web3 and web apps built by Saurabh Chauhan.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
