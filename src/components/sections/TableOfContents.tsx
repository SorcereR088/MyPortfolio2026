"use client";

import { useEffect, useState } from "react";
import { useLenis } from "lenis/react";
import type { Heading } from "@/lib/toc";

const OFFSET = 112; // matches scroll-mt-28 on headings

export function TableOfContents({ items }: { items: Heading[] }) {
  const sections = items.filter((h) => h.level === 2);
  const [active, setActive] = useState(sections[0]?.id);
  const [visible, setVisible] = useState(false);
  const lenis = useLenis();

  useEffect(() => {
    const ids = items.filter((h) => h.level === 2).map((h) => h.id);
    const update = () => {
      // Show the rail once the first heading reaches the middle of the screen
      const first = document.getElementById(ids[0]);
      setVisible(
        !!first && first.getBoundingClientRect().top <= window.innerHeight * 0.5
      );

      let current = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.4) current = id;
      }
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;
      setActive(atBottom ? ids[ids.length - 1] : current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [items]);

  const handleClick = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (!el) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (lenis) {
      lenis.scrollTo(el, { offset: -OFFSET, duration: 1.2, immediate: reduce });
    } else {
      window.scrollTo({
        top: el.getBoundingClientRect().top + window.scrollY - OFFSET,
        behavior: reduce ? "auto" : "smooth",
      });
    }
    history.replaceState(null, "", `#${id}`);
  };

  if (sections.length === 0) return null;

  return (
    <>
      {/* Small screens: no hover, so use a native disclosure */}
      <details className="mb-10 rounded-2xl border border-outline px-4 py-3 lg:hidden">
        <summary className="cursor-pointer text-body-3 font-medium text-text-primary">
          On this page
        </summary>
        <ul className="mt-2">
          {sections.map((h) => (
            <li key={h.id}>
              <a
                href={`#${h.id}`}
                onClick={(e) => handleClick(e, h.id)}
                className="block py-2 text-body-3 text-text-secondary"
              >
                {h.text}
              </a>
            </li>
          ))}
        </ul>
      </details>

      {/* Desktop: lines that expand on hover or keyboard focus */}
      <nav
        aria-label="On this page"
        className={`group fixed left-3 top-1/2 z-[2147483647] hidden -translate-y-1/2 transition-all duration-500 ease-out motion-reduce:transition-none lg:block ${
          visible ? "visible translate-x-0 opacity-100" : "invisible -translate-x-3 opacity-0"
        }`}
      >
        <ul className="max-h-[80vh] overflow-y-auto rounded-2xl border border-transparent p-2 transition-[background-color,border-color,box-shadow] duration-300 group-hover:border-outline group-hover:bg-surface-alt group-hover:shadow-xl group-has-[:focus-visible]:border-outline group-has-[:focus-visible]:bg-surface-alt">
          {sections.map((h, i) => {
            const isActive = active === h.id;
            return (
              <li key={h.id}>
                <a
                  href={`#${h.id}`}
                  onClick={(e) => handleClick(e, h.id)}
                  aria-current={isActive ? "location" : undefined}
                  className={`flex items-center rounded-lg px-2 py-2 text-body-3 transition-colors ${
                    isActive
                      ? "text-text-primary"
                      : "text-text-secondary hover:text-text-primary"
                  }`}
                >
                  <span className="flex w-8 shrink-0">
                    <span
                      className={`h-0.5 rounded-full bg-current transition-all duration-300 ${
                        isActive ? "w-8" : "w-4 opacity-60"
                      }`}
                    />
                  </span>
                  <span className="flex max-w-0 gap-3 overflow-hidden whitespace-nowrap opacity-0 transition-all duration-300 group-hover:max-w-xs group-hover:pl-4 group-hover:opacity-100 group-has-[:focus-visible]:max-w-xs group-has-[:focus-visible]:pl-4 group-has-[:focus-visible]:opacity-100">
                    <span className="tabular-nums opacity-60">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="truncate">{h.text}</span>
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}