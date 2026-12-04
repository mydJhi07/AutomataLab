import { useId, useMemo } from 'react';
import { useTranslation } from '../../config/language';
import { analyzeGrammar, grammarPresets, parseGrammar, showRule } from '../../engines/grammar';
import { abc, canonicalDerivation, stepRoles } from '../../content/derivations';
import type { FigureKey } from '../../content/types';
import { DerivationPlayer } from '../DerivationPlayer';
import { LbaLab } from '../labs/LbaLab';
import { Legend, Tiles, type TileRole } from './Tiles';

const V = abc.variables;
const ink = 'currentColor';

function Arrowhead({ id }: { id: string }) {
  return (
    <defs>
      <marker
        id={id}
        viewBox="0 0 10 10"
        refX="9"
        refY="5"
        markerWidth="7"
        markerHeight="7"
        orient="auto-start-reverse"
      >
        <path d="M0 0 L10 5 L0 10 Z" fill={ink} />
      </marker>
    </defs>
  );
}

function AlphabetFigure() {
  const tr = useTranslation();
  const cases: [string, boolean, string, string][] = [
    ['abc', true, 'n = 1', 'n = 1'],
    ['aabbcc', true, 'n = 2', 'n = 2'],
    ['aabcc', false, 'b kurang', 'too few b'],
    ['abcabc', false, 'urutan salah', 'wrong order'],
  ];
  return (
    <div className="fig-alphabet">
      <div className="fig-block">
        <span className="micro">Σ</span>
        <span className="set">
          {'{'} <Tiles symbols={['a', 'b', 'c']} size="sm" /> {'}'}
        </span>
      </div>
      <div className="fig-block">
        <span className="micro">w = aabbcc · |w| = 6</span>
        <Tiles symbols={[...'aabbcc']} numbered />
      </div>
      <ul className="membership-list">
        {cases.map(([w, ok, id, en]) => (
          <li key={w} className={ok ? 'yes' : 'no'}>
            <code className="sym">{w}</code>
            <span>{ok ? '∈' : '∉'} L_abc</span>
            <small>{tr(id, en)}</small>
          </li>
        ))}
      </ul>
    </div>
  );
}

function GrammarParts() {
  const tr = useTranslation();
  const parts: [string, string, string, string][] = [
    ['V', '{ S, B, C }', 'nonterminal', 'nonterminals'],
    ['Σ', '{ a, b, c }', 'terminal', 'terminals'],
    [
      'P',
      'S → aSBC | aBC\nCB → BC\naB → ab   bB → bb\nbC → bc   cC → cc',
      'produksi',
      'productions',
    ],
    ['S', 'S', 'simbol awal', 'start symbol'],
  ];
  return (
    <div className="fig-parts">
      {parts.map(([k, v, id, en], i) => (
        <div key={k} className={'part part-' + i}>
          <b>{k}</b>
          <pre>{v}</pre>
          <span className="micro">{tr(id, en)}</span>
        </div>
      ))}
    </div>
  );
}

function StepRows({
  count,
  grammar = abc,
  from = 0,
}: {
  count: number;
  grammar?: typeof abc;
  from?: number;
}) {
  const steps = useMemo(
    () => canonicalDerivation(2, grammar).slice(from, from + count),
    [count, grammar, from],
  );
  return (
    <ol className="fig-steps">
      {steps.map((s, i) => {
        const r = stepRoles(grammar, s);
        return (
          <li key={i}>
            <Tiles symbols={s.before} variables={grammar.variables} roles={r.before} size="sm" />
            <span className="step-arrow">⇒</span>
            <Tiles symbols={s.after} variables={grammar.variables} roles={r.after} size="sm" />
            <code className="sym">{showRule(r.rule)}</code>
          </li>
        );
      })}
    </ol>
  );
}

