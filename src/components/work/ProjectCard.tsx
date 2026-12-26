import Image from "next/image";
import Link from "next/link";

export type ProjectCardData = {
  slug: string;
  title: string;
  cover?: string;
  coverAlt?: string;
  category?: string;
  type?: string;
  year: string;
};

export function ProjectCard({ project }: { project: ProjectCardData }) {
  return (
    <Link href={`/work/${project.slug}`} className="group block">
      <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-surface-alt">
        {project.cover && (
          <Image
            src={project.cover}
            alt={project.coverAlt ?? project.title}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        )}
      </div>

      <h3 className="mt-4 text-body-2 font-semibold text-text-primary">
        {project.title}
      </h3>

      <p className="mt-1 flex items-center gap-2 text-body-4 text-text-secondary">
        {project.type && (
          <>
            <span>{project.type}</span>
            <span className="size-1 rounded-full bg-current" aria-hidden="true" />
          </>
        )}
        <span>{project.year}</span>
      </p>
    </Link>
  );
}