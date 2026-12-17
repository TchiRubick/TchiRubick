import type { Metadata } from "next";
import Link from "next/link";
import { CONTACTINFO } from "@/ressources/contact";
import { getProjectArticleBySlug } from "@/ressources/project-articles";

const SITE_URL = "https://www.tchi.xyz";
const title = "Ritchi Andria — Senior Software Engineer";
const description =
  "Senior Software Engineer at Vohitra MG, based in Madagascar. I build SaaS products and mentor developers.";
const selectedSlugs = [
  "il-manifesto-rag-powered-llm-application",
  "revly-insight-app",
  "radio-grand-ciel-podcast-app",
];

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: SITE_URL },
  openGraph: { title, description, type: "website", url: SITE_URL, images: ["/me.jpeg"] },
  twitter: { title, description, card: "summary_large_image", images: ["/me.jpeg"] },
};

export default async function HomePage() {
  const projects = await Promise.all(selectedSlugs.map(getProjectArticleBySlug));
  const socialLinks = CONTACTINFO.filter((item) =>
    ["GitHub", "LinkedIn", "WhatsApp"].includes(item.label),
  );
  const email = CONTACTINFO.find((item) => item.label === "Email");

  return (
    <div className="portfolio-page">
      <header className="portfolio-header">
        <Link href="/" className="brand">tchi.xyz</Link>
        <nav className="portfolio-nav">
          <Link href="/work">Work</Link>
          <Link href="#contact">Contact</Link>
        </nav>
      </header>

      <main>
        <section id="about" className="hero">
          <h1>Hi, I&apos;m Ritchi Andria.</h1>
          <p className="lead">
            I&apos;m a Senior Software Engineer at Vohitra MG, based in Madagascar.
            I build features from idea to release and mentor developers.
          </p>
          <p>
            I joined Revly early and helped build its SaaS as the platform grew
            from its first customer to more than 1,000 restaurants. I also founded
            Zanaroot, where I trained five developers and brought three at-risk
            projects to completion.
          </p>
        </section>

        <section id="projects" className="projects">
          <div className="section-headline">
            <h2 className="section-label">Selected work</h2>
            <Link href="/work">All work and articles</Link>
          </div>
          <div className="project-list">
            {projects.map((project) =>
              project ? (
                <div key={project.slug} className="project-item">
                  <Link href={`/projects/${project.slug}`}>{project.title}</Link>
                </div>
              ) : null,
            )}
          </div>
        </section>
      </main>

      <footer id="contact" className="portfolio-footer">
        {email ? <Link href={email.href}>{email.value}</Link> : null}
        {socialLinks.map((item) => (
          <Link key={item.label} href={item.href}>
            {item.label}
          </Link>
        ))}
      </footer>
    </div>
  );
}
