import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Work",
  description: "Saurabh Chauhan's roles, research internship and open source contributions.",
  alternates: { canonical: "/work" },
};

export default function WorkLayout({ children }: { children: React.ReactNode }) {
  return children;
}
