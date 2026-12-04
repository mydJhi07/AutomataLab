import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from '../config/language';
import { showRule, type Grammar } from '../engines/grammar';
import { stepRoles, type TraceStep } from '../content/derivations';
import { Legend, Tiles } from './figures/Tiles';

const show = (xs: readonly string[]) => xs.join('') || 'ε';

export function DerivationPlayer({
  grammar,
  steps,
  title,
}: {
  grammar: Grammar;
  steps: TraceStep[];
  title?: string;
}) {
  const tr = useTranslation();
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const current = steps[index]!;
  const info = useMemo(() => stepRoles(grammar, current), [grammar, current]);
  useEffect(() => {
    if (!playing) return;
    if (index >= steps.length - 1) {
      setPlaying(false);
      return;
    }
    const t = window.setTimeout(() => setIndex((i) => i + 1), 1800);
    return () => window.clearTimeout(t);
  }, [playing, index, steps.length]);
  const { split, rule } = info;
  const delta = current.after.length - current.before.length;
  const why = !split
    ? tr(
        'Sisi kiri ' +
          show(rule.left) +
          ' cocok sebagai satu substring. Aturan ini non-contracting (|u| = ' +
          rule.left.length +
          ' ≤ |v| = ' +
          rule.right.length +
          ') tetapi tidak berbentuk αAβ → αγβ: seluruh sisi kiri ditulis ulang.',
        'The left side ' +
          show(rule.left) +
          ' matches as one substring. The rule is noncontracting (|u| = ' +
          rule.left.length +
          ' ≤ |v| = ' +
          rule.right.length +
          ') but not of the form αAβ → αγβ: the whole left side is rewritten.',
      )
    : !split.alpha.length && !split.beta.length
      ? tr(
          'Aturan context-free (α = β = ε): ' +
            split.target +
            ' boleh diganti oleh ' +
            show(split.gamma) +
            ' di mana pun ia muncul, tanpa syarat tetangga.',
          'A context-free rule (α = β = ε): ' +
            split.target +
            ' may be replaced by ' +
            show(split.gamma) +
            ' wherever it occurs, with no condition on its neighbours.',
        )
      : tr(
          'Konteks ' +
            (split.alpha.length ? 'kiri ' + show(split.alpha) : '') +
            (split.alpha.length && split.beta.length ? ' dan ' : '') +
            (split.beta.length ? 'kanan ' + show(split.beta) : '') +
            ' bersebelahan langsung dengan ' +
            split.target +
            ', jadi sisi kiri cocok sebagai satu substring. Hanya ' +
            split.target +
            ' diganti oleh ' +
            show(split.gamma) +
            '; konteks disalin tanpa perubahan.',
          (split.alpha.length ? 'Left context ' + show(split.alpha) : '') +
            (split.alpha.length && split.beta.length ? ' and ' : '') +
            (split.beta.length
              ? (split.alpha.length ? 'right context ' : 'Right context ') + show(split.beta)
              : '') +
            ' sits directly beside ' +
            split.target +
            ', so the left side matches as one substring. Only ' +
            split.target +
            ' is replaced by ' +
            show(split.gamma) +
            '; the context is copied unchanged.',
        );
  return (
    <div
      className="player"
      aria-label={title ?? tr('Pemutar derivasi', 'Derivation player')}
      role="group"
    >
      <div className="player-stage">
        <div className="player-row">
          <span className="micro">{tr('Sebelum', 'Before')}</span>
          <Tiles
            symbols={current.before}
            variables={grammar.variables}
            roles={info.before}
            numbered
            size="lg"
          />
        </div>
        <div className="player-arrow" aria-hidden="true">
          ⇓ <code className="sym">{showRule(rule)}</code>
        </div>
        <div className="player-row">
          <span className="micro">{tr('Sesudah', 'After')}</span>
          <Tiles
            symbols={current.after}
            variables={grammar.variables}
            roles={info.after}
            numbered
            size="lg"
            animateKey={index}
          />
        </div>
        <Legend
          items={[
            ['left-context', tr('konteks', 'context')],
            ['target', tr('diganti', 'replaced')],
            ['whole', tr('sisi kiri non-kontekstual', 'non-contextual left side')],
            ['new', tr('simbol baru', 'new symbols')],
            ['nt', 'nonterminal'],
          ]}
        />
      </div>
      <dl className="player-facts" aria-live="polite">
        <div>
          <dt>{tr('Langkah', 'Step')}</dt>
          <dd>
            {index + 1} / {steps.length}
          </dd>
        </div>
        <div>
          <dt>{tr('Aturan', 'Rule')}</dt>
          <dd>
            <code className="sym">{showRule(rule)}</code>
          </dd>
        </div>
        <div>
          <dt>{tr('Posisi', 'Position')}</dt>
          <dd>
            {rule.left.length > 1
              ? current.position + 1 + '–' + (current.position + rule.left.length)
              : current.position + 1}
          </dd>
        </div>
        <div>
          <dt>{tr('Simbol berubah', 'Changed')}</dt>
          <dd>
            <code className="sym">
              {split
                ? split.target + ' → ' + show(split.gamma)
                : show(rule.left) + ' → ' + show(rule.right)}
            </code>
          </dd>
        </div>
        <div>
          <dt>{tr('Konteks', 'Context')}</dt>
          <dd>
            {split
              ? 'α = ' + show(split.alpha) + ', β = ' + show(split.beta)
              : tr('tidak ada (bukan bentuk kontekstual)', 'none (not contextual form)')}
          </dd>
        </div>
        <div>
          <dt>{tr('Panjang', 'Length')}</dt>
          <dd>
            {current.before.length} → {current.after.length} ({delta >= 0 ? '+' : ''}
            {delta})
          </dd>
        </div>
        <div className="wide">
          <dt>{tr('Mengapa sah', 'Why it is valid')}</dt>
          <dd>{why}</dd>
        </div>
      </dl>
      <div className="player-controls">
        <button
          className="btn"
          onClick={() => {
            setPlaying(false);
            setIndex(0);
          }}
          aria-label={tr('Ke langkah pertama', 'First step')}
        >
          ⏮
        </button>
        <button
          className="btn"
          disabled={index === 0}
          onClick={() => {
            setPlaying(false);
            setIndex(index - 1);
          }}
        >
          ← {tr('Sebelumnya', 'Previous')}
        </button>
        <button
          className="btn primary"
          aria-pressed={playing}
          onClick={() => {
            if (index >= steps.length - 1) setIndex(0);
            setPlaying(!playing);
          }}
        >
          {playing ? tr('Jeda', 'Pause') : tr('Putar', 'Play')}
        </button>
        <button
          className="btn"
          disabled={index >= steps.length - 1}
          onClick={() => {
            setPlaying(false);
            setIndex(index + 1);
          }}
        >
          {tr('Berikutnya', 'Next')} →
        </button>
        <progress
          max={steps.length}
          value={index + 1}
          aria-label={tr('Kemajuan derivasi', 'Derivation progress')}
        />
      </div>
      <ol className="player-history">
        <li>
          <button className={'hist'} onClick={() => setIndex(0)}>
            <code className="sym">{show(steps[0]!.before)}</code>
          </button>
        </li>
        {steps.map((s, i) => (
          <li key={i}>
            <button
              className={'hist' + (i === index ? ' current' : '')}
              aria-current={i === index ? 'step' : undefined}
              onClick={() => {
                setPlaying(false);
                setIndex(i);
              }}
            >
              ⇒ <code className="sym">{show(s.after)}</code>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