function ContextWindow() {
  const tr = useTranslation();
  return (
    <div className="fig-context">
      <div className="ctx-rule">
        <div className="ctx-col">
          <Tiles
            symbols={['a', 'B']}
            variables={V}
            roles={
              new Map<number, TileRole>([
                [0, 'left-context'],
                [1, 'target'],
              ])
            }
            size="lg"
          />
          <span className="ctx-labels">
            <span>α</span>
            <span>A</span>
          </span>
        </div>
        <span className="ctx-arrow">→</span>
        <div className="ctx-col">
          <Tiles
            symbols={['a', 'b']}
            variables={V}
            roles={
              new Map<number, TileRole>([
                [0, 'left-context'],
                [1, 'new'],
              ])
            }
            size="lg"
          />
          <span className="ctx-labels">
            <span>α</span>
            <span>γ</span>
          </span>
        </div>
      </div>
      <p className="ctx-note">
        🔒{' '}
        {tr(
          'α = a terkunci: harus ada dan tetap ada. β = ε (kosong).',
          'α = a is locked: it must be present and stays. β = ε (empty).',
        )}
      </p>
      <div className="ctx-flip" aria-hidden="true">
        <span className="tile t role-left-context">a</span>
        <span className="tile flip">
          <span className="face front">B</span>
          <span className="face back">b</span>
        </span>
      </div>
    </div>
  );
}

function ContextNeed() {
  const tr = useTranslation();
  const m = useId();
  return (
    <svg
      className="fig-svg"
      viewBox="0 0 640 230"
      role="img"
      aria-label={tr(
        'Perbandingan pemasangan dua blok dan tiga blok',
        'Pairing two blocks versus three blocks',
      )}
    >
      <Arrowhead id={m} />
      <text x="150" y="22" textAnchor="middle" className="svg-title">
        CFG · aⁿbⁿ
      </text>
      {[...'aabb'].map((s, i) => (
        <g key={i}>
          <rect
            x={60 + i * 46}
            y={110}
            width="40"
            height="44"
            className={'svg-tile ' + (s === 'a' ? 'fill-yellow' : 'fill-blue')}
          />
          <text x={80 + i * 46} y={139} textAnchor="middle" className="svg-sym">
            {s}
          </text>
        </g>
      ))}
      <path d="M80 104 C80 50, 218 50, 218 104" fill="none" stroke={ink} strokeWidth="2" />
      <path d="M126 104 C126 72, 172 72, 172 104" fill="none" stroke={ink} strokeWidth="2" />
      <text x="150" y="190" textAnchor="middle" className="svg-note">
        {tr('S → aSb: pasangan bersarang', 'S → aSb: nested pairs')}
      </text>
      <line x1="320" y1="30" x2="320" y2="210" stroke={ink} strokeDasharray="4 5" />
      <text x="480" y="22" textAnchor="middle" className="svg-title">
        CSG · aⁿbⁿcⁿ
      </text>
      {[...'aaBCBC'].map((s, i) => (
        <g key={i}>
          <rect
            x={345 + i * 46}
            y={110}
            width="40"
            height="44"
            className={'svg-tile ' + (s === 'a' ? 'fill-yellow' : 'fill-purple')}
          />
          <text x={365 + i * 46} y={139} textAnchor="middle" className="svg-sym">
            {s}
          </text>
        </g>
      ))}
      <path
        d="M503 160 C503 182, 457 182, 457 160"
        fill="none"
        stroke={ink}
        strokeWidth="2"
        markerEnd={'url(#' + m + ')'}
      />
      <text x="480" y="203" textAnchor="middle" className="svg-note">
        CB → BC
      </text>
      <path
        d="M365 104 C375 74, 400 74, 411 104"
        fill="none"
        stroke={ink}
        strokeWidth="2"
        markerEnd={'url(#' + m + ')'}
      />
      <text x="392" y="66" textAnchor="middle" className="svg-note">
        aB → ab
      </text>
      <text x="480" y="90" textAnchor="start" className="svg-note" dx="40">
        {tr('penanda B, C', 'markers B, C')}
      </text>
    </svg>
  );
}

