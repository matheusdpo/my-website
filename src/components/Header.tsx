import type { Content } from "@/content/types";
import { locales } from "@/content";

const names = { en: "EN", pt: "PT" } as const;
const langs = { en: "en", pt: "pt-BR" } as const;

export default function Header({ c }: { c: Content }) {
  return (
    <header className="site-header">
      <a className="skip-link" href="#main">
        {c.ui.skipLink}
      </a>
      <span className="site-name">{c.ui.footer}</span>
      <div className="header-tools">
        <nav aria-label={c.ui.languageNav} className="lang-switch">
          {locales.map((l, i) => (
            <span key={l}>
              {i > 0 && <span aria-hidden="true" className="sep">/</span>}
              <a
                href={`/${l}`}
                hrefLang={langs[l]}
                lang={langs[l]}
                aria-current={l === c.locale ? "page" : undefined}
              >
                {names[l]}
              </a>
            </span>
          ))}
        </nav>
        <button type="button" className="theme-toggle" id="theme-toggle">
          <span className="sr-only">{c.ui.themePrefix}</span>
          <span className="to-dark">{c.ui.themeDark}</span>
          <span className="to-light">{c.ui.themeLight}</span>
          {c.ui.themeSuffix && <span className="sr-only">{c.ui.themeSuffix}</span>}
        </button>
      </div>
    </header>
  );
}
