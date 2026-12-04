import { useEffect, useRef, useState } from 'react';
import { useLanguage, useTranslation } from '../../config/language';
import { analyzeGrammar, showRule } from '../../engines/grammar';
import type { Verdict } from '../../engines/membership';
import { englishError } from '../../content/validation-en';
import { GrammarEditor, useGrammarInput } from './GrammarInput';

const budgets = [10_000, 100_000, 500_000];
const show = (xs: readonly string[]) => xs.join('') || 'ε';
type Reply = {
  id: number;
  progress?: { explored: number; frontier: number };
  verdict?: Verdict;
  error?: string;
};

export function MembershipLab() {
  const tr = useTranslation();
  const [english] = useLanguage();
  const input = useGrammarInput('abc');
  const g = input.grammar;
  const [target, setTarget] = useState(input.fields.target);
  const [budget, setBudget] = useState(100_000);
  const [verdict, setVerdict] = useState<Verdict | null>(null);
  const [progress, setProgress] = useState<{ explored: number; frontier: number } | null>(null);
  const [running, setRunning] = useState(false);
  const [error, setError] = useState('');
  const worker = useRef<Worker | null>(null);
  const request = useRef(0);
  useEffect(() => setTarget(input.fields.target), [input.fields.target]);
  useEffect(() => () => worker.current?.terminate(), []);
  useEffect(() => {
    setVerdict(null);
    setError('');
  }, [g, target]);
  const nc = g ? analyzeGrammar(g).nonContracting : false;
  function stop() {
    worker.current?.terminate();
    worker.current = null;
    setRunning(false);
  }
  function start() {
    if (!g) return;
    stop();
    const w = new Worker(new URL('../../workers/membership.worker.ts', import.meta.url), {
      type: 'module',
    });
    worker.current = w;
    const id = ++request.current;
    setRunning(true);
    setVerdict(null);
    setError('');
    setProgress({ explored: 0, frontier: 1 });
    w.onmessage = (e: MessageEvent<Reply>) => {
      if (e.data.id !== id) return;
      if (e.data.progress) setProgress(e.data.progress);
      if (e.data.verdict || e.data.error) {
        if (e.data.verdict) setVerdict(e.data.verdict);
        if (e.data.error) setError(english ? englishError(e.data.error) : e.data.error);
        stop();
      }
    };
    w.onerror = () => {
      setError(tr('Worker gagal dijalankan.', 'The worker failed to run.'));
      stop();
    };
    const symbols = [...target.replace(/\s/g, '')].filter((s) => s !== 'ε');
    w.postMessage({ id, grammar: g, target: symbols, maxNodes: budget });
  }
  return (
    <div className="lab-layout">
      <section className="lab-panel" aria-labelledby="ms-g">
        <h2 id="ms-g">{tr('Grammar', 'Grammar')}</h2>
        <GrammarEditor input={input} />
      </section>
      <section className="lab-panel" aria-labelledby="ms-run">
        <h2 id="ms-run">
          {tr('Apakah ', 'Is ')}
          <span className="nocase">w ∈ L(G)</span>?
        </h2>
        <div className="field-row">
          <div className="field">
            <label htmlFor="ms-target">
              {tr('String w (ε untuk kosong, maks. 24)', 'String w (ε for empty, max 24)')}
            </label>
            <input
              id="ms-target"
              value={target}
              maxLength={48}
              spellCheck={false}
              onChange={(e) => setTarget(e.target.value)}
            />
          </div>
          <div className="field narrow">
            <label htmlFor="ms-budget">{tr('Batas node', 'Node budget')}</label>
            <select
              id="ms-budget"
              value={budget}
              onChange={(e) => setBudget(Number(e.target.value))}
            >
              {budgets.map((b) => (
                <option key={b} value={b}>
                  {b.toLocaleString(english ? 'en' : 'id')}
                </option>
              ))}
            </select>
          </div>
        </div>
        {g && (
          <p className="note">
            {nc
              ? tr(
                  'Grammar non-contracting: bentuk lebih panjang dari |w| dipangkas, sehingga pencarian habis = bukti REJECT.',
                  'Noncontracting grammar: forms longer than |w| are pruned, so an exhausted search proves REJECT.',
                )
              : tr(
                  'Grammar tidak non-contracting: pemangkasan panjang tidak sah, jadi hasilnya hanya ACCEPT atau UNKNOWN.',
                  'Grammar is not noncontracting: length pruning is unsound, so the result is only ACCEPT or UNKNOWN.',
                )}
          </p>
        )}
        <div className="row">
          <button className="btn primary" disabled={!g || running} onClick={start}>
            {tr('Cari derivasi', 'Search')}
          </button>
          <button className="btn" disabled={!running} onClick={stop}>
            ■ {tr('Batalkan', 'Cancel')}
          </button>
        </div>
        <div aria-live="polite">
          {running && progress && (
            <p className="status-line" role="status">
              {tr('Mencari… ', 'Searching… ')}
              {progress.explored.toLocaleString()}{' '}
              {tr('bentuk diperiksa, antrean ', 'forms explored, frontier ')}
              {progress.frontier.toLocaleString()}
            </p>
          )}
          {error && (
            <p className="error" role="alert">
              {error}
            </p>
          )}
          {verdict && (
            <div className={'verdict-card v-' + verdict.status.toLowerCase()}>
              <strong className="verdict-big">{verdict.status}</strong>
              <p>
                {verdict.status === 'ACCEPT'
                  ? tr(
                      'Derivasi terpendek ditemukan (' +
                        verdict.steps.length +
                        ' langkah, ' +
                        verdict.explored.toLocaleString() +
                        ' bentuk diperiksa).',
                      'A shortest derivation was found (' +
                        verdict.steps.length +
                        ' steps, ' +
                        verdict.explored.toLocaleString() +
                        ' forms explored).',
                    )
                  : verdict.status === 'REJECT'
                    ? tr(
                        'Semua ' +
                          verdict.explored.toLocaleString() +
                          ' bentuk sepanjang ≤ |w| habis diperiksa tanpa mencapai w. Karena grammar non-contracting, w ∉ L(G).',
                        'All ' +
                          verdict.explored.toLocaleString() +
                          ' forms of length ≤ |w| were exhausted without reaching w. Since the grammar is noncontracting, w ∉ L(G).',
                      )
                    : verdict.reason === 'node-limit'
                      ? tr(
                          'Batas node tercapai setelah ' +
                            verdict.explored.toLocaleString() +
                            ' bentuk. Ini bukan penolakan; naikkan batas atau periksa grammar.',
                          'The node budget ran out after ' +
                            verdict.explored.toLocaleString() +
                            ' forms. This is not a rejection; raise the budget or inspect the grammar.',
                        )
                      : tr(
                          'Pencarian terbatas selesai tanpa derivasi, tetapi grammar dapat memperpendek string sehingga derivasi lebih panjang mungkin ada. Membership Type 0 tidak decidable secara umum.',
                          'The bounded search ended without a derivation, but the grammar can shorten strings, so a longer derivation may exist. Type 0 membership is undecidable in general.',
                        )}
              </p>
              {verdict.status === 'ACCEPT' && g && (
                <ol className="derivation-history">
                  <li>
                    <code className="sym">{g.start}</code>
                  </li>
                  {verdict.steps.map((st, i) => (
                    <li key={i}>
                      ⇒ <code className="sym">{show(st.form)}</code>{' '}
                      <small>
                        · {showRule(g.rules[st.rule]!)} @{st.position + 1}
                      </small>
                    </li>
                  ))}
                </ol>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
