import Image from "next/image";
import portrait from "@/assets/portrait.jpg";
import type { Content } from "@/content/types";
import { site } from "@/content/site";

export default function Intro({ c, resume }: { c: Content; resume: string | null }) {
  return (
    <section className="intro" aria-labelledby="intro-title">
      <div className="row">
        <p className="meta intro-location">{c.intro.location}</p>
        <div>
          <div className="intro-head">
            <h1 id="intro-title">{site.name}</h1>
            <Image
              className="portrait"
              src={portrait}
              alt={c.ui.photoAlt}
              width={88}
              height={88}
              sizes="88px"
              priority
            />
            <p className="role">{c.intro.role}</p>
          </div>
          <p className="lede">{c.intro.lede}</p>
          <p>{c.intro.secondary}</p>
        </div>
      </div>
      <dl className="facts">
        <div className="row">
          <dt className="meta">{c.ui.labels.now}</dt>
          <dd>{c.intro.now}</dd>
        </div>
        <div className="row">
          <dt className="meta">{c.ui.labels.since}</dt>
          <dd>{c.intro.since}</dd>
        </div>
        <div className="row">
          <dt className="meta">{c.ui.labels.links}</dt>
          <dd>
            <ul className="inline-links">
              {resume && (
                <li>
                  <a href={resume} hrefLang={c.htmlLang}>
                    {c.ui.resume}
                  </a>
                </li>
              )}
              <li>
                <a href={`mailto:${site.email}`}>Email</a>
              </li>
              <li>
                <a href={site.linkedin.href} rel="me">
                  LinkedIn
                </a>
              </li>
              <li>
                <a href={site.github.href} rel="me">
                  GitHub
                </a>
              </li>
            </ul>
          </dd>
        </div>
      </dl>
    </section>
  );
}
