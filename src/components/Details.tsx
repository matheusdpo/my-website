import type { Content, Row } from "@/content/types";
import Section from "./Section";

function Rows({ rows }: { rows: Row[] }) {
  return (
    <dl className="rows">
      {rows.map((r) => (
        <div className="row" key={r.label}>
          <dt className="meta">{r.label}</dt>
          <dd>{r.text}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Skills({ c }: { c: Content }) {
  return (
    <Section id="skills" title={c.ui.sections.skills}>
      <Rows rows={c.skills} />
    </Section>
  );
}

export function Education({ c }: { c: Content }) {
  return (
    <Section id="education" title={c.ui.sections.education}>
      <Rows rows={c.education} />
      <Rows rows={c.languages} />
    </Section>
  );
}
