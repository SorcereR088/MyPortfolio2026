import GithubSlugger from "github-slugger";

export type Heading = { id: string; text: string; level: 2 | 3 };

export function getHeadings(source: string): Heading[] {
  const slugger = new GithubSlugger();
  const withoutCode = source.replace(/```[\s\S]*?```/g, "");

  return [...withoutCode.matchAll(/^(#{2,3})\s+(.+)$/gm)].map((m) => {
    const text = m[2].trim();
    return {
      level: m[1].length as 2 | 3,
      text,
      id: slugger.slug(text),
    };
  });
}