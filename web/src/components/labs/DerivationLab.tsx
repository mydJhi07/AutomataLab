import { useEffect, useMemo, useState } from 'react';
import { useLanguage, useTranslation } from '../../config/language';
import { applicable, matchRoles, rewrite, showRule, type Move } from '../../engines/grammar';
import { englishError } from '../../content/validation-en';
import { Legend, Tiles } from '../figures/Tiles';
import { GrammarEditor, useGrammarInput } from './GrammarInput';

const show = (xs: readonly string[]) => xs.join('') || 'ε';
interface Entry {
  form: string[];
  move?: Move;
}

export function DerivationLab() {
  const tr = useTranslation();
  const [english] = useLanguage();
  const input = useGrammarInput('abc');
  const g = input.grammar;
  const [history, setHistory] = useState<Entry[]>([]);
  const [hover, setHover] = useState<Move | null>(null);
  const [error, setError] = useState('');
  const [target, setTarget] = useState(input.fields.target);
  useEffect(() => {
    setHistory(g ? [{ form: [g.start] }] : []);
    setHover(null);
    setError('');
  }, [g]);
  useEffect(() => setTarget(input.fields.target), [input.fields.target]);
  const form = history.at(-1)?.form ?? [];
  const moves = useMemo(() => (g ? applicable(form, g) : []), [form, g]);
  const terminalOnly = g ? form.every((s) => g.terminals.includes(s)) : false;
  const targetSymbols = [...target.replace(/\s/g, '')];
  const reached = terminalOnly && show(form) === (target.replace(/\s/g, '') || 'ε');
  const highlight =
    hover && g ? matchRoles(g.rules[hover.rule]!, hover.position, g.variables).roles : undefined;
  function apply(m: Move) {
    if (!g) return;
    try {
      setHistory((h) => [...h, { form: rewrite(form, g.rules[m.rule]!, m.position), move: m }]);
      setError('');
      setHover(null);
    } catch (e) {
      const msg = (e as Error).message;
      setError(english ? englishError(msg) : msg);
    }
  }
  const byRule = g
    ? g.rules.map((rule, i) => ({ rule, i, moves: moves.filter((m) => m.rule === i) }))
    : [];
  return (
    <div className="lab-layout">
      <section className="lab-panel" aria-labelledby="dl-g">
        <h2 id="dl-g">{tr('Grammar', 'Grammar')}</h2>
        <GrammarEditor input={input} />
        <div className="field">
          <label htmlFor="dl-target">{tr('Target (opsional)', 'Target (optional)')}</label>
          <input
            id="dl-target"
            value={target}
            maxLength={64}
            spellCheck={false}
            onChange={(e) => setTarget(e.target.value)}
          />
        </div>
      </section>
      <section className="lab-panel" aria-labelledby="dl-form">
        <h2 id="dl-form">{tr('Bentuk sentensial', 'Sentential form')}</h2>
        {g ? (
          <>
            <div className="form-stage">
              <Tiles
                symbols={form}
                variables={g.variables}
                roles={highlight}
                numbered
                size="lg"
                animateKey={history.length}
              />
              <Legend
                items={[
                  ['left-context', tr('konteks', 'context')],
                  ['target', tr('diganti', 'replaced')],
                  ['whole', tr('sisi kiri non-kontekstual', 'non-contextual left side')],
                  ['nt', 'nonterminal'],
                ]}
              />
            </div>
            <div className="stats">
              <div className="stat">
                <span className="micro">{tr('Langkah', 'Steps')}</span>
                <strong>{history.length - 1}</strong>
              </div>
              <div className="stat">
                <span className="micro">{tr('Panjang', 'Length')}</span>
                <strong>{form.length}</strong>
              </div>
              <div className="stat">
                <span className="micro">{tr('Langkah tersedia', 'Moves')}</span>
                <strong>{moves.length}</strong>
              </div>
              {targetSymbols.length > 0 && (
                <div className="stat">
                  <span className="micro">Target</span>
                  <strong>{target}</strong>
                </div>
              )}
            </div>
            <p
              className={
                'status-line ' + (reached ? 'ok' : terminalOnly ? 'info' : moves.length ? '' : 'no')
              }
              role="status"
            >
              {reached
                ? tr(
                    'Target tercapai: string terminal ini anggota L(G).',
                    'Target reached: this terminal string is in L(G).',
                  )
                : terminalOnly
                  ? tr(
                      'String terminal ' + show(form) + ' dihasilkan; ia anggota L(G).',
                      'Terminal string ' + show(form) + ' derived; it belongs to L(G).',
                    )
                  : moves.length
                    ? tr(
                        'Pilih aturan dan kemunculan. Arahkan kursor/fokus untuk melihat konteks.',
                        'Pick a rule and an occurrence. Hover or focus to see the context.',
                      )
                    : tr(
                        'Jalan buntu: tidak ada aturan yang berlaku, tetapi masih ada nonterminal.',
                        'Dead end: no rule applies, yet nonterminals remain.',
                      )}
            </p>
            {error && (
              <p className="error" role="alert">
                {error}
              </p>
            )}
            <div className="row">
              <button
                className="btn"
                disabled={history.length < 2}
                onClick={() => setHistory((h) => h.slice(0, -1))}
              >
                ↶ Undo
              </button>
              <button
                className="btn"
                disabled={history.length < 2}
                onClick={() => setHistory([{ form: [g.start] }])}
              >
                ↺ Reset
              </button>
            </div>
            <h3>{tr('Aturan yang berlaku', 'Applicable rules')}</h3>
            <ul className="move-list">
              {byRule.map(({ rule, i, moves: ms }) => (
                <li key={i} className={ms.length ? '' : 'inactive'}>
                  <code className="sym">{showRule(rule)}</code>
                  {ms.length ? (
                    <span className="occ-buttons">
                      {ms.map((m) => (
                        <button
                          key={m.position}
                          className="btn small"
                          onMouseEnter={() => setHover(m)}
                          onMouseLeave={() => setHover(null)}
                          onFocus={() => setHover(m)}
                          onBlur={() => setHover(null)}
                          onClick={() => apply(m)}
                          aria-label={tr(
                            'Terapkan ' + showRule(rule) + ' di posisi ' + (m.position + 1),
                            'Apply ' + showRule(rule) + ' at position ' + (m.position + 1),
                          )}
                        >
                          @{m.position + 1}
                        </button>
                      ))}
                    </span>
                  ) : (
                    <small>{tr('tidak cocok', 'no match')}</small>
                  )}
                </li>
              ))}
            </ul>
            <h3>{tr('Riwayat', 'History')}</h3>
            <ol className="derivation-history">
              {history.map((h, i) => (
                <li key={i}>
                  {i === 0 ? '' : '⇒ '}
                  <code className="sym">{show(h.form)}</code>
                  {h.move && (
                    <small>
                      {' '}
                      · {showRule(g.rules[h.move.rule]!)} @{h.move.position + 1}
                    </small>
                  )}
                </li>
              ))}
            </ol>
          </>
        ) : (
          <p className="note">
            {tr('Perbaiki grammar untuk memulai derivasi.', 'Fix the grammar to start deriving.')}
          </p>
        )}
      </section>
    </div>
  );
}
