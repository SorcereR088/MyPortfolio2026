import Landing from "@/components/home/Landing";
import WhatIDo from "@/components/home/WhatIDo";
import FeaturedProjects from "@/components/home/FeaturedProjects";
import { getFeaturedProjects } from "@/lib/projects";

export default function Home() {
  const featured = getFeaturedProjects().map((p) => ({
    slug: p.slug,
    title: p.title,
    cover: p.cover,
    href: `/work/${p.slug}`,
  }));

  return (
    <>
      <Landing />
      <WhatIDo />
      {featured.length > 0 && <FeaturedProjects projects={featured} />}
    </>
  );
}