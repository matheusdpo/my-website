import type { Content } from "@/content/types";
import Section from "./Section";

export default function Experience({ c }: { c: Content }) {
  return (
    <Section id="experience" title={c.ui.sections.experience}>
      {c.experience.map((job) => (
        <article className="row job" key={`${job.org}-${job.period}`}>
          <div className="meta">
            <span className={job.current ? "period current" : "period"}>{job.period}</span>
            {job.place && <span>{job.place}</span>}
          </div>
          <div>
            <h3>
              {job.role}
              <span className="job-org">{job.org}</span>
            </h3>
            <ul className="list">
              {job.points.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
          </div>
        </article>
      ))}
    </Section>
  );
}
