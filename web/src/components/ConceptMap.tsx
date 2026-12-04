import { useId, useState } from 'react';
import { useTranslation } from '../config/language';
import { href } from '../routes';

type Kind = 'prerequisite' | 'inclusion' | 'generation' | 'recognition' | 'composition';
interface Node {
  id: string;
  label: string;
  x: number;
  y: number;
  route: string;
  fill: string;
  note: [string, string];
}
const nodes: Node[] = [
  {
    id: 'lang',
    label: 'Formal Language',
    x: 120,
    y: 60,
    route: 'learn/understand/symbols',
    fill: 'var(--paper)',
    note: ['Himpunan string atas Σ.', 'A set of strings over Σ.'],
  },
  {
    id: 'grammar',
    label: 'Grammar',
    x: 120,
    y: 190,
    route: 'learn/understand/grammar',
    fill: 'var(--paper)',
    note: ['G = (V, Σ, P, S).', 'G = (V, Σ, P, S).'],
  },
  {
    id: 'csg',
    label: 'CSG',
    x: 380,
    y: 190,
    route: 'learn/understand/definition',
    fill: 'var(--yellow)',
    note: ['αAβ → αγβ, γ ≠ ε.', 'αAβ → αγβ, γ ≠ ε.'],
  },
  {
    id: 'rules',
    label: 'Production Rules',
    x: 380,
    y: 330,
    route: 'learn/derive/anatomy',
    fill: 'var(--green)',
    note: ['Konteks dipertahankan; non-contracting.', 'Context preserved; noncontracting.'],
  },
  {
    id: 'deriv',
    label: 'Derivation',
    x: 640,
    y: 330,
    route: 'learn/derive/walkthrough',
    fill: 'var(--green)',
    note: ['S ⇒* w, satu kemunculan per langkah.', 'S ⇒* w, one occurrence per step.'],
  },
  {
    id: 'csl',
    label: 'CSL',
    x: 640,
    y: 190,
    route: 'learn/compare/hierarchy',
    fill: 'var(--blue)',
    note: ['Bahasa Type 1, misalnya aⁿbⁿcⁿ.', 'Type 1 languages, e.g. aⁿbⁿcⁿ.'],
  },
  {
    id: 'lba',
    label: 'LBA',
    x: 640,
    y: 60,
    route: 'learn/recognize/what-is-lba',
    fill: 'var(--purple)',
    note: [
      'Mesin Turing dengan pita sepanjang input.',
      'A Turing machine with an input-length tape.',
    ],
  },
  {
    id: 'cfl',
    label: 'CFL',
    x: 880,
    y: 190,
    route: 'learn/compare/context-free',
    fill: 'var(--paper)',
    note: ['Type 2; dikenali PDA.', 'Type 2; recognised by PDAs.'],
  },
  {
    id: 'reg',
    label: 'REG',
    x: 880,
    y: 330,
    route: 'learn/compare/regular',
    fill: 'var(--paper)',
    note: ['Type 3; dikenali FA.', 'Type 3; recognised by FAs.'],
  },
];
const edges: { from: string; to: string; kind: Kind; label: [string, string] }[] = [
  {
    from: 'lang',
    to: 'grammar',
    kind: 'prerequisite',
    label: ['dideskripsikan oleh', 'described by'],
  },
  {
    from: 'grammar',
    to: 'csg',
    kind: 'prerequisite',
    label: ['dibatasi menjadi', 'restricted to'],
  },
  { from: 'csg', to: 'rules', kind: 'composition', label: ['terdiri dari', 'consists of'] },
  { from: 'rules', to: 'deriv', kind: 'prerequisite', label: ['diterapkan dalam', 'applied in'] },
  { from: 'deriv', to: 'csl', kind: 'generation', label: ['membangkitkan', 'generates'] },
  { from: 'lba', to: 'csl', kind: 'recognition', label: ['mengenali', 'recognises'] },
  { from: 'cfl', to: 'csl', kind: 'inclusion', label: ['CFL ⊊ CSL', 'CFL ⊊ CSL'] },
  { from: 'reg', to: 'cfl', kind: 'inclusion', label: ['REG ⊊ CFL', 'REG ⊊ CFL'] },
];
const kindStyle: Record<Kind, { dash?: string; name: [string, string] }> = {
  prerequisite: { name: ['prasyarat', 'prerequisite'] },
  composition: { dash: '2 5', name: ['komposisi', 'composition'] },
  generation: { dash: '12 6', name: ['pembangkitan', 'generation'] },
  recognition: { dash: '4 4', name: ['pengenalan', 'recognition'] },
  inclusion: { dash: '1 0', name: ['inklusi ⊊', 'inclusion ⊊'] },
};
const W = 150,
  H = 56;

/** Vertical edges carry the label beside the line; horizontal ones above it, wrapped onto two
 * lines when the text would be wider than the gap between two nodes. */
function EdgeLabel({
  text,
  vertical,
  x,
  y,
}: {
  text: string;
  vertical: boolean;
  x: number;
  y: number;
}) {
  if (vertical)
    return (
      <text x={x + 10} y={y + 5} className="edge-label">
        {text}
      </text>
    );
  const cut = text.length > 10 ? text.lastIndexOf(' ') : -1;
  const lines = cut > 0 ? [text.slice(0, cut), text.slice(cut + 1)] : [text];
  return (
    <text x={x} y={y - 10 - 15 * (lines.length - 1)} textAnchor="middle" className="edge-label">
      {lines.map((line, i) => (
        <tspan key={i} x={x} dy={i ? 15 : 0}>
          {line}
        </tspan>
      ))}
    </text>
  );
}

