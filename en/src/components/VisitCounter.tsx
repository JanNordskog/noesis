"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { pageShown } from "@/lib/visit";

/** Anonymous visit counting, see lib/visit. */
export function VisitCounter() {
  const pathname = usePathname();
  useEffect(() => {
    pageShown(window.location.pathname);
  }, [pathname]);
  return null;
}
