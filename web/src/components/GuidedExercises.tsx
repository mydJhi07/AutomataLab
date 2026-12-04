import { useState } from 'react';
import { useTranslation } from '../config/language';

const pairs = [
  ['Regular grammar', 'Finite automaton'],
  ['Context-free grammar', 'Nondeterministic pushdown automaton'],
  ['Context-sensitive grammar', 'Nondeterministic linear bounded automaton'],
  ['Unrestricted grammar', 'Turing recognizer'],
] as const;
const options = [2, 0, 3, 1];
const trace = ['S', 'aSBC', 'aaBCBC', 'aaBBCC', 'aabBCC', 'aabbCC', 'aabbcC', 'aabbcc'];
const initial = [0, 2, 1, 4, 3, 6, 5, 7];

export function GuidedExercises() {
  const tr = useTranslation();
  const [matches, setMatches] = useState<number[]>([-1, -1, -1, -1]);
  const [checked, check] = useState(false);
  const [order, setOrder] = useState(initial);
  const [graded, grade] = useState(false);
  const correct = matches.every((v, i) => v === i);
  const firstError = order.findIndex((v, i) => v !== i);
  function move(i: number, delta: number) {
    const next = order.slice(),
      j = i + delta;
    [next[i], next[j]] = [next[j]!, next[i]!];
    setOrder(next);
    grade(false);
  }
  return (
    <section className="section guided-exercises">
      <div className="section-head">
        <h2>{tr('Latihan terpandu', 'Guided exercises')}</h2>
      </div>
      <div className="cards">
        <article className="card">
          <h3>
            {tr('Pasangkan grammar dengan pengenalnya', 'Match each grammar to its recognizer')}
          </h3>
          <p>
            {tr(
              'Pilih model yang mengenali tepat kelas bahasa grammar tersebut. Gunakan konvensi ε yang sama.',
              'Choose the model recognizing exactly the same language class. Assume matching ε conventions.',
            )}
          </p>
          {pairs.map(([name], i) => (
            <label key={name} style={{ display: 'block' }}>
              {name}
              <select
                aria-label={name}
                value={matches[i]}
                onChange={(e) => {
                  setMatches(matches.map((v, j) => (j === i ? Number(e.target.value) : v)));
                  check(false);
                }}
              >
                <option value={-1}>{tr('Pilih model', 'Choose a model')}</option>
                {options.map((j) => (
                  <option key={j} value={j}>
                    {pairs[j]![1]}
                  </option>
                ))}
              </select>
            </label>
          ))}
          <button className="btn" disabled={matches.includes(-1)} onClick={() => check(true)}>
            {tr('Periksa pasangan', 'Check matches')}
          </button>
          {checked && (
            <div className="note" role="status">
              {correct
                ? tr('Semua pasangan benar.', 'Every pair is correct.')
                : tr('Periksa kembali pasangan berikut.', 'Reconsider these pairs.')}
              <ul>
                {pairs.map(
                  ([name, m], i) =>
                    matches[i] !== i && (
                      <li key={name}>
                        {name} → {m}
                      </li>
                    ),
                )}
              </ul>
            </div>
          )}
        </article>
        <article className="card">
          <h3>{tr('Susun derivasi aabbcc', 'Order the derivation of aabbcc')}</h3>
          <p>
            {tr(
              'Pindahkan bentuk sentensial hingga setiap pasangan bertetangga dihubungkan satu produksi.',
              'Move the sentential forms until each neighboring pair is connected by one production.',
            )}
          </p>
          <div className="formula">
            S → aSBC | aBC
            <br />
            CB → BC · aB → ab · bB → bb · bC → bc · cC → cc
          </div>
          <ol>
            {order.map((v, i) => (
              <li key={v}>
                <div className="row">
                  <code>{trace[v]}</code>
                  <button
                    className="btn"
                    disabled={i === 0}
                    aria-label={tr('Naikkan ', 'Move up ') + trace[v]}
                    onClick={() => move(i, -1)}
                  >
                    ↑
                  </button>
                  <button
                    className="btn"
                    disabled={i === order.length - 1}
                    aria-label={tr('Turunkan ', 'Move down ') + trace[v]}
                    onClick={() => move(i, 1)}
                  >
                    ↓
                  </button>
                </div>
              </li>
            ))}
          </ol>
          <div className="row">
            <button className="btn" onClick={() => grade(true)}>
              {tr('Periksa urutan', 'Check sequence')}
            </button>
            <button
              className="btn"
              onClick={() => {
                setOrder(initial);
                grade(false);
              }}
            >
              Reset
            </button>
          </div>
          {graded && (
            <p role="status" className="note">
              {firstError < 0
                ? tr(
                    'Derivasi sah. Setiap langkah mengganti satu occurrence yang cocok.',
                    'Valid derivation. Every step replaces one matching occurrence.',
                  )
                : firstError === 0
                  ? tr('Mulai dari simbol awal S.', 'Start from the initial symbol S.')
                  : tr('Periksa langkah setelah ', 'Check the step after ') +
                    trace[order[firstError - 1]!] +
                    '. ' +
                    tr('Pilih satu substitusi yang cocok.', 'Choose one matching substitution.')}
            </p>
          )}
        </article>
      </div>
    </section>
  );
}
