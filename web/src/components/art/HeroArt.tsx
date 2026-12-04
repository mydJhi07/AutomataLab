import { useTranslation } from '../../config/language';

// The approved hero illustration with its text re-lettered for the CSG scope. The overlay uses the
// image's own pixel grid (1233 × 1008), so it stays registered at every size. Cover colours were
// sampled from the image. The tape shows a real configuration of the demo LBA on aabbcc
// (second round, state findB, head on the first unmarked b).
const tape: [number, number, string][] = [
  [95, 789, '⊢'],
  [172, 780, 'X'],
  [248, 774, 'X'],
  [325, 769, 'Y'],
  [400, 760, 'b'],
  [472, 752, 'Z'],
];

export function HeroArt() {
  const tr = useTranslation();
  const base = import.meta.env.BASE_URL;
  return (
    <figure className="hero-art">
      <img
        className="hero-poster"
        sizes="(max-width: 768px) 95vw, (max-width: 1360px) 48vw, 640px"
        srcSet={[480, 800, 1233]
          .map(
            (w) =>
              base + (w === 1233 ? 'art/hero.webp' : 'art/hero-' + w + '.webp') + ' ' + w + 'w',
          )
          .join(', ')}
        src={base + 'art/hero.webp'}
        width="1233"
        height="1008"
        fetchPriority="high"
        alt={tr(
          'Komputer retro yang menurunkan S ⇒* aabbcc, dengan pita LBA berbatas ⊢ X X Y b Z dan balon kata "Can context change a symbol?".',
          'A retro computer deriving S ⇒* aabbcc, with a bounded LBA tape ⊢ X X Y b Z and a speech bubble asking "Can context change a symbol?".',
        )}
      />
      <svg className="hero-overlay" viewBox="0 0 1233 1008" aria-hidden="true" focusable="false">
        <defs>
          <pattern
            id="hero-screen-dots"
            width="13"
            height="13"
            patternUnits="userSpaceOnUse"
            x="3"
            y="2"
          >
            <circle cx="6.5" cy="6.5" r="1.9" fill="rgb(150,170,100)" opacity=".55" />
          </pattern>
        </defs>
        {/* Speech bubble */}
        <rect x="778" y="64" width="322" height="172" fill="rgb(252,247,235)" />
        <g className="hero-bubble">
          <text x="939" y="116">
            CAN CONTEXT
          </text>
          <text x="939" y="170">
            CHANGE A
          </text>
          <text x="939" y="224">
            SYMBOL?
          </text>
        </g>
        {/* Monitor */}
        <rect x="426" y="362" width="292" height="138" fill="rgb(190,211,138)" />
        <rect x="426" y="362" width="292" height="138" fill="url(#hero-screen-dots)" />
        <g className="hero-screen">
          <text x="439" y="401" className="big">
            αAβ → αγβ
          </text>
          <text x="439" y="442">
            &gt; DERIVING...
          </text>
          <text x="439" y="486">
            S ⇒* aabbcc<tspan className="cursor">_</tspan>
          </text>
        </g>
        {/* Tape: rotate each cover with the strip */}
        {tape.map(([x, y, s], i) => (
          <g key={i} transform={`rotate(-2.6 ${x} ${y})`}>
            <rect
              x={x - 17}
              y={y - 21}
              width="34"
              height="42"
              fill={i === 4 ? 'rgb(254,216,62)' : 'rgb(252,247,235)'}
            />
            <text x={x} y={y + 12} className={'hero-cell' + (i === 4 ? ' head' : '')}>
              {s}
            </text>
          </g>
        ))}
        {/* Field note card */}
        <g transform="rotate(5.5 1070 746)">
          <rect x="1006" y="726" width="130" height="38" fill="rgb(252,249,241)" />
          <text x="1071" y="756" className="hero-note">
            |u| ≤ |v|
          </text>
        </g>
        {/* Bottom bar */}
        <rect x="20" y="955" width="420" height="38" fill="rgb(24,25,22)" />
        <text x="28" y="982" className="hero-bar">
          GRAMMAR → DERIVATION → RECOGNITION
        </text>
        <rect x="992" y="955" width="226" height="38" fill="rgb(24,25,22)" />
        <text x="1207" y="982" className="hero-bar end">
          TYPE-1 GRAMMAR
        </text>
      </svg>
    </figure>
  );
}
