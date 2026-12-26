"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import {
  gsap,
  EASE_IN_OUT,
  EASE_OUT,
  isCurtainCovering,
  prefersReducedMotion,
  registerCurtain,
  setCurtainCovering,
} from "@/lib/fx";

const LABELS: Record<string, string> = {
  "/": "Home",
  "/projects": "Projects",
  "/work": "Work",
  "/other": "Other",
  "/contact": "Contact",
};

/**
 * Teal curtain for route changes. Internal link clicks are intercepted: the
 * curtain rises over the old page, the router navigates, and
 * app/template.tsx calls revealRoute() once the new page has mounted.
 */
export default function PageTransition() {
  const router = useRouter();
  const rootRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const label = labelRef.current;
    if (!root || !label) return;

    let failsafe: number | undefined;

    const out = () => {
      if (!isCurtainCovering()) return;
      setCurtainCovering(false);
      window.clearTimeout(failsafe);
      gsap.killTweensOf([root, label]);
      gsap
        .timeline()
        .to(label, { yPercent: -100, opacity: 0, duration: 0.4, ease: "power3.in" })
        .to(root, { yPercent: -100, duration: 0.85, ease: EASE_IN_OUT }, 0.1)
        .set(root, { visibility: "hidden" });
    };
    const unregister = registerCurtain(out);

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const target = e.target as Element | null;
      const a = target instanceof Element ? target.closest("a") : null;
      if (!a || !a.getAttribute("href")) return;
      if (a.target === "_blank" || a.hasAttribute("download")) return;

      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (/\.[a-z0-9]+$/i.test(url.pathname)) return; // static files, not routes
      if (url.pathname === window.location.pathname) return; // same page / hash links
      if (prefersReducedMotion()) return;

      e.preventDefault();
      if (isCurtainCovering()) return;

      label.textContent = LABELS[url.pathname] ?? "Loading";
      setCurtainCovering(true);
      gsap.killTweensOf([root, label]);
      gsap
        .timeline({
          onComplete: () => {
            router.push(url.pathname + url.search + url.hash);
            // If the new route never mounts (error), never leave the screen covered.
            failsafe = window.setTimeout(out, 3000);
          },
        })
        .set(root, { visibility: "visible", y: 0, yPercent: 100 })
        .set(label, { yPercent: 100, opacity: 0 })
        .to(root, { yPercent: 0, duration: 0.65, ease: EASE_IN_OUT })
        .to(label, { yPercent: 0, opacity: 1, duration: 0.55, ease: EASE_OUT }, 0.3);
    };

    document.addEventListener("click", onClick, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      unregister();
      window.clearTimeout(failsafe);
    };
  }, [router]);

  return (
    <div ref={rootRef} className="route-curtain" aria-hidden="true">
      <div className="overflow-hidden">
        <span
          ref={labelRef}
          className="block font-display font-extrabold text-white tracking-tight leading-none text-[clamp(3rem,10vw,9rem)]"
        />
      </div>
      <span className="absolute left-6 bottom-6 md:left-10 md:bottom-10 text-[10px] md:text-xs font-bold tracking-[0.25em] uppercase text-white/70">
        Saurabh Chauhan
      </span>
      <span className="absolute right-6 bottom-6 md:right-10 md:bottom-10 text-[10px] md:text-xs font-bold tracking-[0.25em] uppercase text-white/70">
        Portfolio ©2026
      </span>
    </div>
  );
}
