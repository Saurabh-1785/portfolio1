import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blogs & Articles",
  description: "Technical articles and tutorials by Saurabh Chauhan.",
  alternates: { canonical: "/other" },
};

export default function OtherLayout({ children }: { children: React.ReactNode }) {
  return children;
}
