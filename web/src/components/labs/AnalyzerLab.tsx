import { useMemo } from 'react';
import { useTranslation } from '../../config/language';
import { analyzeGrammar, showRule, type RuleReport } from '../../engines/grammar';
import { Tiles } from '../figures/Tiles';
import { GrammarEditor, useGrammarInput } from './GrammarInput';

const show = (xs: readonly string[]) => xs.join('') || 'ε';

function Verdict({ ok, label }: { ok: boolean; label: string }) {
  return (
    <span className={'verdict ' + (ok ? 'ok' : 'no')}>
      <span aria-hidden="true">{ok ? '✓' : '✗'}</span> {label}
    </span>
  );
}

export function AnalyzerLab() {
  const tr = useTranslation();
  const input = useGrammarInput('abc');
  const report = useMemo(
    () => (input.grammar ? analyzeGrammar(input.grammar) : null),
    [input.grammar],
  );
  const g = input.grammar;
  const formName = (f: 3 | 2 | 1 | 0) =>
    [
      tr(
        'Type 0 · unrestricted (ada aturan yang memperpendek)',
        'Type 0 · unrestricted (some rule shortens)',
      ),
      tr(
        'Type 1 · context-sensitive / non-contracting',
        'Type 1 · context-sensitive / noncontracting',
      ),
      tr('Type 2 · context-free', 'Type 2 · context-free'),
      tr('Type 3 · regular', 'Type 3 · regular'),
    ][f];
  function ruleNote(r: RuleReport) {
    if (r.startException)
      return tr(
        'S → ε diizinkan: S tidak muncul di sisi kanan.',
        'S → ε is allowed: S never appears on a right side.',
      );
    if (r.epsilon)
      return report?.startOnRight && r.rule.left[0] === g?.start
        ? tr(
            'S → ε tidak diizinkan karena S muncul di sisi kanan.',
            'S → ε is not allowed because S appears on a right side.',
          )
        : tr(
            'Aturan ε selain S → ε memperpendek string.',
            'An ε-rule other than S → ε shortens strings.',
          );
    if (!r.nonContracting)
      return tr(
        '|u| > |v|: aturan memperpendek string (Type 0).',
        '|u| > |v|: the rule shortens strings (Type 0).',
      );
    if (!r.splits.length)
      return tr(
        'Non-contracting tetapi tidak ada dekomposisi αAβ → αγβ.',
        'Noncontracting but no αAβ → αγβ decomposition exists.',
      );
    if (r.contextFree)
      return tr(
        'Context-free: konteks α dan β kosong.',
        'Context-free: both contexts α and β are empty.',
      );
    return tr(
      'Kontekstual: konteks disalin, satu nonterminal diganti.',
      'Contextual: the context is copied and one nonterminal is replaced.',
    );
  }
  return (
    <div className="lab-layout">
      <section className="lab-panel" aria-labelledby="an-input">
        <h2 id="an-input">{tr('Grammar', 'Grammar')}</h2>
        <GrammarEditor input={input} />
      </section>
      <section className="lab-panel" aria-labelledby="an-out" aria-live="polite">
        <h2 id="an-out">{tr('Analisis', 'Analysis')}</h2>
        {report && g ? (
          <>
            <div className="verdicts">
              <Verdict
                ok={report.regular !== null}
                label={
                  tr('Regular', 'Regular') +
                  (report.regular
                    ? ' (' +
                      (report.regular === 'right'
                        ? tr('linear kanan', 'right-linear')
                        : tr('linear kiri', 'left-linear')) +
                      ')'
                    : '')
                }
              />
              <Verdict ok={report.contextFree} label="Context-free" />
              <Verdict
                ok={report.contextual}
                label={tr('Kontekstual αAβ → αγβ', 'Contextual αAβ → αγβ')}
              />
              <Verdict ok={report.nonContracting} label="Non-contracting |u| ≤ |v|" />
            </div>
            <p className="form-type">
              <span className="micro">
                {tr('Bentuk paling ketat yang dipenuhi', 'Tightest form satisfied')}
              </span>
              <strong>{formName(report.form)}</strong>
            </p>
            <p className="note">
              {tr(
                'Ini klasifikasi bentuk aturan, bukan kelas bahasa minimum. Grammar Type 1 dapat menghasilkan bahasa regular; membuktikan kelas minimum memerlukan argumen seperti lemma pemompaan.',
                'This classifies the form of the rules, not the minimal language class. A Type 1 grammar can generate a regular language; proving the minimal class needs an argument such as a pumping lemma.',
              )}
            </p>
            {report.nonContracting && !report.contextual && (
              <p className="note">
                {tr(
                  'Grammar ini non-contracting tetapi tidak seluruhnya kontekstual. Bahasanya tetap context-sensitive, karena setiap aturan non-contracting dapat diganti beberapa aturan kontekstual (lihat CB → BC).',
                  'This grammar is noncontracting but not fully contextual. Its language is still context-sensitive, since every noncontracting rule can be replaced by several contextual ones (see CB → BC).',
                )}
              </p>
            )}
            <div
              className="table-scroll"
              tabIndex={0}
              role="region"
              aria-label={tr('Analisis per aturan', 'Per-rule analysis')}
            >
              <table className="rule-table">
                <thead>
                  <tr>
                    <th scope="col">{tr('Aturan', 'Rule')}</th>
                    <th scope="col">|u|→|v|</th>
                    <th scope="col">{tr('Dekomposisi', 'Decomposition')}</th>
                    <th scope="col">CF</th>
                    <th scope="col">NC</th>
                    <th scope="col">{tr('Catatan', 'Note')}</th>
                  </tr>
                </thead>
                <tbody>
                  {report.rules.map((r, i) => {
                    const sp = r.splits[0];
                    return (
                      <tr
                        key={i}
                        className={
                          !r.nonContracting && !r.startException
                            ? 'bad'
                            : !r.splits.length && !r.startException
                              ? 'warn'
                              : ''
                        }
                      >
                        <th scope="row">
                          <code className="sym">{showRule(r.rule)}</code>
                        </th>
                        <td>
                          {r.rule.left.length} → {r.rule.right.length}
                        </td>
                        <td>
                          {sp ? (
                            <span className="split">
                              <Tiles
                                size="sm"
                                symbols={r.rule.left}
                                variables={g.variables}
                                roles={
                                  new Map(
                                    r.rule.left.map(
                                      (_, k) =>
                                        [
                                          k,
                                          k < sp.alpha.length
                                            ? 'left-context'
                                            : k === sp.alpha.length
                                              ? 'target'
                                              : 'right-context',
                                        ] as const,
                                    ),
                                  )
                                }
                              />
                              <small>
                                α={show(sp.alpha)} A={sp.target} β={show(sp.beta)} γ=
                                {show(sp.gamma)}
                                {r.splits.length > 1 ? ' (+' + (r.splits.length - 1) + ')' : ''}
                              </small>
                            </span>
                          ) : r.startException ? (
                            tr('pengecualian ε', 'ε exception')
                          ) : (
                            '—'
                          )}
                        </td>
                        <td>{r.contextFree ? '✓' : '✗'}</td>
                        <td>{r.nonContracting || r.startException ? '✓' : '✗'}</td>
                        <td>{ruleNote(r)}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </>
        ) : (
          <p className="note">
            {tr('Perbaiki grammar untuk melihat analisis.', 'Fix the grammar to see the analysis.')}
          </p>
        )}
      </section>
    </div>
  );
}
