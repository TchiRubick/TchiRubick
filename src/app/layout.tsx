import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { formatExperienceYears, getExperienceYears } from "@/ressources/profile";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const experienceYears = getExperienceYears();
const experienceLabel = formatExperienceYears(experienceYears);
const portfolioTitle = "Ritchi Andria — Senior Software Engineer";
const portfolioDescription = `Senior Software Engineer at Vohitra MG, based in Madagascar, with ${experienceLabel} of experience building web and mobile products.`;

export const metadata: Metadata = {
  metadataBase: new URL("https://www.tchi.xyz"),
  title: portfolioTitle,
  description: portfolioDescription,
  keywords: [
    "Senior Software Engineer",
    "React",
    "Node.js",
    "React Native",
    "TypeScript",
    "PostgreSQL",
    "tRPC",
    "Hono",
    "Madagascar",
  ],
  authors: [{ name: "Ritchi Andria" }],
  openGraph: {
    title: portfolioTitle,
    description: portfolioDescription,
    type: "website",
    images: "https://www.tchi.xyz/me.jpeg",
    url: "https://www.tchi.xyz",
    siteName: "tchi.xyz",
  },
  twitter: {
    card: "summary_large_image",
    title: portfolioTitle,
    description: portfolioDescription,
    images: ["/me.jpeg"],
  },
  appLinks: {
    web: {
      url: "https://www.tchi.xyz",
    },
  },
  category: "Portfolio",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Ritchi Andria",
  jobTitle: "Senior Software Engineer",
  description: portfolioDescription,
  worksFor: { "@type": "Organization", name: "Vohitra MG" },
  url: "https://www.tchi.xyz",
  homeLocation: {
    "@type": "Place",
    name: "Madagascar",
  },
  knowsAbout: [
    "TypeScript",
    "React",
    "Next.js",
    "Node.js",
    "React Native",
    "PostgreSQL",
    "API Design",
    "Web Architecture",
  ],
  sameAs: ["https://www.linkedin.com/in/tchirubick/", "https://github.com/TchiRubick"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <Script id="schemas" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
