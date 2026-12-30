import type { Project } from "@/content/types";

type BoxProps = {
  x: number;
  y: number;
  w: number;
  h?: number;
  title: string;
  sub?: string;
  variant?: "accent" | "future";
};

function Box({ x, y, w, h = 48, title, sub, variant }: BoxProps) {
  const cls = ["d-box", variant ? `d-${variant}` : ""].join(" ").trim();
  return (
    <g>
      <rect className={cls} x={x + 0.5} y={y + 0.5} width={w - 1} height={h - 1} rx={2} />
      {sub ? (
        <>
          <text className="d-title" x={x + 12} y={y + 20}>
            {title}
          </text>
          <text className="d-sub" x={x + 12} y={y + 36}>
            {sub}
          </text>
        </>
      ) : (
        <text className="d-title" x={x + 12} y={y + h / 2 + 4.5}>
          {title}
        </text>
      )}
    </g>
  );
}

function Edge({ d, dashed, m }: { d: string; dashed?: boolean; m: string }) {
  return <path className={dashed ? "d-edge d-edge-dashed" : "d-edge"} d={d} markerEnd={`url(#${m})`} />;
}

function Defs({ m }: { m: string }) {
  return (
    <defs>
      <marker id={m} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path className="d-arrowhead" d="M0 0.5 L7.5 4 L0 7.5 z" />
      </marker>
    </defs>
  );
}

function Modernization({ l, m }: { l: Record<string, string>; m: string }) {
  return (
    <>
      <Box x={0} y={118} w={124} title={l.frontend} sub={l.frontendSub} />
      <Box x={156} y={118} w={116} title={l.proxy} sub={l.proxySub} />

      <Box x={304} y={40} w={196} title={l.auth} sub={l.authSub} />
      <Box x={304} y={118} w={196} title={l.purchase} sub={l.purchaseSub} variant="accent" />
      <Box x={304} y={196} w={196} title={l.migrated} sub={l.migratedSub} />

      <Box x={532} y={40} w={148} title={l.directory} sub={l.directorySub} />
      <Box x={532} y={106} w={148} h={36} title={l.db2} />
      <Box x={532} y={154} w={148} h={36} title={l.sqlserver} />

      <Edge m={m} d="M124 142 H155" />
      <Edge m={m} d="M272 142 H288 V64 H303" />
      <Edge m={m} d="M272 142 H303" />
      <Edge m={m} d="M272 142 H288 V220 H303" />
      <Edge m={m} d="M500 64 H531" />
      <Edge m={m} d="M500 142 H516 V124 H531" />
      <Edge m={m} d="M500 142 H516 V172 H531" />

      <line className="d-rule" x1={0} y1={266.5} x2={680} y2={266.5} />
      <text className="d-sub" x={0} y={286}>
        {l.platform}
      </text>
      <Box x={0} y={298} w={158} title={l.ci} sub={l.ciSub} />
      <Box x={174} y={298} w={158} title={l.mq} sub={l.mqSub} />
      <Box x={348} y={298} w={158} title={l.metrics} sub={l.metricsSub} />
      <Box x={522} y={298} w={158} title={l.libs} sub={l.libsSub} />
    </>
  );
}

function Inventory({ l, m }: { l: Record<string, string>; m: string }) {
  return (
    <>
      <Box x={0} y={10} w={200} title={l.legacy} sub={l.legacySub} variant="future" />
      <Box x={0} y={98} w={200} title={l.web} sub={l.webSub} />
      <Box x={0} y={170} w={200} title={l.android} sub={l.androidSub} variant="future" />

      <Box x={276} y={98} w={176} title={l.api} sub={l.apiSub} variant="accent" />
      <Box x={524} y={98} w={156} title={l.db} />

      <Edge m={m} d="M200 34 H364 V97" dashed />
      <text className="d-sub" x={214} y={26}>
        {l.rules}
      </text>
      <Edge m={m} d="M200 122 H275" />
      <Edge m={m} d="M200 194 H238 V134 H275" dashed />
      <Edge m={m} d="M452 122 H523" />
    </>
  );
}

