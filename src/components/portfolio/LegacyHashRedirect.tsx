"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { getProjects } from "@/lib/portfolio-content";
import { resolveLegacyHash } from "@/lib/portfolio-routes";

const slugs = getProjects().map(({ slug }) => slug);

export default function LegacyHashRedirect() {
  const router = useRouter();

  useEffect(() => {
    function redirect() {
      const destination = resolveLegacyHash(window.location.hash, slugs);
      if (destination) router.replace(destination);
    }
    redirect();
    window.addEventListener("hashchange", redirect);
    return () => window.removeEventListener("hashchange", redirect);
  }, [router]);

  return null;
}
