import type { Content, Project } from "@/content/types";
import Diagram from "./Diagram";
import Section from "./Section";

function ProjectMeta({ p }: { p: Project }) {
  return (
    <div className="meta">
      {p.period && <span className={p.current ? "period current" : "period"}>{p.period}</span>}
      <span className="org">{p.org}</span>
    </div>
  );
}

function ProjectItem({ p, c }: { p: Project; c: Content }) {
  const headingId = `project-${p.id}`;
  return (
    <article className={p.featured ? "row project featured" : "row project"} aria-labelledby={headingId}>
      <ProjectMeta p={p} />
      <div className="project-body">
        <h3 id={headingId}>{p.title}</h3>
        <p className={p.featured ? "project-summary" : undefined}>{p.summary}</p>
        {p.diagram && <Diagram diagram={p.diagram} id={p.id} />}
        {p.blocks?.map((b) => (
          <div className="block" key={b.heading}>
            <h4>{b.heading}</h4>
            {b.body && <p>{b.body}</p>}
            {b.items && (
              <ul className="list">
                {b.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
          </div>
        ))}
        <p className="stack">
          <span className="sr-only">{c.ui.stack}: </span>
          {p.stack.join(", ")}
        </p>
        {p.links && (
          <ul className="inline-links project-links">
            {p.links.map((l) => (
              <li key={l.href}>
                <a href={l.href} data-print-url={l.href.replace(/^https?:\/\//, "")}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}

export default function Projects({ c }: { c: Content }) {
  return (
    <Section id="projects" title={c.ui.sections.projects}>
      {c.projects.map((p) => (
        <ProjectItem key={p.id} p={p} c={c} />
      ))}
    </Section>
  );
}
