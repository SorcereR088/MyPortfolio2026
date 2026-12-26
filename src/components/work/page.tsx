import { getAllProjects } from "@/lib/projects";
import { WorkGrid } from "@/components/work/WorkGrid";

export const metadata = {
  title: "Work | Sachin",
  description: "Selected work across product design, web, and graphic design.",
};

export default function WorkPage() {
  // Pick only what the client needs. Never ship `password` to the browser.
  const projects = getAllProjects().map((p) => ({
    slug: p.slug,
    title: p.title,
    cover: p.cover,
    coverAlt: p.coverAlt,
    category: p.category,
    type: p.type,
    year: p.year,
  }));

  return (
    <main style={{ paddingBlock: "var(--space-3xl)" }}>
      <div
        className="mx-auto"
        style={{
          maxWidth: "var(--content-max-width)",
          paddingInline: "var(--content-padding)",
        }}
      >
        <h1
          className="font-extrabold tracking-tight text-text-primary"
          style={{
            fontSize: "clamp(2rem, 4vw + 1rem, var(--heading-h1-font-size))",
            lineHeight: 1.1,
          }}
        >
          My Works
        </h1>
        <p className="mt-3 text-body-3 text-text-secondary">
          Collection of selected works I&apos;m most proud of.
        </p>

        <WorkGrid projects={projects} />
      </div>
    </main>
  );
}