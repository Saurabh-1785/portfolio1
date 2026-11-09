"use client";

import { useLayoutEffect } from "react";
import { revealRoute } from "@/lib/fx";

/**
 * Templates remount on every navigation, so this is the moment the new
 * route's content is in the DOM: lift the route curtain (if one is down).
 */
export default function Template({ children }: { children: React.ReactNode }) {
  useLayoutEffect(() => {
    revealRoute();
  }, []);
  return <>{children}</>;
}