/* Narrow layouts: same content, stacked for screens under 760 px. */
function ModernizationNarrow({ l, m }: { l: Record<string, string>; m: string }) {
  return (
    <>
      <Box x={0} y={0} w={152} title={l.frontend} sub={l.frontendSub} />
      <Box x={168} y={0} w={152} title={l.proxy} sub={l.proxySub} />
      <Edge m={m} d="M152 24 H167" />

      <path className="d-edge" d="M244 48 V62 H6 V248" />
      <Box x={16} y={80} w={172} title={l.auth} sub={l.authSub} />
      <Box x={16} y={144} w={172} title={l.purchase} sub={l.purchaseSub} variant="accent" />
      <Box x={16} y={224} w={172} title={l.migrated} sub={l.migratedSub} />
      <Edge m={m} d="M6 104 H15" />
      <Edge m={m} d="M6 168 H15" />
      <Edge m={m} d="M6 248 H15" />

      <Box x={200} y={80} w={120} title={l.directory} sub={l.directorySub} />
      <Box x={200} y={140} w={120} h={32} title={l.db2} />
      <Box x={200} y={180} w={120} h={32} title={l.sqlserver} />
      <Edge m={m} d="M188 104 H199" />
      <Edge m={m} d="M188 168 H194 V156 H199" />
      <Edge m={m} d="M188 168 H194 V196 H199" />

      <line className="d-rule" x1={0} y1={296.5} x2={320} y2={296.5} />
      <text className="d-sub" x={0} y={316}>
        {l.platform}
      </text>
      <Box x={0} y={328} w={152} title={l.ci} sub={l.ciSub} />
      <Box x={168} y={328} w={152} title={l.mq} sub={l.mqSub} />
      <Box x={0} y={388} w={152} title={l.metrics} sub={l.metricsSub} />
      <Box x={168} y={388} w={152} title={l.libs} sub={l.libsSub} />
    </>
  );
}

function InventoryNarrow({ l, m }: { l: Record<string, string>; m: string }) {
  return (
    <>
      <Box x={0} y={0} w={152} title={l.web} sub={l.webSub} />
      <Box x={168} y={0} w={152} title={l.android} sub={l.androidSubShort} variant="future" />
      <Edge m={m} d="M76 48 V87" />
      <Edge m={m} d="M244 48 V87" dashed />

      <Box x={0} y={88} w={320} title={l.api} sub={l.apiSub} variant="accent" />

      <Box x={0} y={176} w={120} title={l.db} />
      <Box x={136} y={176} w={184} title={l.legacy} sub={l.legacySub} variant="future" />
      <Edge m={m} d="M60 136 V175" />
      <Edge m={m} d="M228 176 V137" dashed />
      <text className="d-sub" x={220} y={161} textAnchor="end">
        {l.rules}
      </text>
    </>
  );
}

const layouts = {
  modernization: {
    wide: { box: "0 32 680 315", w: 680, h: 315, Body: Modernization },
    narrow: { box: "0 0 320 436", w: 320, h: 436, Body: ModernizationNarrow },
  },
  inventory: {
    wide: { box: "0 0 680 220", w: 680, h: 220, Body: Inventory },
    narrow: { box: "0 0 320 224", w: 320, h: 224, Body: InventoryNarrow },
  },
} as const;

export default function Diagram({ diagram, id }: { diagram: NonNullable<Project["diagram"]>; id: string }) {
  const captionId = `${id}-diagram-caption`;
  return (
    <figure className="diagram">
      {(["wide", "narrow"] as const).map((size) => {
        const { box, w, h, Body } = layouts[diagram.kind][size];
        const titleId = `${id}-${size}-title`;
        const m = `${id}-${size}-arrow`;
        return (
          <svg
            key={size}
            className={`d-${size}`}
            viewBox={box}
            width={w}
            height={h}
            role="img"
            aria-labelledby={titleId}
            aria-describedby={captionId}
          >
            <title id={titleId}>{diagram.title}</title>
            <Defs m={m} />
            <Body l={diagram.labels} m={m} />
          </svg>
        );
      })}
      <figcaption id={captionId}>{diagram.caption}</figcaption>
    </figure>
  );
}
