import { englishError } from '../content/validation-en';
import { useTranslation } from '../config/language';
import { Challenge } from './Challenges';
import { MachineLab } from './MachineLab';
import { useState } from 'react';
import { abcGrammar, classify, occurrences, parseGrammar, rewrite } from '../engines/grammar';
import { labDescriptions } from '../content/english-notes';
import { experiments } from '../content/experiments';
import { preview } from './Home';

function GrammarExperiment({ derive }: { derive: boolean }) {
  const tr = useTranslation();
  const [terminals, T] = useState('a b c'),
    [variables, V] = useState('S B C'),
    [start, S] = useState('S'),
    [source, P] = useState(abcGrammar);
  const [history, H] = useState<string[][]>([]),
    [target, G] = useState('aabbcc'),
    [error, E] = useState('');
  let grammar;
  let invalid = '';
  try {
    grammar = parseGrammar(terminals, variables, start, source);
  } catch (e) {
    invalid = (e as Error).message;
  }
  const form = history.at(-1) ?? [start];
  const report = grammar && classify(grammar);
  function change(update: (v: string) => void, value: string) {
    update(value);
    H([]);
    E('');
  }
  return (
    <section className="lab-panel">
      <h2>
        {derive
          ? tr('Derivasi langkah demi langkah', 'Step-by-step derivation')
          : tr('Analisis bentuk grammar', 'Grammar form analysis')}
      </h2>
      <p>
        {tr(
          'Deklarasikan simbol tunggal yang dipisahkan spasi. Setiap baris memuat satu produksi dengan alternatif yang dapat dipisahkan oleh |.',
          'Declare single symbols separated by spaces. Enter one production per line, using | to separate alternatives.',
        )}
      </p>
      <div className="controls">
        {(
          [
            ['Terminal', terminals, T],
            ['Nonterminal', variables, V],
            [tr('Simbol awal', 'Start symbol'), start, S],
          ] as const
        ).map(([label, val, set]) => (
          <label key={label}>
            {label}
            <input value={val} onChange={(e) => change(set, e.target.value)} />
          </label>
        ))}
      </div>
      <label>
        {tr('Aturan produksi', 'Productions')}
        <textarea rows={7} value={source} onChange={(e) => change(P, e.target.value)} />
      </label>
      <div className="row">
        {[
          ['aⁿbⁿcⁿ', 'a b c', 'S B C', abcGrammar],
          ['Regular', 'a b', 'S', 'S → aS | b'],
          [tr('Kontraksi', 'Contraction'), 'a', 'S A B', 'S → AB\nAB → A\nA → a'],
        ].map(([label, t, v, p]) => (
          <button
            className="btn"
            key={label}
            onClick={() => {
              T(t!);
              V(v!);
              S('S');
              P(p!);
              H([]);
              E('');
            }}
          >
            {label}
          </button>
        ))}
      </div>
      {invalid && <p role="alert">{tr(invalid, englishError(invalid))}</p>}
      {report && !derive && (
        <div className="note" aria-live="polite">
          <h3>
            {tr('Bentuk terketat: Type ', 'Tightest syntactic form: Type ')}
            {report.type}
          </h3>
          <p>
            {tr('Linear kanan: ', 'Right-linear: ')}
            {report.right ? tr('ya', 'yes') : tr('tidak', 'no')}
            {tr('. Linear kiri: ', '. Left-linear: ')}
            {report.left ? tr('ya', 'yes') : tr('tidak', 'no')}
            {tr('. Sisi kiri tunggal: ', '. Single left-hand variable: ')}
            {report.cfg ? tr('ya', 'yes') : tr('tidak', 'no')}
            {tr(
              '. Syarat non-contracting dengan pengecualian ε: ',
              '. Noncontracting with the start-symbol ε exception: ',
            )}
            {report.noncontracting ? tr('terpenuhi', 'satisfied') : tr('gagal', 'failed')}.
          </p>
          <p>
            {tr(
              'Konvensi linear mengizinkan string terminal kosong dan produksi unit. Kelas minimal bahasa dapat berbeda dari klasifikasi bentuk grammar ini.',
              "This linear convention allows the empty terminal string and unit productions. The language may belong to a smaller class than the grammar's form suggests.",
            )}
          </p>
          <p>
            {tr('Produksi yang memperpendek string: ', 'Length-decreasing productions: ')}
            {report.contracting
              .map((r) => r.left.join('') + ' → ' + (r.right.join('') || 'ε'))
              .join(', ') || tr('tidak ada', 'none')}
            .
          </p>
        </div>
      )}
      {grammar && derive && (
        <>
          <label>
            Target string
            <input value={target} onChange={(e) => G(e.target.value)} />
          </label>
          <div className="formula" aria-live="polite">
            {form.join('') || 'ε'}
          </div>
          {form.join('') === target && form.every((s) => grammar!.terminals.includes(s)) && (
            <p role="status">{tr('Target terminal tercapai.', 'Terminal target reached.')}</p>
          )}
          <div className="row">
            {grammar.rules.flatMap((rule, i) =>
              occurrences(form, rule).map((pos) => (
                <button
                  key={i + '-' + pos}
                  className="btn"
                  disabled={history.length >= 128}
                  onClick={() => {
                    try {
                      H([...history, rewrite(form, rule, pos)]);
                      E('');
                    } catch (e) {
                      E((e as Error).message);
                    }
                  }}
                >
                  {rule.left.join('')} → {rule.right.join('') || 'ε'}
                  {tr(' · posisi ', ' · position ')}
                  {pos + 1}
                </button>
              )),
            )}
          </div>
          <p>
            {tr('Riwayat (maksimal 128 langkah): ', 'History (at most 128 steps): ')}
            {[[start], ...history].map((row) => row.join('') || 'ε').join(' ⇒ ')}
          </p>
          <div className="row">
            <button
              className="btn"
              disabled={!history.length}
              onClick={() => {
                H(history.slice(0, -1));
                E('');
              }}
            >
              Undo
            </button>
            <button
              className="btn"
              onClick={() => {
                H([]);
                E('');
              }}
            >
              Reset
            </button>
          </div>
          {error && <p role="alert">{tr(error, englishError(error))}</p>}
        </>
      )}
      <a className="btn" href={derive ? '#/learn/csg' : '#/learn/ug'}>
        {tr('Materi terkait', 'Related lesson')}
      </a>
    </section>
  );
}
export function Laboratory({ id }: { id?: string }) {
  const tr = useTranslation();
  const localized = experiments.map(
    ([key, title, desc]) => [key, title, tr(desc, labDescriptions[key]!)] as const,
  );
  const lab = localized.find((x) => x[0] === id);
  return (
    <>
      <header className="pagehead">
        <div className="eyebrow">02 / Interactive laboratory</div>
        <h1>{lab?.[1] ?? 'Run. Observe. Repeat.'}</h1>
        <p>
          {lab?.[2] ??
            tr(
              'Sepuluh eksperimen untuk memahami teori melalui tindakan.',
              'Ten experiments for exploring the theory through computation.',
            )}
        </p>
      </header>
      {!id ? (
        <div className="cards">
          {localized.map(([key, title, intro], i) => (
            <a className="card" key={key} href={preview('lab/' + key)}>
              <span className="module-num">{String(i + 1).padStart(2, '0')}</span>
              <h3>{title}</h3>
              <p>{intro}</p>
            </a>
          ))}
        </div>
      ) : (
        <div className="lab-layout">
          <nav className="sidebox" aria-label="Experiment index">
            <h3>Experiment index</h3>
            {localized.map(([key, title]) => (
              <a key={key} href={preview('lab/' + key)}>
                {title}
              </a>
            ))}
          </nav>
          {id === 'derive' || id === 'analyzer' ? (
            <GrammarExperiment key={id} derive={id === 'derive'} />
          ) : ['tm', 'halting', 'lba'].includes(id) ? (
            <MachineLab key={id} mode={id} />
          ) : lab ? (
            <Challenge id={id} />
          ) : (
            <p>{tr('Eksperimen tidak ditemukan.', 'Experiment not found.')}</p>
          )}
        </div>
      )}
    </>
  );
}
