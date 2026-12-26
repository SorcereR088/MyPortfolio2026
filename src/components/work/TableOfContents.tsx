"use client";

import { useEffect, useState } from "react";
import { useLenis } from "lenis/react";
import type { Heading } from "@/lib/toc";

const OFFSET = 112; // matches scroll-mt-28 (28 x 4px) on headings

export function TableOfContents({ items }: { items: Heading[] }) {
  const sections = items.filter((h) => h.level === 2);
  const [active, setActive] = useState(sections[0]?.id);
  const [open, setOpen] = useState(false);
  const lenis = useLenis();

  // Highlight the section currently in view
  useEffect(() => {
    const els = sections
      .map((h) => document.getElementById(h.id))
      .filter((el): el is HTMLElement => !!el);

    if (els.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((e) => e.isIntersecting);
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-20% 0px -70% 0px" }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [items]);

  const handleClick = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    setActive(id);
    setOpen(false);

    if (lenis) {
      lenis.scrollTo(`#${id}`, { offset: -OFFSET, duration: 1.2 });
    } else {
      const el = document.getElementById(id);
      if (el) {
        window.scrollTo({
          top: el.getBoundingClientRect().top + window.scrollY - OFFSET,
          behavior: "smooth",
        });
      }
    }
    history.replaceState(null, "", `#${id}`);
  };

  if (sections.length === 0) return null;

  const activeText = sections.find((h) => h.id === active)?.text ?? "On this page";

  return (
    <>
      {/* Mobile dropdown */}
      <div className="mb-10 lg:hidden">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="toc-mobile-list"
          className="flex w-full items-center justify-between rounded-2xl border border-outline px-4 py-3 text-body-3 font-medium text-text-primary"
        >
          <span className="flex flex-col items-start gap-0.5">
            <span className="text-body-4 font-semibold uppercase tracking-widest text-text-secondary">
              On this page
            </span>
            <span>{activeText}</span>
          </span>
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
            className={`transition-transform ${open ? "rotate-180" : ""}`}
          >
            <path
              d="M3 6l5 5 5-5"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        {open && (
          <ul
            id="toc-mobile-list"
            className="mt-2 rounded-2xl border border-outline p-2"
          >
            {sections.map((h) => (
              <li key={h.id}>
                <a
                  href={`#${h.id}`}
                  onClick={(e) => handleClick(e, h.id)}
                  className={`block rounded-xl px-3 py-2 text-body-3 transition-colors ${
                    active === h.id
                      ? "text-primary font-medium"
                      : "text-text-secondary hover:text-text-primary"
                  }`}
                >
                  {h.text}
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Desktop sticky sidebar */}
      <aside className="hidden lg:block">
        <nav aria-label="On this page" className="sticky top-28">
          <p className="mb-4 text-body-4 font-semibold uppercase tracking-widest text-text-secondary">
            On this page
          </p>
          <ul className="border-l border-outline">
            {sections.map((h) => (
              <li key={h.id}>
                <a
                  href={`#${h.id}`}
                  onClick={(e) => handleClick(e, h.id)}
                  aria-current={active === h.id ? "location" : undefined}
                  className={`-ml-px block border-l-2 py-1.5 pl-4 text-body-3 transition-colors ${
                    active === h.id
                      ? "border-primary text-primary font-medium"
                      : "border-transparent text-text-secondary hover:text-text-primary"
                  }`}
                >
                  {h.text}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </aside>
    </>
  );
}