function Noncontracting() {
  const preset = grammarPresets.find((p) => p.id === 'abc-strict')!;
  const g = useMemo(
    () => parseGrammar(preset.terminals, preset.variables, preset.start, preset.rules),
    [preset],
  );
  const tr = useTranslation();
  const chain = useMemo(() => {
    const names = ['CB→CZ', 'CZ→WZ', 'WZ→WC', 'WC→BC'];
    let form = ['C', 'B'];
    return names.map((n) => {
      const rule = g.rules.findIndex((r) => r.left.join('') + '→' + r.right.join('') === n);
      const s = { before: form, after: [] as string[], rule, position: 0 };
      s.after = [...form];
      const rr = g.rules[rule]!;
      s.after = [...rr.right];
      form = s.after;
      return s;
    });
  }, [g]);
  return (
    <div className="fig-chain">
      <div className="chain-head">
        <Tiles
          symbols={['C', 'B']}
          variables={g.variables}
          roles={
            new Map([
              [0, 'whole'],
              [1, 'whole'],
            ])
          }
          size="lg"
        />
        <span className="ctx-arrow">→</span>
        <Tiles
          symbols={['B', 'C']}
          variables={g.variables}
          roles={
            new Map([
              [0, 'new'],
              [1, 'new'],
            ])
          }
          size="lg"
        />
        <span className="micro">
          {tr('satu aturan non-contracting', 'one noncontracting rule')}
        </span>
      </div>
      <ol className="fig-steps">
        {chain.map((s, i) => {
          const r = stepRoles(g, s);
          return (
            <li key={i}>
              <Tiles symbols={s.before} variables={g.variables} roles={r.before} size="sm" />
              <span className="step-arrow">⇒</span>
              <Tiles symbols={s.after} variables={g.variables} roles={r.after} size="sm" />
              <code className="sym">{showRule(r.rule)}</code>
            </li>
          );
        })}
      </ol>
      <span className="micro">
        {tr(
          'empat aturan kontekstual (W, Z nonterminal baru)',
          'four contextual rules (W, Z are fresh nonterminals)',
        )}
      </span>
    </div>
  );
}

function Machines() {
  const tr = useTranslation();
  const m = useId();
  const box = (x: number, label: string) => (
    <g>
      <rect
        x={x}
        y={70}
        width="120"
        height="62"
        className="svg-tile fill-paper"
        strokeWidth="2.5"
      />
      <circle cx={x + 34} cy={101} r="13" className="svg-line" />
      <circle cx={x + 86} cy={101} r="13" className="svg-line" />
      <circle cx={x + 86} cy={101} r="9" className="svg-line" />
      <path d={`M${x + 47} 101 H${x + 71}`} className="svg-line" markerEnd={'url(#' + m + ')'} />
      <text x={x + 60} y={62} textAnchor="middle" className="svg-note">
        {label}
      </text>
    </g>
  );
  return (
    <svg
      className="fig-svg"
      viewBox="0 0 660 260"
      role="img"
      aria-label={tr('FA, PDA dan LBA', 'FA, PDA and LBA')}
    >
      <Arrowhead id={m} />
      <text x="90" y="24" textAnchor="middle" className="svg-title">
        FA
      </text>
      {box(30, tr('kontrol berhingga', 'finite control'))}
      <text x="90" y="170" textAnchor="middle" className="svg-note">
        {tr('memori: state saja', 'memory: state only')}
      </text>
      <text x="90" y="192" textAnchor="middle" className="svg-note">
        REG · a*b*
      </text>

      <text x="320" y="24" textAnchor="middle" className="svg-title">
        PDA
      </text>
      {box(230, tr('kontrol berhingga', 'finite control'))}
      {['Z', 'A', 'A'].map((s, i) => (
        <g key={i}>
          <rect x={372} y={128 - i * 26} width="36" height="26" className="svg-tile fill-blue" />
          <text x={390} y={146 - i * 26} textAnchor="middle" className="svg-sym-sm">
            {s}
          </text>
        </g>
      ))}
      <path d="M350 101 H368" className="svg-line" markerEnd={'url(#' + m + ')'} />
      <text x="390" y="72" textAnchor="middle" className="svg-note">
        stack
      </text>
      <text x="320" y="192" textAnchor="middle" className="svg-note">
        CFL · aⁿbⁿ
      </text>

      <text x="555" y="24" textAnchor="middle" className="svg-title">
        LBA
      </text>
      {box(495, tr('kontrol berhingga', 'finite control'))}
      {[...'⊢aabbcc⊣'].map((s, i) => (
        <g key={i}>
          <rect
            x={455 + i * 24}
            y={160}
            width="24"
            height="30"
            className={
              'svg-tile ' +
              (i === 0 || i === 7 ? 'fill-ink' : i === 3 ? 'fill-yellow' : 'fill-paper')
            }
          />
          <text
            x={467 + i * 24}
            y={181}
            textAnchor="middle"
            className={'svg-sym-sm' + (i === 0 || i === 7 ? ' on-ink' : '')}
          >
            {s}
          </text>
        </g>
      ))}
      <path d="M531 132 L531 156" className="svg-line" markerEnd={'url(#' + m + ')'} />
      <text x="551" y="214" textAnchor="middle" className="svg-note">
        {tr('pita = panjang input', 'tape = input length')}
      </text>
      <text x="551" y="236" textAnchor="middle" className="svg-note">
        CSL · aⁿbⁿcⁿ
      </text>
    </svg>
  );
}

