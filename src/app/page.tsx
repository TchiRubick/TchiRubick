import Image from "next/image";
import Link from "next/link";
import { CONTACTINFO } from "@/ressources/contact";
import { PARTNERS } from "@/ressources/patners";
import { getAllPersonalArticles } from "@/ressources/project-articles";
import { websiteMetadata } from "@/ressources/seo";

const title = "Ritchi Andria — Senior Software Engineer";
const description =
  "Senior Software Engineer at Vohitra MG, based in Madagascar. I build SaaS products and mentor developers.";
const NEW_ARTICLE_WINDOW_MS = 30 * 24 * 60 * 60 * 1000;

export const metadata = websiteMetadata("/", title, description);
export const revalidate = 3600;

export default async function HomePage() {
  const articles = (await getAllPersonalArticles()).slice(0, 3);
  // Use the generation time so the badge can expire when the cached page revalidates.
  // eslint-disable-next-line react-hooks/purity
  const now = Date.now();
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
            I work on a product that reached about 1,000 customers in its first
            year. I take features from early conversations with designers and
            product managers through to release, and mentor developers along the way.
          </p>
          <p>
            Before that, I joined Revly as its first developer and built the
            initial frontend part-time. As the platform grew from its first
            customer to more than 1,000 restaurants, my work expanded to backend
            integrations and a design system shared by the web app and its
            internal back office. One of the most interesting problems was
            helping restaurants do in one place what they would otherwise repeat
            across nine delivery platforms, each with its own rules. I wrote more
            about that in <Link href="/articles/building-revly">Building Revly</Link>.
          </p>
          <p>
            I also founded Zanaroot, where I trained five developers and took over
            three at-risk projects to bring them to completion.
          </p>
          <p>
            At Revly, I turned our API conventions into reusable Claude Code
            skills. I use Codex day to day, including at Vohitra MG. I spent a
            long time iterating on my{" "}
            <Link href="https://github.com/TchiRubick/opencode">OpenCode setup on GitHub</Link>.
            These days I keep it simpler: OpenCode with Oh My OpenCode Slim and
            OpenAI models.
          </p>
        </section>

        <section id="projects" className="projects">
          <div className="section-headline">
            <h2 className="section-label">Selected work</h2>
            <Link href="/work">All work and articles</Link>
          </div>
          <div className="project-list">
            {articles.map((article) => {
              const age = now - Date.parse(article.publishedAt);
              return (
                <div key={article.slug} className="project-item">
                  <div className="selected-article">
                    <Link href={`/articles/${article.slug}`} title={article.title}>
                      {article.title}
                    </Link>
                    {age >= 0 && age < NEW_ARTICLE_WINDOW_MS && (
                      <span className="article-new-badge">New</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
        <section id="partners" className="partners">
          <h2 className="section-label">They trusted me</h2>
          <div className="partners-list">
            {PARTNERS.map((partner) => (
              <Link
                key={partner.url}
                href={partner.url}
                target="_blank"
                rel="noreferrer"
                className="partner-item"
              >
                <Image src={partner.logo} alt={partner.name} width={180} height={72} />
              </Link>
            ))}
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
