import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import {
  getAllPersonalArticles,
  getPersonalArticleBySlug,
} from "@/ressources/project-articles";

export const revalidate = 60;
const SITE_URL = "https://www.tchi.xyz";

type PersonalArticlePageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateStaticParams() {
  const articles = await getAllPersonalArticles();
  return articles.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params,
}: PersonalArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = await getPersonalArticleBySlug(slug);
  const pageUrl = `${SITE_URL}/articles/${slug}`;
  const coverImage = `${SITE_URL}/articles/${slug}/cover.png`;

  if (!article) {
    return {
      title: "Article not found",
      alternates: {
        canonical: pageUrl,
      },
    };
  }

  return {
    title: `${article.title} | Ritchi Andria`,
    description: article.summary,
    keywords: [
      ...article.techs,
      "Ritchi Andria",
      "Full-Stack TypeScript Developer",
      "Next.js Expert",
      "Madagascar",
    ],
    authors: [{ name: "Ritchi Andria" }],
    alternates: {
      canonical: pageUrl,
    },
    openGraph: {
      title: `${article.title} | Ritchi Andria`,
      description: article.summary,
      type: "article",
      url: pageUrl,
      images: [
        {
          url: coverImage,
          width: 1200,
          height: 720,
          alt: article.title,
        },
      ],
      publishedTime: article.publishedAt,
      authors: ["Ritchi Andria"],
      section: article.category,
      tags: article.techs,
    },
    twitter: {
      title: `${article.title} | Ritchi Andria`,
      description: article.summary,
      card: "summary_large_image",
      images: [coverImage],
    },
  };
}

export default async function PersonalArticlePage({
  params,
}: PersonalArticlePageProps) {
  const { slug } = await params;
  const article = await getPersonalArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  return (
    <div className="project-article-page">
      <header className="project-article-header">
        <Link href="/">tchi.xyz</Link>
        <Link href="/work">Back to archive</Link>
      </header>

      <main className="project-article-main">
        <p className="project-article-category">{article.category}</p>
        <h1>{article.title}</h1>
        <p className="project-article-summary">{article.summary}</p>
        <div className="project-article-techs">
          {article.techs.map((tech) => (
            <span key={tech}>{tech}</span>
          ))}
        </div>

        <div className="project-article-image">
          <Image
            src={article.image}
            alt={article.title}
            width={1200}
            height={720}
            priority
          />
        </div>

        <article className="project-article-content">
          <ReactMarkdown>{article.content}</ReactMarkdown>
        </article>
      </main>
    </div>
  );
}