function anchor(a: Node, b: Node) {
  const dx = b.x - a.x,
    dy = b.y - a.y;
  const s = Math.min(Math.abs((W / 2 + 6) / (dx || 1e-9)), Math.abs((H / 2 + 6) / (dy || 1e-9)));
  return [a.x + dx * s, a.y + dy * s] as const;
}

export function ConceptMap() {
  const tr = useTranslation();
  const m = useId();
  const [focus, setFocus] = useState<string | null>(null);
  const node = (id: string) => nodes.find((n) => n.id === id)!;
  return (
    <>
      <header className="pagehead">
        <div className="eyebrow">05 / {tr('Peta konsep', 'Concept map')}</div>
        <h1>{tr('Dari bahasa ke mesin.', 'From language to machine.')}</h1>
        <p>
          {tr(
            'Bagaimana konsep Context-Sensitive Grammar saling berhubungan. Jenis garis membedakan prasyarat, komposisi, pembangkitan, pengenalan, dan inklusi kelas bahasa.',
            'How the concepts around context-sensitive grammars connect. Line styles distinguish prerequisite, composition, generation, recognition and class inclusion.',
          )}
        </p>
      </header>
      <div className="map-legend">
        {(Object.keys(kindStyle) as Kind[]).map((k) => (
          <span key={k} className={'legend-' + k}>
            <svg width="40" height="10" aria-hidden="true">
              <line
                x1="0"
                y1="5"
                x2="40"
                y2="5"
                stroke="currentColor"
                strokeWidth={k === 'inclusion' ? 5 : 2.5}
                strokeDasharray={kindStyle[k].dash}
              />
            </svg>
            {tr(...kindStyle[k].name)}
          </span>
        ))}
      </div>
      <div
        className="map-scroll"
        tabIndex={0}
        role="region"
        aria-label={tr('Diagram peta konsep', 'Concept map diagram')}
      >
        <svg className="concept-map" viewBox="0 0 1000 400" role="group" aria-labelledby={m + 't'}>
          <title id={m + 't'}>
            {tr('Peta konsep Context-Sensitive Grammar', 'Context-sensitive grammar concept map')}
          </title>
          <defs>
            <marker
              id={m}
              viewBox="0 0 10 10"
              refX="9"
              refY="5"
              markerUnits="userSpaceOnUse"
              markerWidth="14"
              markerHeight="14"
              orient="auto-start-reverse"
            >
              <path d="M0 0 L10 5 L0 10 Z" fill="currentColor" />
            </marker>
          </defs>
          {edges.map((e) => {
            const a = node(e.from),
              b = node(e.to);
            const [x1, y1] = anchor(a, b),
              [x2, y2] = anchor(b, a);
            const dim = focus && focus !== e.from && focus !== e.to;
            return (
              <g key={e.from + e.to} className={'edge edge-' + e.kind + (dim ? ' dim' : '')}>
                <line
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  strokeWidth={e.kind === 'inclusion' ? 5 : 2.5}
                  strokeDasharray={kindStyle[e.kind].dash}
                  markerEnd={'url(#' + m + ')'}
                />
                <EdgeLabel
                  text={tr(...e.label)}
                  vertical={x1 === x2}
                  x={(x1 + x2) / 2}
                  y={(y1 + y2) / 2}
                />
              </g>
            );
          })}
          {nodes.map((n) => (
            <a
              key={n.id}
              href={href(n.route)}
              onMouseEnter={() => setFocus(n.id)}
              onMouseLeave={() => setFocus(null)}
              onFocus={() => setFocus(n.id)}
              onBlur={() => setFocus(null)}
              className={'map-node' + (focus && focus !== n.id ? ' dim' : '')}
            >
              <rect
                x={n.x - W / 2 + 5}
                y={n.y - H / 2 + 5}
                width={W}
                height={H}
                fill="var(--ink)"
              />
              <rect
                x={n.x - W / 2}
                y={n.y - H / 2}
                width={W}
                height={H}
                fill={n.fill}
                stroke="var(--ink)"
                strokeWidth="2.5"
              />
              <text x={n.x} y={n.y + 6} textAnchor="middle" className="node-label">
                {n.label}
              </text>
            </a>
          ))}
        </svg>
      </div>
      <section className="section" aria-labelledby="map-list">
        <h2 id="map-list">{tr('Hubungan dalam teks', 'Relationships as text')}</h2>
        <ul className="map-text">
          {edges.map((e) => (
            <li key={e.from + e.to}>
              <a href={href(node(e.from).route)}>{node(e.from).label}</a> — {tr(...e.label)} (
              {tr(...kindStyle[e.kind].name)}) →{' '}
              <a href={href(node(e.to).route)}>{node(e.to).label}</a>
            </li>
          ))}
        </ul>
        <dl className="glossary">
          {nodes.map((n) => (
            <div key={n.id}>
              <dt>{n.label}</dt>
              <dd>{tr(...n.note)}</dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}
