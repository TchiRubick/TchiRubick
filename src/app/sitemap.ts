import { getAllPersonalArticles, getAllProjectArticles } from "@/ressources/project-articles";
import type { MetadataRoute } from "next";
import { SITE_URL } from "@/ressources/seo";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [projects, articles] = await Promise.all([getAllProjectArticles(), getAllPersonalArticles()]);

  return [
    { url: `${SITE_URL}/` },
    { url: `${SITE_URL}/work` },
    ...projects.map((project) => ({ url: `${SITE_URL}/projects/${project.slug}` })),
    ...articles.map((article) => ({ url: `${SITE_URL}/articles/${article.slug}` })),
  ];
}
