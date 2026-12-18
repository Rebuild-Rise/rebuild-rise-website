"use client";

import { useEffect } from "react";

// A link from a homepage pillar should open the corresponding brief.
export function BriefLinks() {
  useEffect(() => {
    const reveal = () => {
      const brief = document.getElementById(location.hash.slice(1));
      if (brief instanceof HTMLDetailsElement && brief.matches(".rr-working-folio")) {
        brief.open = true;
        brief.scrollIntoView({ block: "start" });
      }
    };
    reveal();
    window.addEventListener("hashchange", reveal);
    return () => window.removeEventListener("hashchange", reveal);
  }, []);
  return null;
}
