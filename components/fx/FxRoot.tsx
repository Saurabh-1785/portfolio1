"use client";

import { useEffect, useLayoutEffect } from "react";
import { usePathname } from "next/navigation";
import { ScrollTrigger } from "@/lib/fx";

/**
 * Mounted last in <body>, so its layout effect runs after every page's
 * entrance timelines have set their start states: only then is the
 * first-paint guard (`fx-pending`, added by the head script) lifted.
 */
export default function FxRoot() {
  const pathname = usePathname();

  useLayoutEffect(() => {
    document.documentElement.classList.remove("fx-pending");
  }, []);

  useEffect(() => {
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 400);
    document.fonts?.ready.then(() => ScrollTrigger.refresh()).catch(() => {});
    return () => window.clearTimeout(id);
  }, [pathname]);

  return null;
}
