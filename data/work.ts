export interface WorkItem {
  title: string;
  role: string;
  description: string;
  duration: string;
  tags: string[];
  links?: { label: string; href: string }[];
  /** Also listed in the home page's Work card. */
  featured?: boolean;
}

export const EXPERIENCE: WorkItem[] = [
  {
    title: "Google Developer Groups on Campus - NIT Hamirpur",
    role: "Web Development Lead",
    description:
      "Leading the development and maintenance of the chapter's websites: delegating technical tasks and overseeing new features, bug fixes and updates. Also organizing technical workshops, hackathons and community meetups that have reached 800+ students, bridging the gap between academic learning and industry standards.",
    duration: "2024 - Present",
    tags: ["Leadership", "Web Dev", "Technical Events"],
    links: [{ label: "GDG on Campus website", href: "https://gdg.nith.ac.in/" }],
    featured: true,
  },
  {
    title: "National Institute of Technology Tiruchirappalli",
    role: "Research Intern",
    description:
      "Summer research internship (online) in the Department of Computer Science and Engineering, under the guidance of Dr. S. Usha Kiruthika. Topic: “Claim-Level Hallucination Detection in RAG Systems: A Matching-Based Verification Module”, which looks at checking a retrieval-augmented model's answer one claim at a time instead of judging it as a whole.",
    duration: "May - Jul 2026",
    tags: ["Research", "RAG", "Hallucination Detection"],
    links: [
      {
        label: "Internship certificate",
        href: "https://drive.google.com/file/d/1Pyx2zftayxxMGzBJj--t8zaDVMNnX7sH/view?usp=sharing",
      },
    ],
    featured: true,
  },
  {
    title: "Live Sites",
    role: "Web Developer",
    description:
      "Event and community websites I helped build, all online now. TEDxNIT Hamirpur: the official 2026 event site, designed and developed while on its core team (until Nov 2026). GDG on Campus: the chapter's official site, including the events timeline, light and dark themes, and hosting on the college server. PeakHacks: the chapter's hackathon site, an interactive 3D world where I worked on the campus scenery, touch controls and faster loading.",
    duration: "2025 - Present",
    tags: ["Web Dev", "Responsive Design", "Three.js"],
    links: [
      { label: "TEDxNIT Hamirpur", href: "https://tedx-website-self.vercel.app/" },
      { label: "GDG on Campus", href: "https://gdg.nith.ac.in/" },
      { label: "PeakHacks", href: "https://gdg.nith.ac.in/peakhacks" },
    ],
  },
  {
    title: "Google Student Ambassador",
    role: "Student Ambassador",
    description:
      "Represented Google technologies on campus, bridging the gap between developers and students. Organised peer-to-peer workshops, tech talks, and hackathons to build a vibrant developer community and help students grow their skill sets using Google Developer resources.",
    duration: "2026 - Nov 2026",
    tags: ["Community", "Google", "Advocacy"],
  },
];
