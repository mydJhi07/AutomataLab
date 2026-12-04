import type { ChapterId } from '../../content/types';

// Small editorial illustrations for the four chapter cards. Decorative: the card text carries the meaning.
function Cell({
  x,
  y,
  s,
  fill = 'var(--paper)',
  w = 34,
  ink = false,
}: {
  x: number;
  y: number;
  s: string;
  fill?: string;
  w?: number;
  ink?: boolean;
}) {
  return (
    <g>
      <rect x={x + 3} y={y + 3} width={w} height={38} fill="var(--ink)" />
      <rect x={x} y={y} width={w} height={38} fill={fill} stroke="var(--ink)" strokeWidth="2.5" />
      <text
        x={x + w / 2}
        y={y + 26}
        textAnchor="middle"
        className={'ca-sym' + (ink ? ' on-ink' : '')}
      >
        {s}
      </text>
    </g>
  );
}

export function ChapterArt({ id }: { id: ChapterId }) {
  return (
    <svg viewBox="0 0 240 140" className="chapter-svg" aria-hidden="true" focusable="false">
      <defs>
        <pattern id={'dots-' + id} width="8" height="8" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.2" fill="var(--ink)" opacity=".22" />
        </pattern>
      </defs>
      <rect width="240" height="140" fill={'url(#dots-' + id + ')'} />
      {id === 'understand' && (
        <g>
          <Cell x={42} y={22} s="a" fill="var(--paper)" />
          <Cell x={78} y={22} s="B" fill="var(--purple)" />
          <text x="132" y="48" className="ca-sym">
            →
          </text>
          <Cell x={156} y={22} s="a" />
          <Cell x={192} y={22} s="b" fill="var(--green)" w={34} />
          <path d="M42 74 H112" stroke="var(--ink)" strokeWidth="2.5" />
          <path d="M156 74 H226" stroke="var(--ink)" strokeWidth="2.5" />
          <rect x="50" y="86" width="140" height="34" fill="var(--ink)" />
          <text x="120" y="109" textAnchor="middle" className="ca-label on-ink">
            αAβ → αγβ
          </text>
          <text x="59" y="18" textAnchor="middle" className="ca-tiny">
            α
          </text>
          <text x="95" y="18" textAnchor="middle" className="ca-tiny">
            A
          </text>
          <text x="209" y="18" textAnchor="middle" className="ca-tiny">
            γ
          </text>
        </g>
      )}
      {id === 'compare' && (
        <g>
          <rect
            x="14"
            y="10"
            width="212"
            height="120"
            rx="14"
            fill="var(--purple)"
            stroke="var(--ink)"
            strokeWidth="2.5"
          />
          <rect
            x="34"
            y="34"
            width="150"
            height="86"
            rx="12"
            fill="var(--blue)"
            stroke="var(--ink)"
            strokeWidth="2.5"
          />
          <rect
            x="52"
            y="58"
            width="90"
            height="52"
            rx="10"
            fill="var(--yellow)"
            stroke="var(--ink)"
            strokeWidth="2.5"
          />
          <text x="97" y="90" textAnchor="middle" className="ca-label">
            REG
          </text>
          <text x="163" y="56" textAnchor="middle" className="ca-label">
            CFL
          </text>
          <text x="205" y="30" textAnchor="middle" className="ca-label">
            CSL
          </text>
          <text x="205" y="112" textAnchor="middle" className="ca-tiny">
            aⁿbⁿcⁿ
          </text>
        </g>
      )}
      {id === 'derive' && (
        <g>
          {[
            ['S', 14],
            ['aBC', 26],
            ['abC', 38],
            ['abc', 50],
          ].map(([s, y], i) => (
            <g key={i} transform={`translate(${14 + i * 54} ${Number(y)})`}>
              <rect x="3" y="3" width="44" height="30" fill="var(--ink)" />
              <rect
                width="44"
                height="30"
                fill={i === 3 ? 'var(--green)' : 'var(--paper)'}
                stroke="var(--ink)"
                strokeWidth="2.5"
              />
              <text x="22" y="21" textAnchor="middle" className="ca-small">
                {s}
              </text>
              {i < 3 && (
                <text x="50" y="32" className="ca-small">
                  ⇒
                </text>
              )}
            </g>
          ))}
          <rect x="30" y="100" width="180" height="28" fill="var(--ink)" />
          <text x="120" y="119" textAnchor="middle" className="ca-label on-ink">
            S ⇒* aabbcc
          </text>
        </g>
      )}
      {id === 'recognize' && (
        <g>
          {[...'⊢abc⊣'].map((s, i) => (
            <Cell
              key={i}
              x={22 + i * 40}
              y={30}
              s={s}
              fill={i === 0 || i === 4 ? 'var(--ink)' : i === 2 ? 'var(--yellow)' : 'var(--paper)'}
              ink={i === 0 || i === 4}
            />
          ))}
          <path d="M119 104 L119 76" stroke="var(--ink)" strokeWidth="3" />
          <path d="M111 84 L119 72 L127 84 Z" fill="var(--ink)" />
          <rect
            x="82"
            y="104"
            width="74"
            height="28"
            fill="var(--purple)"
            stroke="var(--ink)"
            strokeWidth="2.5"
          />
          <text x="119" y="123" textAnchor="middle" className="ca-small">
            findB
          </text>
        </g>
      )}
    </svg>
  );
}
