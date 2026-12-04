import { useTranslation } from '../config/language';
import { useId } from 'react';
import type { Rule } from '../engines/machine';

interface Props {
  rules: Rule[];
  selected: string;
  current: string;
  onSelect: (state: string) => void;
}

export function TransitionDiagram({ rules, selected, current, onSelect }: Props) {
  const tr = useTranslation();
  const marker = useId();
  const groups = new Map<string, Rule[]>();
  for (const rule of rules) {
    if (rule.from !== selected) continue;
    const transitions = groups.get(rule.to) ?? [];
    transitions.push(rule);
    groups.set(rule.to, transitions);
  }
  const outgoing = [...groups];
  const height = Math.max(110, 36 + outgoing.length * 72);
  const middle = height / 2;
  return (
    <figure className="transition-figure">
      <svg
        viewBox={'0 0 390 ' + height}
        role="group"
        aria-label={tr('Transisi keluar dari ', 'Outgoing transitions from ') + selected}
      >
        <defs>
          <marker
            id={marker}
            viewBox="0 0 8 8"
            refX="7"
            refY="4"
            markerWidth="6"
            markerHeight="6"
            orient="auto"
          >
            <path d="M0 0 L8 4 L0 8Z" fill="currentColor" />
          </marker>
        </defs>
        <rect
          x="4"
          y={middle - 17}
          width="86"
          height="34"
          fill={selected === current ? '#f8d541' : '#f5f1e5'}
          stroke="#20221e"
        />
        <text x="47" y={middle + 5} textAnchor="middle" fill="#20221e">
          {selected}
        </text>
        {outgoing.map(([to, edges], i) => {
          const y = 44 + i * 72;
          const label = edges.map((r) => r.read + ' / ' + r.write + ' ' + r.move).join(', ');
          return (
            <g key={to}>
              <path
                d={'M90 ' + middle + ' C145 ' + middle + ',150 ' + y + ',274 ' + y}
                fill="none"
                stroke="currentColor"
                markerEnd={'url(#' + marker + ')'}
              />
              <text x="175" y={y - 10} fontSize="11" textAnchor="middle" fill="currentColor">
                <title>{label}</title>
                {edges.length > 2 ? edges.length + tr(' transisi', ' transitions') : label}
              </text>
              <g
                role="button"
                tabIndex={0}
                aria-label={tr('Jelajahi state ', 'Explore state ') + to}
                onClick={() => onSelect(to)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelect(to);
                  }
                }}
              >
                <rect
                  x="280"
                  y={y - 16}
                  width="102"
                  height="32"
                  fill={to === current ? '#f8d541' : '#a9c9f1'}
                  stroke="#20221e"
                />
                <text x="331" y={y + 5} textAnchor="middle" fill="#20221e">
                  {to}
                </text>
              </g>
            </g>
          );
        })}
      </svg>
      <figcaption>
        {outgoing.length
          ? tr(
              'Label panah: baca / tulis dan arah gerak.',
              'Arrow labels show the read symbol, write symbol and direction.',
            )
          : tr(
              'State ini tidak mempunyai transisi keluar.',
              'This state has no outgoing transitions.',
            )}
      </figcaption>
    </figure>
  );
}
