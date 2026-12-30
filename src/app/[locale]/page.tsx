import { notFound } from "next/navigation";
import { getContent, isLocale, site } from "@/content";
import type { Content } from "@/content/types";
import { resumeHref } from "@/lib/resume";
import Header from "@/components/Header";
import Intro from "@/components/Intro";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import { Education, Skills } from "@/components/Details";
import Contact from "@/components/Contact";

function personJsonLd(c: Content) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    url: `${site.url}/${c.locale}`,
    image: `${site.url}/og.png`,
    jobTitle: c.intro.role,
    description: c.meta.description,
    email: `mailto:${site.email}`,
    worksFor: { "@type": "Organization", name: "Gates Corporation" },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Jacareí",
      addressRegion: "SP",
      addressCountry: "BR",
    },
    alumniOf: { "@type": "CollegeOrUniversity", name: "Anhanguera" },
    knowsLanguage: ["pt-BR", "en"],
    knowsAbout: ["Java", "Spring Boot", "Angular", "RabbitMQ", "SQL Server", "DB2", "Docker", "GitLab CI/CD"],
    sameAs: [site.linkedin.href, site.github.href],
  };
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const c = getContent(locale);
  const resume = resumeHref(locale);
  return (
    <div className="wrap">
      <Header c={c} />
      <main id="main" tabIndex={-1}>
        <Intro c={c} resume={resume} />
        <Projects c={c} />
        <Experience c={c} />
        <Skills c={c} />
        <Education c={c} />
        <Contact c={c} />
      </main>
      <footer className="site-footer">
        <span>© 2026 {c.ui.footer}</span>
      </footer>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd(c)).replace(/</g, "\\u003c") }}
      />
    </div>
  );
}
