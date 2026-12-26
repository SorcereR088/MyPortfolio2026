"use client";

import { useState } from "react";
import { CATEGORIES } from "@/lib/categories";
import { ProjectCard, type ProjectCardData } from "./ProjectCard";

export function WorkGrid({ projects }: { projects: ProjectCardData[] }) {
  // Only show pills that have at least one project
  const available = CATEGORIES.filter((c) =>
    projects.some((p) => p.category === c)
  );
  const tabs = ["All", ...available];
  const [active, setActive] = useState<string>("All");

  const visible =
    active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <>
      <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter projects">
        {tabs.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setActive(c)}
            aria-pressed={active === c}
            className={`rounded-full border px-3 py-1 text-body-4 font-medium transition-colors ${
              active === c
                ? "border-text-primary bg-text-primary text-background"
                : "border-outline text-text-primary hover:border-text-primary"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {visible.length > 0 ? (
        <div className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      ) : (
        <p className="mt-16 text-body-2 text-text-secondary">
          No projects here yet.
        </p>
      )}
    </>
  );
}