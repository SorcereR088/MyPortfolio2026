import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import type { Category } from "./categories";

export type Project = {
  title: string;
  slug: string;
  summary: string;
  description: string;
  featured: boolean;
  published: boolean;
  order: number;
  publishedAt: string;
  updatedAt?: string;
  client?: string;
  year: string;
  duration?: string;
  role?: string;
  team?: string;
  platforms?: string[];
  category?: Category;
  type?: string;
  tags?: string[];
  tools?: string[];
  cover: string;
  hero?: string;
  coverAlt?: string;
  accent?: string;
  links?: { live?: string; prototype?: string; figma?: string; caseStudyPdf?: string };
  metrics?: { label: string; value: string }[];
  confidential?: boolean;
  password?: string;
};

const DIR = path.join(process.cwd(), "content/projects");

const isProjectFile = (f: string) =>
  f.endsWith(".mdx") && !f.startsWith("demo") && !f.startsWith("_");

const isVisible = (p: Project) =>
  p.published || process.env.NODE_ENV === "development";

export function getAllProjects(): Project[] {
  return fs
    .readdirSync(DIR)
    .filter(isProjectFile)
    .map((f) => matter(fs.readFileSync(path.join(DIR, f), "utf8")).data as Project)
    .filter(isVisible)
    .sort((a, b) => a.order - b.order);
}

export const getFeaturedProjects = () =>
  getAllProjects().filter((p) => p.featured);

export function getProject(slug: string) {
  for (const f of fs.readdirSync(DIR).filter(isProjectFile)) {
    const { data, content } = matter(
      fs.readFileSync(path.join(DIR, f), "utf8")
    );
    if (data.slug !== slug) continue;

    const meta = data as Project;
    if (!isVisible(meta)) return null;

    return { meta, content };
  }
  return null;
}