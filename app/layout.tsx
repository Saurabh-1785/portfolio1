import type { Metadata } from "next";
import { Inter, Bricolage_Grotesque } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Preloader from "@/components/fx/Preloader";
import Cursor from "@/components/fx/Cursor";
import PageTransition from "@/components/fx/PageTransition";
import FxRoot from "@/components/fx/FxRoot";
import { SITE } from "@/lib/site";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-bricolage",
});

const description =
  "Saurabh Chauhan is a full-stack developer at NIT Hamirpur building AI products, distributed systems and web apps, and contributing to open source.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `${SITE.name} | Full-Stack Developer`, template: `%s | ${SITE.name}` },
  description,
  authors: [{ name: SITE.name, url: SITE.url }],
  icons: { icon: "/favicon.png" },
  openGraph: { type: "website", siteName: SITE.name, images: ["/Saurabh-640.webp"] },
  twitter: { card: "summary", creator: "@master_Saurabh_" },
};

// Runs before first paint:
// - restores the saved theme
// - `intro-skip`: preloader already seen this session, or reduced motion
// - `fx-pending`: hides <main> until entrance animations have set their
//   start state (lifted by FxRoot; 4s failsafe in case JS never runs)
const headScript = `(function(){var d=document.documentElement;try{var t=localStorage.getItem('theme');d.setAttribute('data-theme',t||'dark')}catch(e){}
var rm=false;try{rm=window.matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){}
var seen=false;try{seen=sessionStorage.getItem('intro-seen')==='1'}catch(e){}
if(rm||seen){d.classList.add('intro-skip')}
if(!rm){d.classList.add('fx-pending');setTimeout(function(){d.classList.remove('fx-pending')},4000)}})()`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-theme="dark" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: headScript }} />
      </head>
      <body className={`${inter.variable} ${bricolage.variable} bg-page text-foreground font-sans leading-relaxed`}>
        <Preloader />
        <Header />
        <main className="mt-8 md:mt-20 min-h-[calc(100vh-80px)] pb-10">
          <div className="max-w-[1280px] mx-auto px-4 md:px-6">{children}</div>
        </main>
        <Footer />
        <div className="fx-grain" aria-hidden="true" />
        <PageTransition />
        <Cursor />
        <FxRoot />
      </body>
    </html>
  );
}
