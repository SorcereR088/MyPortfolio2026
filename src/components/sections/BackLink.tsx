"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useLenis } from "lenis/react";

export function BackLink() {
  const router = useRouter();
  const lenis = useLenis();

  // Start each project at the top, cancelling any leftover smooth-scroll momentum
  useEffect(() => {
    if (window.location.hash) return; // keep links to a specific section working
    lenis?.scrollTo(0, { immediate: true, force: true });
    window.scrollTo(0, 0);
  }, [lenis]);

  return (
    <Link
      href="/work"
      onClick={(e) => {
        if (e.ctrlKey || e.metaKey || e.shiftKey) return;
        const nav = (window as { navigation?: { canGoBack: boolean } }).navigation;
        if (nav?.canGoBack) {
          e.preventDefault();
          router.back();
        }
      }}
      className="group pointer-events-auto inline-flex cursor-pointer items-center gap-2 rounded-full border border-outline bg-background/80 px-4 py-2 backdrop-blur-md text-body-3 font-medium text-text-secondary transition-colors hover:text-text-primary"
    >
      <span aria-hidden="true" className="transition-transform group-hover:-translate-x-1">
        &#8592;
      </span>
      Back
    </Link>
  );
}