function Comparison() {
  const tr = useTranslation();
  const rows: [string, string, string, string, string][] = [
    [
      'Aturan produksi',
      'Production rules',
      'A → wB | w (satu arah)',
      'A → v',
      'αAβ → αγβ  /  |u| ≤ |v|',
    ],
    [
      'Ketergantungan konteks',
      'Context dependency',
      'tidak ada · none',
      'tidak ada · none',
      'ya · yes (α, β)',
    ],
    [
      'Kekuatan ekspresif',
      'Expressive power',
      'terendah · lowest',
      'menengah · middle',
      'tertinggi dari ketiganya · highest of the three',
    ],
    ['Kelas bahasa', 'Language class', 'REG (Type 3)', 'CFL (Type 2)', 'CSL (Type 1)'],
    [
      'Model automata',
      'Automaton',
      'Finite automaton',
      'Nondeterministic PDA',
      'Nondeterministic LBA',
    ],
    [
      'Model memori',
      'Memory model',
      'state berhingga · finite states',
      'stack tak terbatas · unbounded stack',
      'pita O(n) baca-tulis · O(n) read/write tape',
    ],
    ['Contoh bahasa', 'Example language', 'a*b*', 'aⁿbⁿ', 'aⁿbⁿcⁿ'],
    [
      'Membership',
      'Membership',
      'O(n) waktu · time (DFA)',
      'O(n³) waktu · time (CYK)',
      'decidable, PSPACE-complete',
    ],
    [
      'Keterbatasan',
      'Limitations',
      'tidak dapat menghitung tak terbatas · cannot count',
      'satu stack: satu pencocokan · one matching',
      'mahal; kekosongan undecidable · costly; emptiness undecidable',
    ],
  ];
  return (
    <div
      className="table-scroll"
      tabIndex={0}
      role="region"
      aria-label={tr('Tabel perbandingan', 'Comparison table')}
    >
      <table className="compare-table">
        <thead>
          <tr>
            <th scope="col">{tr('Dimensi', 'Dimension')}</th>
            <th scope="col" className="c-reg">
              Regular
            </th>
            <th scope="col" className="c-cfg">
              Context-Free
            </th>
            <th scope="col" className="c-csg">
              Context-Sensitive
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([id, en, ...cells]) => (
            <tr key={en}>
              <th scope="row">{tr(id, en)}</th>
              {cells.map((c, i) => (
                <td key={i}>{c}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Hierarchy() {
  const tr = useTranslation();
  return (
    <svg
      className="fig-svg"
      viewBox="0 0 640 380"
      role="img"
      aria-label={tr(
        'Hierarki Chomsky sebagai himpunan bersarang',
        'The Chomsky hierarchy as nested sets',
      )}
    >
      <rect x="10" y="10" width="620" height="360" rx="26" className="svg-ring ring-0" />
      <rect x="40" y="58" width="560" height="296" rx="22" className="svg-ring ring-1" />
      <rect x="70" y="106" width="500" height="232" rx="18" className="svg-ring ring-2" />
      <rect x="100" y="154" width="440" height="168" rx="14" className="svg-ring ring-3" />
      <text x="28" y="40" className="svg-title">
        Type 0 · RE
      </text>
      <text x="612" y="40" textAnchor="end" className="svg-note">
        {tr('mesin Turing (sekilas)', 'Turing machines (mention only)')}
      </text>
      <text x="58" y="88" className="svg-title">
        Type 1 · CSL
      </text>
      <text x="582" y="88" textAnchor="end" className="svg-note">
        NLBA · aⁿbⁿcⁿ, ww
      </text>
      <text x="88" y="136" className="svg-title">
        Type 2 · CFL
      </text>
      <text x="552" y="136" textAnchor="end" className="svg-note">
        NPDA · aⁿbⁿ, wwᴿ
      </text>
      <text x="118" y="184" className="svg-title">
        Type 3 · REG
      </text>
      <text x="522" y="184" textAnchor="end" className="svg-note">
        FA · a*b*
      </text>
      <text x="320" y="250" textAnchor="middle" className="svg-big">
        REG ⊊ CFL ⊊ CSL ⊊ RE
      </text>
      <text x="320" y="280" textAnchor="middle" className="svg-note">
        {tr(
          'setiap cincin memuat semua cincin di dalamnya',
          'each ring contains every ring inside it',
        )}
      </text>
    </svg>
  );
}

function Pumping() {
  const tr = useTranslation();
  const blocks: [string, string][] = [
    ['a', 'fill-yellow'],
    ['b', 'fill-blue'],
    ['c', 'fill-green'],
  ];
  return (
    <svg
      className="fig-svg"
      viewBox="0 0 640 200"
      role="img"
      aria-label={tr('Jendela pemompaan pada a^p b^p c^p', 'Pumping window on a^p b^p c^p')}
    >
      {blocks.map(([s, fill], b) => (
        <g key={s}>
          {Array.from({ length: 6 }, (_, i) => (
            <g key={i}>
              <rect
                x={20 + (b * 6 + i) * 33}
                y={70}
                width="31"
                height="40"
                className={'svg-tile ' + fill}
              />
              <text x={35.5 + (b * 6 + i) * 33} y={97} textAnchor="middle" className="svg-sym-sm">
                {s}
              </text>
            </g>
          ))}
          <text x={20 + b * 198 + 99} y={135} textAnchor="middle" className="svg-note">
            {s}ᵖ
          </text>
        </g>
      ))}
      <g className="pump-window">
        <rect x="150" y="58" width="198" height="64" rx="4" className="svg-window" />
        <text x="249" y="48" textAnchor="middle" className="svg-note">
          vxy · |vxy| ≤ p
        </text>
      </g>
      <text x="320" y="175" textAnchor="middle" className="svg-note">
        {tr(
          'Jendela selebar p hanya menyentuh paling banyak dua blok berdampingan.',
          'A window of width p touches at most two neighbouring blocks.',
        )}
      </text>
    </svg>
  );
}

function RuleAnatomy() {
  const tr = useTranslation();
  const g = abc;
  const steps = useMemo(() => canonicalDerivation(2), []);
  const s = steps.find((x) => g.rules[x.rule]!.left.join('') === 'bC')!;
  const r = stepRoles(g, s);
  return (
    <div className="fig-anatomy">
      <div className="anatomy-rule">
        <span className="part-lhs">
          <span className="tile t role-left-context">b</span>
          <span className="tile nt role-target">C</span>
          <small>LHS · αAβ</small>
        </span>
        <span className="ctx-arrow">→</span>
        <span className="part-rhs">
          <span className="tile t role-left-context">b</span>
          <span className="tile t role-new">c</span>
          <small>RHS · αγβ</small>
        </span>
        <dl className="anatomy-key">
          <div>
            <dt>α</dt>
            <dd>b</dd>
          </div>
          <div>
            <dt>A</dt>
            <dd>C</dd>
          </div>
          <div>
            <dt>β</dt>
            <dd>ε</dd>
          </div>
          <div>
            <dt>γ</dt>
            <dd>c</dd>
          </div>
        </dl>
      </div>
      <div className="anatomy-apply">
        <Tiles symbols={s.before} variables={V} roles={r.before} numbered />
        <span className="step-arrow">⇒</span>
        <Tiles symbols={s.after} variables={V} roles={r.after} numbered />
      </div>
      <Legend
        items={[
          ['left-context', tr('konteks α', 'context α')],
          ['target', 'A'],
          ['new', 'γ'],
        ]}
      />
    </div>
  );
}

function Occurrences() {
  const tr = useTranslation();
  const form = [...'aaBCBC'];
  return (
    <div className="fig-occ">
      <div className="occ-row">
        <span className="micro">aB → ab @2</span>
        <Tiles
          symbols={form}
          variables={V}
          roles={
            new Map<number, TileRole>([
              [1, 'left-context'],
              [2, 'target'],
            ])
          }
          numbered
        />
      </div>
      <div className="occ-row">
        <span className="micro">CB → BC @4</span>
        <Tiles
          symbols={form}
          variables={V}
          roles={
            new Map<number, TileRole>([
              [3, 'whole'],
              [4, 'whole'],
            ])
          }
          numbered
        />
      </div>
      <div className="occ-row dim">
        <span className="micro">aB @4?</span>
        <Tiles
          symbols={form}
          variables={V}
          roles={
            new Map<number, TileRole>([
              [3, 'dim'],
              [4, 'dim'],
            ])
          }
          numbered
        />
        <small>
          {tr(
            'B di posisi 5 didahului C, bukan a: tidak cocok',
            'The B at position 5 follows C, not a: no match',
          )}
        </small>
      </div>
    </div>
  );
}

function AbcRoles() {
  const tr = useTranslation();
  const report = useMemo(() => analyzeGrammar(abc), []);
  const role = (left: string) =>
    left === 'S'
      ? tr('bangkitkan', 'generate')
      : left === 'CB'
        ? tr('urutkan', 'sort')
        : tr('terminalisasi', 'terminalise');
  return (
    <div
      className="table-scroll"
      tabIndex={0}
      role="region"
      aria-label={tr('Validasi aturan', 'Rule validation')}
    >
      <table className="compare-table">
        <thead>
          <tr>
            <th scope="col">{tr('Aturan', 'Rule')}</th>
            <th scope="col">{tr('Peran', 'Role')}</th>
            <th scope="col">|u| → |v|</th>
            <th scope="col">{tr('Kontekstual', 'Contextual')}</th>
            <th scope="col">Non-contracting</th>
          </tr>
        </thead>
        <tbody>
          {report.rules.map((r) => {
            const sp = r.splits[0];
            return (
              <tr key={showRule(r.rule)}>
                <th scope="row">
                  <code className="sym">{showRule(r.rule)}</code>
                </th>
                <td>{role(r.rule.left.join(''))}</td>
                <td>
                  {r.rule.left.length} → {r.rule.right.length}
                </td>
                <td>
                  {sp
                    ? '✓ α=' +
                      (sp.alpha.join('') || 'ε') +
                      ', A=' +
                      sp.target +
                      ', β=' +
                      (sp.beta.join('') || 'ε')
                    : '✗'}
                </td>
                <td>{r.nonContracting ? '✓' : '✗'}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function Growth() {
  const tr = useTranslation();
  const steps = useMemo(() => canonicalDerivation(3), []);
  const lengths = [1, ...steps.map((s) => s.after.length)];
  const w = 600,
    h = 220,
    pad = 34;
  const bw = (w - pad * 2) / lengths.length;
  const max = 9;
  const phase = (i: number) => (i === 0 ? 'start' : i <= 3 ? 'gen' : i <= 6 ? 'sort' : 'term');
  return (
    <figure className="fig-growth">
      <svg
        className="fig-svg"
        viewBox={`0 0 ${w} ${h}`}
        role="img"
        aria-label={
          tr(
            'Panjang bentuk sentensial per langkah untuk n = 3: ',
            'Sentential-form length per step for n = 3: ',
          ) + lengths.join(', ')
        }
      >
        {[0, 3, 6, 9].map((y) => (
          <g key={y}>
            <line
              x1={pad}
              x2={w - pad / 2}
              y1={h - pad - (y / max) * (h - pad * 2)}
              y2={h - pad - (y / max) * (h - pad * 2)}
              className="svg-grid"
            />
            <text
              x={pad - 8}
              y={h - pad - (y / max) * (h - pad * 2) + 4}
              textAnchor="end"
              className="svg-axis"
            >
              {y}
            </text>
          </g>
        ))}
        {lengths.map((L, i) => (
          <rect
            key={i}
            x={pad + i * bw + 3}
            width={bw - 6}
            y={h - pad - (L / max) * (h - pad * 2)}
            height={(L / max) * (h - pad * 2)}
            className={'bar bar-' + phase(i)}
          />
        ))}
        {lengths.map((_, i) => (
          <text
            key={i}
            x={pad + i * bw + bw / 2}
            y={h - pad + 16}
            textAnchor="middle"
            className="svg-axis"
          >
            {i}
          </text>
        ))}
        <text x={w / 2} y={h - 2} textAnchor="middle" className="svg-axis">
          {tr('langkah', 'step')}
        </text>
      </svg>
      <span className="tile-legend">
        <span>
          <i className="swatch bar-gen" />
          {tr('bangkitkan (3)', 'generate (3)')}
        </span>
        <span>
          <i className="swatch bar-sort" />
          {tr('urutkan (3)', 'sort (3)')}
        </span>
        <span>
          <i className="swatch bar-term" />
          {tr('terminalisasi (6)', 'terminalise (6)')}
        </span>
      </span>
    </figure>
  );
}

function LbaAnatomy() {
  const tr = useTranslation();
  const m = useId();
  const cells = [...'⊢aabbcc⊣'];
  return (
    <svg
      className="fig-svg"
      viewBox="0 0 640 250"
      role="img"
      aria-label={tr(
        'Anatomi LBA: pita berbatas, head, dan kontrol berhingga',
        'LBA anatomy: bounded tape, head and finite control',
      )}
    >
      <Arrowhead id={m} />
      {cells.map((s, i) => {
        const end = i === 0 || i === cells.length - 1;
        return (
          <g key={i}>
            <rect
              x={80 + i * 54}
              y={40}
              width="54"
              height="58"
              className={'svg-tile ' + (end ? 'fill-ink' : i === 1 ? 'fill-yellow' : 'fill-paper')}
              strokeWidth="2.5"
            />
            <text
              x={107 + i * 54}
              y={78}
              textAnchor="middle"
              className={'svg-sym' + (end ? ' on-ink' : '')}
            >
              {s}
            </text>
          </g>
        );
      })}
      <text x="107" y="30" textAnchor="middle" className="svg-note">
        ⊢
      </text>
      <text x="539" y="30" textAnchor="middle" className="svg-note">
        ⊣
      </text>
      <path
        d="M161 140 L161 106"
        className="svg-line"
        markerEnd={'url(#' + m + ')'}
        strokeWidth="2.5"
      />
      <rect
        x="96"
        y="142"
        width="132"
        height="64"
        className="svg-tile fill-purple"
        strokeWidth="2.5"
      />
      <text x="162" y="168" textAnchor="middle" className="svg-note">
        {tr('kontrol', 'control')}
      </text>
      <text x="162" y="192" textAnchor="middle" className="svg-sym-sm">
        q0
      </text>
      <text x="300" y="160" className="svg-note">
        {tr('head baca/tulis ↔ satu sel', 'read/write head ↔ one cell')}
      </text>
      <text x="300" y="184" className="svg-note">
        {tr('n = 6 sel data + 2 penanda', 'n = 6 data cells + 2 markers')}
      </text>
      <text x="300" y="208" className="svg-note">
        {tr('head tidak pernah melewati ⊢ atau ⊣', 'the head never passes ⊢ or ⊣')}
      </text>
    </svg>
  );
}

function Bounds() {
  const tr = useTranslation();
  const raw = [...'aabbccXYZ'];
  return (
    <div className="fig-bounds">
      <div>
        <span className="micro">{tr('3n sel (c = 3)', '3n cells (c = 3)')}</span>
        <span className="tiles tiles-sm">
          {raw.map((s, i) => (
            <span
              key={i}
              className={'tile t' + (Math.floor(i / 3) % 2 ? ' role-left-context' : '')}
            >
              {s}
            </span>
          ))}
        </span>
      </div>
      <span className="ctx-arrow">⇒</span>
      <div>
        <span className="micro">{tr('n sel, simbol tuple', 'n cells, tuple symbols')}</span>
        <span className="tiles tiles-sm">
          {[0, 1, 2].map((k) => (
            <span key={k} className={'tile t tuple' + (k % 2 ? ' role-left-context' : '')}>
              {raw.slice(k * 3, k * 3 + 3).join('')}
            </span>
          ))}
        </span>
      </div>
    </div>
  );
}

function Configuration() {
  const tr = useTranslation();
  const cells = [...'⊢XXYbZc⊣'];
  return (
    <div className="fig-config">
      <code className="sym config-line">
        ⊢ X X Y <b>findB</b> b Z c ⊣
      </code>
      <span className="tiles tiles-md lba-tape">
        {cells.map((s, i) => (
          <span
            key={i}
            className={
              'tile t' +
              (i === 0 || i === 7 ? ' role-marker' : '') +
              (i === 4 ? ' role-head' : '') +
              ('XYZ'.includes(s) ? ' role-mark' : '')
            }
          >
            {s}
          </span>
        ))}
      </span>
      <span className="micro">
        {tr(
          'state: findB · head: sel 4 · pita: ⊢XXYbZc⊣',
          'state: findB · head: cell 4 · tape: ⊢XXYbZc⊣',
        )}
      </span>
    </div>
  );
}

function CsgLba() {
  const tr = useTranslation();
  const m = useId();
  return (
    <svg
      className="fig-svg"
      viewBox="0 0 640 230"
      role="img"
      aria-label={tr(
        'Dua arah konstruksi antara CSG dan NLBA',
        'Both constructions between CSGs and NLBAs',
      )}
    >
      <Arrowhead id={m} />
      <rect
        x="20"
        y="70"
        width="190"
        height="90"
        className="svg-tile fill-yellow"
        strokeWidth="2.5"
      />
      <text x="115" y="108" textAnchor="middle" className="svg-title">
        CSG G
      </text>
      <text x="115" y="134" textAnchor="middle" className="svg-note">
        |u| ≤ |v|
      </text>
      <rect
        x="430"
        y="70"
        width="190"
        height="90"
        className="svg-tile fill-purple"
        strokeWidth="2.5"
      />
      <text x="525" y="108" textAnchor="middle" className="svg-title">
        NLBA M
      </text>
      <text x="525" y="134" textAnchor="middle" className="svg-note">
        ⊢ w ⊣
      </text>
      <path d="M214 92 H426" className="svg-line" strokeWidth="2.5" markerEnd={'url(#' + m + ')'} />
      <text x="320" y="82" textAnchor="middle" className="svg-note">
        {tr('derivasi mundur di pita', 'reverse derivation on tape')}
      </text>
      <path
        d="M426 140 H214"
        className="svg-line dashed"
        strokeWidth="2.5"
        markerEnd={'url(#' + m + ')'}
      />
      <text x="320" y="164" textAnchor="middle" className="svg-note">
        {tr('jejak ganda meniru δ', 'double track mimics δ')}
      </text>
      <text x="320" y="210" textAnchor="middle" className="svg-big-sm">
        L(G) = L(M) = CSL
      </text>
    </svg>
  );
}

export function Figure({ id }: { id: FigureKey }) {
  const tr = useTranslation();
  switch (id) {
    case 'alphabet':
      return <AlphabetFigure />;
    case 'grammar-parts':
      return <GrammarParts />;
    case 'derivation-steps':
      return <StepRows count={3} />;
    case 'context-window':
      return <ContextWindow />;
    case 'context-need':
      return <ContextNeed />;
    case 'noncontracting':
      return <Noncontracting />;
    case 'machines':
      return <Machines />;
    case 'comparison':
      return <Comparison />;
    case 'hierarchy':
      return <Hierarchy />;
    case 'pumping':
      return <Pumping />;
    case 'rule-anatomy':
      return <RuleAnatomy />;
    case 'occurrences':
      return <Occurrences />;
    case 'abc-roles':
      return <AbcRoles />;
    case 'walkthrough':
      return (
        <DerivationPlayer
          grammar={abc}
          steps={canonicalDerivation(2)}
          title={tr('Derivasi aabbcc', 'Derivation of aabbcc')}
        />
      );
    case 'growth':
      return <Growth />;
    case 'lba-anatomy':
      return <LbaAnatomy />;
    case 'bounds':
      return <Bounds />;
    case 'configuration':
      return <Configuration />;
    case 'lba-run':
      return <LbaLab compact />;
    case 'csg-lba':
      return <CsgLba />;
  }
}
