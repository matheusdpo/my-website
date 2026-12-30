import type { Content } from "@/content/types";
import { site } from "@/content/site";
import Section from "./Section";

export default function Contact({ c }: { c: Content }) {
  return (
    <Section id="contact" title={c.ui.sections.contact}>
      <dl className="rows contact">
        <div className="row">
          <dt className="meta">Email</dt>
          <dd>
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </dd>
        </div>
        <div className="row">
          <dt className="meta">LinkedIn</dt>
          <dd>
            <a href={site.linkedin.href} rel="me">
              {site.linkedin.display}
            </a>
          </dd>
        </div>
        <div className="row">
          <dt className="meta">GitHub</dt>
          <dd>
            <a href={site.github.href} rel="me">
              {site.github.display}
            </a>
          </dd>
        </div>
        <div className="row">
          <dt className="meta">{c.contact.location.label}</dt>
          <dd>{c.contact.location.text}</dd>
        </div>
      </dl>
    </Section>
  );
}
