export const CATEGORIES = ["AI", "Systems", "Web3", "Web"] as const;
export type Category = (typeof CATEGORIES)[number];

export interface Project {
  name: string;
  tagline: string;
  /** "Month Year"; sets the order of projects that aren't pinned. */
  date: string;
  /** Pinned projects come first, in the order below, and fill the home page. */
  pinned?: boolean;
  team?: boolean;
  category: Category;
  summary: string;
  description: string;
  tech: string[];
  status: "Live" | "Completed" | "Prototype";
  github: string;
  demo?: string;
}

const PROJECT_LIST: Project[] = [
  {
    name: "PahunchaDo",
    tagline: "Failed-Delivery Rescue Agent",
    date: "Dec 2026",
    pinned: true,
    category: "AI",
    summary: "Multilingual chat agent that rescues failed cash-on-delivery parcels in English, Hinglish, Hindi and Tamil.",
    description: `Problem:
When a cash-on-delivery parcel can't be delivered, someone has to reach the customer, agree on a fix and update the courier's system before the parcel is sent back.

Solution:
PahunchaDo writes to the customer in English, Hinglish, Hindi or Tamil and settles on a new slot, a corrected address, online payment or a return. After the customer says "yes", it books the result exactly once: every retry reuses the same idempotency key, even when the courier's reply is lost.

The language model only sees masked text and only returns labels, so rules decide what happens next. A delivery desk can follow every chat live, read its timeline and take over. The public demo uses simulated customers.`,
    tech: ["TypeScript", "Fastify", "PostgreSQL", "React", "Sarvam AI"],
    status: "Live",
    github: "https://github.com/Saurabh-1785/PahunchaDo",
    demo: "https://p01--ndr-rescue--jfqhpcd2kswp.code.run/",
  },
  {
    name: "Validra",
    tagline: "AI Product Engineering Platform",
    date: "May 2026",
    pinned: true,
    category: "AI",
    summary: "Turns raw user feedback into BRDs, PRDs, user stories and Jira-ready tasks, with a human review gate.",
    description: `Problem:
Product feedback arrives from many places and in no fixed shape. Teams read, group and rewrite it by hand before engineers can act on it, so useful signals get lost and work starts late.

Solution:
Validra embeds each piece of feedback with Gemini, clusters similar items in PostgreSQL with pgvector, and drafts a BRD, PRD, user stories and technical tasks for each cluster. A LangGraph workflow runs the steps, checks every model answer against a schema and its cited feedback, and pauses for a person to approve, revise or reject.

Only approved work is published to Jira, and publishing is idempotent, so a retry never creates a duplicate ticket.`,
    tech: ["TypeScript", "Next.js", "Express", "LangGraph", "Gemini", "pgvector"],
    status: "Live",
    github: "https://github.com/Saurabh-1785/validra",
    demo: "https://validra-theta.vercel.app",
  },
  {
    name: "GoSearch",
    tagline: "AI-Powered Hybrid Search Engine",
    date: "June 2026",
    pinned: true,
    category: "AI",
    summary: "Search engine built from scratch in Go, now with AI search that blends BM25 and Gemini embeddings.",
    description: `Problem:
Keyword search is fast and precise but misses pages that say the same thing in different words. Semantic search finds those pages but can overlook exact terms.

Solution:
GoSearch crawls websites and offers both. Classic search runs on a Go engine written from scratch: concurrent crawler, compressed inverted index, BM25 ranking and an LRU cache.

Search with AI calls a Python FastAPI service that gets BM25 candidates over gRPC, searches Gemini embeddings in pgvector at the same time, and merges both rankings with Reciprocal Rank Fusion. If the AI side is unavailable, it falls back to BM25 results. The full stack runs with Docker Compose.`,
    tech: ["Go", "Python", "FastAPI", "gRPC", "Gemini", "pgvector", "React"],
    status: "Completed",
    github: "https://github.com/Saurabh-1785/go-search",
  },
  {
    name: "BlindFill",
    tagline: "Private AI Form Filler",
    date: "Dec 2026",
    team: true,
    category: "AI",
    summary: "Fills Google Forms from your saved profile without the AI ever seeing your details.",
    description: `Problem:
Placement drives, internships and hackathons keep asking for the same details in Google Forms. Letting an AI fill them normally means handing it your personal data.

Solution:
BlindFill seals your profile inside a trusted execution environment on the Terminal 3 testnet. Claude only sees the form's questions and the names of your fields, and works out which goes where. You review the match, then a Rust contract inside the enclave submits the real values.

Forms that need a Google sign-in or a file upload get a prefilled link instead.`,
    tech: ["TypeScript", "Rust", "React", "Express", "Claude", "TEE"],
    status: "Live",
    github: "https://github.com/Hridanshu4004/blindfill",
    demo: "https://blindfill-dun.vercel.app",
  },
  {
    name: "Quillit",
    tagline: "Family Guardian Wallet",
    date: "Nov 2026",
    category: "Web3",
    summary: "Family smart wallet where trusted payments settle at once and unusual ones wait for a guardian.",
    description: `Problem:
A normal crypto wallet treats every payment the same, so one mistake or one stolen key can empty it.

Solution:
Quillit is a smart-contract wallet for families. Payments to trusted payees within the limits settle immediately. Unknown or over-limit payments wait in a queue for guardian approval and a timelock, and any guardian can cancel them.

A Sentinel service applies fixed risk rules and can put a queued transfer on hold. Children get a separate wallet with a capped allowance that expires and can be revoked.`,
    tech: ["Solidity", "Hardhat", "TypeScript", "Node.js", "Docker"],
    status: "Prototype",
    github: "https://github.com/Saurabh-1785/quill-it",
  },
  {
    name: "React-It",
    tagline: "Zero-Float Cross-Chain Wallet",
    date: "Nov 2026",
    category: "Web3",
    summary: "Keeps your balance earning yield on one chain and pays merchants on another the moment they ask.",
    description: `Problem:
Money kept ready for spending earns nothing, and money that earns yield usually sits on another chain when a payment is due.

Solution:
React-It keeps the whole balance in an ERC-4626 savings vault on Unichain Sepolia and holds no spending float on Base Sepolia. When a merchant requests a payment, a reactive smart contract sees the event, has a liquidity pool pay the merchant straight away, and settles the debt from the vault.

Built for the Reactive Omni Buildathon.`,
    tech: ["Solidity", "Foundry", "ERC-4626", "Reactive Omni"],
    status: "Prototype",
    github: "https://github.com/Saurabh-1785/react-it",
  },
  {
    name: "Mollet",
    tagline: "Hint Wallet for Learning to Code",
    date: "Nov 2026",
    category: "AI",
    summary: "Coding mentor that sells hints from a small weekly wallet, so students think before they ask.",
    description: `Problem:
AI assistants hand beginners the full answer, which skips the part where they learn.

Solution:
Mollet gives the smallest useful hint first. Help comes in five steps, from naming the concept to walking through only the hardest part, and each step costs more from a small weekly wallet. Prices follow what the AI models really cost, and the gateway itself refuses hints once the wallet is empty.

Running the hidden tests is always free, and pass or fail comes from real code execution. Built for MozFest's Developers Wilding: Online on Mozilla.ai's Otari gateway, using only open-weight models.`,
    tech: ["Python", "FastAPI", "SQLite", "MCP", "Otari"],
    status: "Prototype",
    github: "https://github.com/Saurabh-1785/Mollet",
  },
  {
    name: "Expensy",
    tagline: "Shared Expense Ledger",
    date: "Oct 2026",
    category: "Systems",
    summary: "Go microservices that turn bank and UPI messages into a shared, double-entry expense ledger.",
    description: `Problem:
Flatmates track shared costs in chats and spreadsheets, even though every payment already produces a bank SMS or e-mail.

Solution:
Expensy reads bank SMS, alert e-mails and CSV statements, removes duplicates and lets a group split any transaction. Each group has a double-entry ledger, so balances can be proven correct, and a minimal settlement plan comes with UPI payment links.

It runs as four Go services behind a gateway, connected through NATS JetStream with a transactional outbox and idempotent consumers. A nightly job re-checks every ledger rule from the raw entries.`,
    tech: ["Go", "PostgreSQL", "NATS JetStream", "Microservices", "Docker"],
    status: "Completed",
    github: "https://github.com/Saurabh-1785/expensy",
  },
  {
    name: "FlareForge",
    tagline: "Continuity Vault for Crypto Estates",
    date: "Aug 2026",
    category: "Web3",
    summary: "Private, non-custodial inheritance plans for XRP, BTC and DOGE holders, built on Flare.",
    description: `Problem:
If a crypto holder dies or disappears, their funds are usually lost. Putting an inheritance plan on a public chain would reveal who gets what.

Solution:
FlareForge's Continuity Vault keeps the plan private inside an enclave. A missed check-in alone never releases funds: independent confirmation is needed too, and then a public dispute window opens. If nobody stops it, the funds go out in stages to beneficiaries who stay unknown on-chain until then.

The owner can halt the process with guardian keys, even after the first release.`,
    tech: ["Solidity", "Go", "Next.js", "Foundry", "Flare", "TEE"],
    status: "Prototype",
    github: "https://github.com/Saurabh-1785/flareForge",
    demo: "https://flare-forge.vercel.app",
  },
  {
    name: "Arbiter",
    tagline: "Runtime Verifier for Multi-Agent AI",
    date: "July 2026",
    category: "Systems",
    summary: "A seatbelt for multi-agent AI: stops agents from acting on stale or duplicated decisions.",
    description: `Problem:
When several AI agents work together, two can grab the same task, a handoff can go missing, or one can repeat finished work. These coordination bugs hide across every channel the agents use.

Solution:
Arbiter watches agent events across simulated transports and gives each a causal timestamp from a hybrid logical clock. It checks them against an explicit state machine, blocks violations with leases and fencing tokens before they reach a real resource, and revokes the misbehaving agent's access.

A dependency graph with cycle detection finds problems nobody wrote a rule for, and a live dashboard shows it all.`,
    tech: ["Python", "Distributed Systems", "WebSockets", "React"],
    status: "Prototype",
    github: "https://github.com/Saurabh-1785/arbiter",
  },
  {
    name: "TaskPulse",
    tagline: "AI Task Tracker for Teams",
    date: "May 2026",
    team: true,
    category: "AI",
    summary: "Finds tasks in WhatsApp groups, Slack, Gmail and meetings and puts them on one dashboard.",
    description: `Problem:
In small teams and agencies, tasks are scattered across chats, e-mails and meetings, so some are forgotten and founders can't see what is blocked.

Solution:
TaskPulse connects to WhatsApp groups, Slack, Gmail, Google Calendar and Fathom meeting notes, and uses Gemini to spot tasks with their owner, deadline and priority. Founders and employees each get their own dashboard, and a client command center shows the health of every account.

I built the WhatsApp integration and worked on the meeting integrations and dashboards.`,
    tech: ["Next.js", "TypeScript", "Gemini", "Supabase", "Baileys"],
    status: "Live",
    github: "https://github.com/bhavya-jpg/taskpulse",
    demo: "https://taskpulse-ruddy.vercel.app",
  },
  {
    name: "GoCrawl",
    tagline: "High-Performance Web Crawler",
    date: "June 2026",
    category: "Systems",
    summary: "Concurrent web crawler in Go that fetches pages in parallel and never visits one twice.",
    description: `Problem:
Crawling the web at high throughput can be slow and inefficient when implemented sequentially, leading to long runtimes, missed links, and duplicate visits.

Solution:
GoCrawl is a high-performance, concurrent web crawler written in Go that uses Goroutines and Channels for parallel fetching, efficient URL deduplication, and configurable traversal limits to maximize throughput while avoiding duplicates.`,
    tech: ["Go", "Goroutines", "Channels"],
    status: "Completed",
    github: "https://github.com/Saurabh-1785/gocrawl",
  },
  {
    name: "CryptX",
    tagline: "Parallel File Encryption Engine",
    date: "June 2026",
    category: "Systems",
    summary: "C++ engine that encrypts whole directory trees with parallel POSIX processes.",
    description: `Problem:
Encrypting large directory trees sequentially is slow and resource-inefficient, which hinders backups and secure transfers for large datasets.

Solution:
CryptX is a parallel file encryption engine in C++ that leverages POSIX process-based concurrency to encrypt files concurrently across directories, improving throughput and enabling secure, scalable encryption with robust error handling.`,
    tech: ["C++", "POSIX", "Concurrency"],
    status: "Prototype",
    github: "https://github.com/Saurabh-1785/cryptx",
  },
  {
    name: "GoLink",
    tagline: "Distributed URL Shortener",
    date: "May 2026",
    category: "Systems",
    summary: "URL shortener built for heavy traffic, with in-memory caching and custom ID generation.",
    description: `Problem:
Scaling a URL shortener to handle millions of redirects per second requires low-latency resolution, high availability, and efficient storage. Traditional relational database lookups become bottlenecks under heavy load.

Solution:
A highly scalable, distributed URL shortener built to handle massive traffic. Features a globally distributed database layer, high-performance in-memory caching, unique ID generation using a custom epoch-based generator, and robust redirection logic with integrated analytics.`,
    tech: ["Go", "Redis", "PostgreSQL", "Docker"],
    status: "Completed",
    github: "https://github.com/Saurabh-1785/golink",
  },
  {
    name: "Zenith",
    tagline: "Automated Task Allocator",
    date: "March 2026",
    category: "Web",
    summary: "Matches tasks to engineers by skills, availability and priority.",
    description: `Problem:
Manually assigning tasks to engineers is time-consuming and often inefficient.

Solution:
Zenith automates task allocation by intelligently matching tasks with the most suitable resources based on skills, availability, and priority.`,
    tech: ["Next.js", "Express.js", "MySQL"],
    status: "Completed",
    github: "https://github.com/Saurabh-1785/zenith",
  },
  {
    name: "RBAC",
    tagline: "Role-Based Access Control",
    date: "March 2026",
    category: "Web",
    summary: "Authentication and role-based permissions for web applications.",
    description: `A Role-Based Access Control (RBAC) system designed to manage and enforce secure authentication and authorization across applications.`,
    tech: ["JWT", "bcrypt", "Express.js"],
    status: "Completed",
    github: "https://github.com/Saurabh-1785/RBAC",
  },
  {
    name: "GeoFinder",
    tagline: "WebGIS Spatial Query Platform",
    date: "Feb 2026",
    category: "Web",
    summary: "Finds nearby hospitals, restaurants and more on a live map.",
    description: `Problem:
Finding nearby resources like hospitals or restaurants in real-time can be inefficient.

Solution:
GeoFinder addresses this by offering a WebGIS-based platform that integrates geolocation, geocoding, and real-time spatial queries.`,
    tech: ["Leaflet", "Axios", "OpenStreetMap API"],
    status: "Completed",
    github: "https://github.com/Saurabh-1785/GeoFinder",
    demo: "https://geofinder-5j69.onrender.com/",
  },
  {
    name: "CodeSync",
    tagline: "Real-Time Collaborative Editor",
    date: "Jan 2026",
    category: "Web",
    summary: "Shared code editor with live cursors and conflict-free editing.",
    description: `Problem:
Traditional code collaboration relies on version control systems that are not truly real-time.

Solution:
CodeSync provides a real-time collaborative coding environment where multiple developers can edit code simultaneously with instant synchronization features like live cursors and conflict-free editing.`,
    tech: ["Next.js", "CodeMirror", "Yjs", "WebSockets"],
    status: "Completed",
    github: "https://github.com/Saurabh-1785/CodeSync",
    demo: "https://code-sync-iv3p.vercel.app/",
  },
  {
    name: "VeriJS",
    tagline: "Static Analysis Tool",
    date: "Jan 2026",
    category: "Web",
    summary: "Finds bugs in JavaScript by reading its syntax tree, without running the code.",
    description: `Problem:
Identifying bugs and code issues in JavaScript often relies on executing the code or manual reviews.

Solution:
VeriJS provides a lightweight static analysis tool that detects issues without running the code by parsing code into an Abstract Syntax Tree (AST).`,
    tech: ["Babel", "Monaco Editor", "JavaScript"],
    status: "Completed",
    github: "https://github.com/Saurabh-1785/VeriJS",
    demo: "https://veri-js-lake.vercel.app/",
  },
  {
    name: "TEDxNIT Hamirpur",
    tagline: "Official Event Website",
    date: "Dec 2025",
    category: "Web",
    summary: "The official TEDx NIT Hamirpur 2026 website for its events, speakers and initiatives.",
    description: `The official TEDx NIT Hamirpur 2026 website, designed and developed to represent the organization’s digital presence. Built with a modern, responsive interface, it delivers a seamless user experience across devices while showcasing events, speakers, and initiatives.`,
    tech: ["Next.js", "Tailwind", "Animations"],
    status: "Completed",
    github: "https://github.com/Saurabh-1785/tedx-website",
    demo: "https://tedx-website-self.vercel.app/",
  },
  {
    name: "PathBound",
    tagline: "Blockchain Path Payments",
    date: "Dec 2025",
    category: "Web3",
    summary: "Currency exchange with a minimum rate and time window that you set yourself.",
    description: `Problem:
Traditional currency exchange and remittance systems expose users to unpredictable exchange rates and hidden fees.

Solution:
PathBound addresses this by enabling rate-protected exchange intents using blockchain-based path payments. Users can define a minimum acceptable exchange rate and a valid time window for execution, ensuring better control and predictability.`,
    tech: ["Node.js", "React", "Stellar"],
    status: "Completed",
    github: "https://github.com/Saurabh-1785/PathBound",
    demo: "https://pathbound.vercel.app/",
  },
  {
    name: "ECI-Secure Vote",
    tagline: "Blockchain Remote Voting",
    date: "Oct 2025",
    category: "Web3",
    summary: "Remote voting platform secured with cryptography and blockchain verification.",
    description: `Problem:
Traditional voting systems limit accessibility and raise concerns around security and coercion.

Solution:
ECI Secure Vote provides a secure remote voting platform powered by advanced cryptography, AI-based security, and blockchain verification.`,
    tech: ["React", "MongoDB", "Node.js"],
    status: "Completed",
    github: "https://github.com/Saurabh-1785/Online-Voting-System",
  },
  {
    name: "ResumeFlow",
    tagline: "AI Resume Generator",
    date: "Sept 2025",
    category: "AI",
    summary: "Turns your details into an ATS-friendly LaTeX resume with instant preview.",
    description: `An AI-powered CV generator that converts user input into a polished, ATS-optimized resume with professional formatting. It leverages real-time LaTeX compilation to provide instant preview and high-quality PDF output.`,
    tech: ["React", "Node.js", "LaTeX", "Gemini"],
    status: "Completed",
    github: "https://github.com/Saurabh-1785/ResumeFlow",
    demo: "https://resume-flow-project.vercel.app/",
  },
  {
    name: "Interactive Tip Calculator",
    tagline: "Bill Splitter",
    date: "Jul 2025",
    category: "Web",
    summary: "Works out the tip and each person's share of the bill.",
    description: "A platform to calculate Tip amount and its distribution among every individual.",
    tech: ["HTML", "CSS", "JavaScript"],
    status: "Completed",
    github: "https://github.com/Saurabh-1785/interactive-tip-calculator",
    demo: "https://saurabh-1785.github.io/interactive-tip-calculator/",
  },
];

const MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];

const toMonthIndex = (date: string) => {
  const [month, year] = date.toLowerCase().split(" ");
  return Number(year) * 12 + MONTHS.indexOf(month.slice(0, 3));
};

export const PINNED_PROJECTS = PROJECT_LIST.filter((p) => p.pinned);

/** Pinned first in list order, then newest first. */
export const PROJECTS: Project[] = [
  ...PINNED_PROJECTS,
  ...PROJECT_LIST.filter((p) => !p.pinned).sort((a, b) => toMonthIndex(b.date) - toMonthIndex(a.date)),
];
