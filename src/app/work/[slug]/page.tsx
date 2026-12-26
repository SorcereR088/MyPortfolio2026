import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import rehypeSlug from "rehype-slug";
import { getAllProjects, getProject } from "@/lib/projects";
import { getHeadings } from "@/lib/toc";
import { mdxComponents } from "@/components/mdx/mdx-components";
import { TableOfContents } from "@/components/sections/TableOfContents";

type Params = { slug: string };

const container = {
  maxWidth: "var(--content-max-width)",
  paddingInline: "var(--content-padding)",
};

const prose = [
  "text-body-2 leading-[1.75] text-text-secondary break-words",
  "[&_h2]:mt-20 [&_h2]:mb-5 [&_h2]:text-3xl [&_h2]:font-bold [&_h2]:leading-tight [&_h2]:tracking-tight [&_h2]:text-text-primary [&_h2]:text-balance",
  "[&_h2:first-child]:mt-0",
  "[&_h3]:mt-10 [&_h3]:mb-3 [&_h3]:text-xl [&_h3]:font-semibold [&_h3]:text-text-primary",
  "[&_p]:my-5 [&_p]:text-pretty [&_ul]:my-5 [&_ol]:my-5 [&_li]:my-2",
  "[&_strong]:font-semibold [&_strong]:text-text-primary",
].join(" ");

export function generateStaticParams() {
  return getAllProjects().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const result = getProject(slug);
  if (!result) return {};
  const { meta } = result;

  return {
    title: `${meta.title} | Sachin`,
    description: meta.description ?? meta.summary,
    openGraph: {
      title: meta.title,
      description: meta.description ?? meta.summary,
      images: meta.hero ? [meta.hero] : [],
    },
  };
}

export default async function CaseStudyPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const result = getProject(slug);
  if (!result) notFound();

  const { meta: project, content } = result;
  const headings = getHeadings(content);
  const tags = project.tags ?? [];
  const metrics = project.metrics ?? [];

  const meta = [
    { term: "Client", value: project.client },
    { term: "Role", value: project.role },
    { term: "Team", value: project.team },
    { term: "Duration", value: project.duration },
    { term: "Year", value: project.year },
    { term: "Platforms", value: project.platforms?.join(", ") },
    { term: "Tools", value: project.tools?.join(", ") },
  ].filter((m) => m.value);

  const links = [
    { label: "Live site", href: project.links?.live },
    { label: "Prototype", href: project.links?.prototype },
    { label: "Figma file", href: project.links?.figma },
    { label: "Case study PDF", href: project.links?.caseStudyPdf },
  ].filter((l) => l.href);

  return (
    <>
      <header className="mx-auto pt-8 pb-16 md:pt-12 md:pb-24" style={container}>
        <Link
          href="/work"
          className="group mb-10 inline-flex items-center gap-2 text-body-3 font-medium text-text-secondary transition-colors hover:text-text-primary"
        >
          <span aria-hidden="true" className="transition-transform group-hover:-translate-x-1">
            &#8592;
          </span>
          Back to work
        </Link>

        {tags.length > 0 && (
          <ul className="mb-6 flex flex-wrap gap-2">
            {tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full bg-secondary px-3 py-1 text-body-4 font-medium text-on-secondary"
              >
                {tag}
              </li>
            ))}
          </ul>
        )}

        <h1
          className="max-w-4xl font-extrabold tracking-tight text-balance text-text-primary"
          style={{
            fontSize: "clamp(2.25rem, 4vw + 1rem, var(--heading-h1-font-size))",
            lineHeight: 1.05,
          }}
        >
          {project.title}
        </h1>

        <p className="mt-6 max-w-2xl text-body-1 leading-relaxed text-pretty text-text-secondary">
          {project.summary}
        </p>

        <dl className="mt-12 grid grid-cols-2 gap-x-8 gap-y-8 border-t border-outline pt-8 sm:grid-cols-3 lg:grid-cols-4">
          {meta.map(({ term, value }) => (
            <div key={term}>
              <dt className="text-body-4 text-text-secondary">{term}</dt>
              <dd className="mt-1.5 text-body-3 font-medium text-text-primary">{value}</dd>
            </div>
          ))}
        </dl>

        {links.length > 0 && (
          <div className="mt-10 flex flex-wrap gap-3">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-outline px-5 py-2.5 text-body-3 font-medium text-text-primary transition-colors hover:border-primary hover:text-primary"
              >
                {l.label}
              </a>
            ))}
          </div>
        )}

        {project.hero && (
          <div className="relative mt-16 aspect-[16/9] overflow-hidden rounded-2xl bg-surface-alt">
            <Image
              src={project.hero}
              alt={project.coverAlt ?? project.title}
              fill
              priority
              sizes="(min-width: 1280px) 1200px, 100vw"
              className="object-cover"
            />
          </div>
        )}

        {metrics.length > 0 && (
          <dl className="mt-16 grid grid-cols-2 gap-8 sm:grid-cols-3">
            {metrics.map((m) => (
              <div key={m.label} className="flex flex-col-reverse gap-2 border-t border-outline pt-6">
                <dt className="text-body-3 text-text-secondary">{m.label}</dt>
                <dd className="text-4xl font-extrabold tracking-tight text-primary">{m.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </header>

      <div className="mx-auto pb-32" style={container}>
        <div className="mx-auto max-w-[680px]">
          <TableOfContents items={headings} />

          <article className={`min-w-0 prose-content ${prose}`}>
            {project.confidential && (
              <p className="rounded-2xl border border-outline p-4 text-body-3">
                Some details are confidential. Full details available on request.
              </p>
            )}
            <MDXRemote
              source={content}
              components={mdxComponents}
              options={{ mdxOptions: { rehypePlugins: [rehypeSlug] } }}
            />
          </article>
        </div>
      </div>
    </>
  );
}