import type { Metadata } from "next";
import type { ContentEntry } from "./project-articles";

export const SITE_URL = "https://www.tchi.xyz";
export const AUTHOR_NAME = "Ritchi Andria";

export function websiteMetadata(path: string, title: string, description: string): Metadata {
  const url = new URL(path, SITE_URL).href;
  const images = [{ url: "/me.jpeg", alt: AUTHOR_NAME }];

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: "website", siteName: "tchi.xyz", url, title, description, images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

function contentUrl(entry: ContentEntry) {
  const section = entry.kind === "article" ? "articles" : "projects";
  return `${SITE_URL}/${section}/${entry.slug}`;
}

export function contentMetadata(entry: ContentEntry): Metadata {
  const title = `${entry.title} | ${AUTHOR_NAME}`;
  const description = entry.summary;
  const url = contentUrl(entry);
  const images = [{ url: entry.image, alt: entry.title }];

  return {
    title,
    description,
    authors: [{ name: AUTHOR_NAME, url: SITE_URL }],
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      siteName: "tchi.xyz",
      url,
      title,
      description,
      images,
      publishedTime: entry.publishedAt,
      authors: [SITE_URL],
      section: entry.category,
      tags: entry.techs,
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export function contentStructuredData(entry: ContentEntry): string {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": entry.kind === "article" ? "BlogPosting" : "Article",
    headline: entry.title,
    description: entry.summary,
    image: new URL(entry.image, SITE_URL).href,
    datePublished: entry.publishedAt,
    mainEntityOfPage: contentUrl(entry),
    author: { "@type": "Person", name: AUTHOR_NAME, url: SITE_URL },
  }).replace(/</g, "\\u003c");
}
