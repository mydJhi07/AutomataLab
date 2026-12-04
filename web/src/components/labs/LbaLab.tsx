import { useEffect, useMemo, useRef, useState } from 'react';
import { useLanguage, useTranslation } from '../../config/language';
import {
  advance,
  blank,
  compile,
  lba,
  tapeCells,
  type Machine,
  type Snapshot,
} from '../../engines/machine';
import { englishError } from '../../content/validation-en';
import { stateInfo } from '../../content/lba-text';

const presets = ['aabbcc', 'abc', 'aaabbbccc', 'aabcc', 'abcabc', 'cba', ''];
const limits = [100, 1000, 5000, 20000];
const speeds: [number, string, string][] = [
  [900, 'Lambat', 'Slow'],
  [350, 'Sedang', 'Medium'],
  [90, 'Cepat', 'Fast'],
];
const HISTORY_CAP = 5000;

function statusText(s: Snapshot, tr: (a: string, b: string) => string) {
  switch (s.status) {
    case 'Ready':
      return tr('Siap', 'Ready');
    case 'Running':
      return tr('Berjalan', 'Running');
    case 'Accepted':
      return 'ACCEPT';
    case 'Rejected':
      return 'REJECT';
    case 'Execution limit reached':
      return tr('Batas langkah tercapai (bukan penolakan)', 'Step limit reached (not a rejection)');
    case 'Boundary violation':
      return tr('Pelanggaran batas', 'Boundary violation');
    case 'Undefined transition':
      return tr('Transisi tidak terdefinisi', 'Undefined transition');
  }
}

export function LbaLab({ compact = false }: { compact?: boolean }) {
  const tr = useTranslation();
  const [english] = useLanguage();
  const pick = (b: readonly [string, string]) => b[english ? 1 : 0];
  const [input, setInput] = useState('aabbcc');
  const [limit, setLimit] = useState(1000);
  const [speed, setSpeed] = useState(350);
  const [playing, setPlaying] = useState(false);
  const compiled = useMemo(():
    { machine: Machine; error?: undefined } | { machine?: undefined; error: string } => {
    try {
      return { machine: compile({ ...lba, input }) };
    } catch (e) {
      const m = (e as Error).message;
      return { error: english ? englishError(m) : m };
    }
  }, [input, english]);
  const machine = compiled.machine;
  const [history, setHistory] = useState<Snapshot[]>(() => [compile(lba).initial]);
  const [rejectedFrom, setRejectedFrom] = useState<string | null>(null);
  useEffect(() => {
    setPlaying(false);
    setRejectedFrom(null);
    if (machine) setHistory([machine.initial]);
  }, [machine]);
  const s = history.at(-1)!;
  const halted = !['Ready', 'Running'].includes(s.status);
  function step() {
    if (!machine || halted) return;
    const prev = s;
    const next = advance(machine, prev, limit);
    if (next.status === 'Rejected') setRejectedFrom(prev.state);
    setHistory((h) => (h.length >= HISTORY_CAP ? [...h.slice(1), next] : [...h, next]));
  }
  const stepRef = useRef(step);
  stepRef.current = step;
  useEffect(() => {
    if (!playing) return;
    if (halted) {
      setPlaying(false);
      return;
    }
    const t = window.setTimeout(() => stepRef.current(), speed);
    return () => window.clearTimeout(t);
  }, [playing, halted, speed, history]);
  function runToEnd() {
    if (!machine) return;
    setPlaying(false);
    let cur = s,
      from: string | null = null;
    const added: Snapshot[] = [];
    while (cur.status === 'Ready' || cur.status === 'Running') {
      const prev = cur;
      cur = advance(machine, cur, limit);
      if (cur.status === 'Rejected') from = prev.state;
      added.push(cur);
    }
    if (from) setRejectedFrom(from);
    setHistory((h) => [...h, ...added].slice(-HISTORY_CAP));
  }
  function reset() {
    setPlaying(false);
    setRejectedFrom(null);
    if (machine) setHistory([machine.initial]);
  }
  const cells = machine ? tapeCells(machine, s) : [];
  const info = stateInfo[s.state];
  const lastKey = s.last ? s.last.from + '|' + s.last.read : '';
  const rows = machine ? machine.rules.filter((r) => r.to !== 'reject') : [];
  const shownHistory = history.slice(-12);
  return (
    <div className={'lba-lab' + (compact ? ' compact' : '')}>
      <div className="lab-panel">
        <div className="field-row">
          <div className="field">
            <label htmlFor={compact ? 'lba-in-c' : 'lba-in'}>
              {tr('Input atas {a, b, c}', 'Input over {a, b, c}')}
            </label>
            <input
              id={compact ? 'lba-in-c' : 'lba-in'}
              value={input}
              maxLength={64}
              spellCheck={false}
              onChange={(e) => setInput(e.target.value.replace(/\s/g, ''))}
              aria-invalid={!!compiled.error}
            />
          </div>
          {!compact && (
            <>
              <div className="field narrow">
                <label htmlFor="lba-limit">{tr('Batas langkah', 'Step limit')}</label>
                <select
                  id="lba-limit"
                  value={limit}
                  onChange={(e) => setLimit(Number(e.target.value))}
                >
                  {limits.map((l) => (
                    <option key={l} value={l}>
                      {l}
                    </option>
                  ))}
                </select>
              </div>
              <div className="field narrow">
                <label htmlFor="lba-speed">{tr('Kecepatan', 'Speed')}</label>
                <select
                  id="lba-speed"
                  value={speed}
                  onChange={(e) => setSpeed(Number(e.target.value))}
                >
                  {speeds.map(([ms, id, en]) => (
                    <option key={ms} value={ms}>
                      {tr(id, en)}
                    </option>
                  ))}
                </select>
              </div>
            </>
          )}
        </div>
        <div
          className="preset-chips"
          role="group"
          aria-label={tr('Contoh input', 'Example inputs')}
        >
          {presets.map((p) => (
            <button
              key={p || 'empty'}
              className={'chip' + (p === input ? ' active' : '')}
              onClick={() => setInput(p)}
            >
              {p || 'ε'}
            </button>
          ))}
        </div>
        {compiled.error && (
          <p className="error" role="alert">
            {compiled.error}
          </p>
        )}
        {machine && (
          <>
            <div
              className="lba-tape-wrap"
              tabIndex={0}
              role="region"
              aria-label={tr('Pita LBA', 'LBA tape')}
            >
              <div
                className="lba-tape"
                role="img"
                aria-label={
                  tr('Pita: ', 'Tape: ') +
                  cells.join(' ') +
                  tr(', head di sel ', ', head at cell ') +
                  s.head
                }
              >
                {cells.map((c, i) => (
                  <span
                    key={i}
                    className={
                      'tcell' +
                      (i === 0 || i === cells.length - 1 ? ' end' : '') +
                      (i === s.head ? ' head' : '') +
                      ('XYZ'.includes(c) && c !== blank ? ' marked' : '')
                    }
                  >
                    <small>{i}</small>
                    {c}
                  </span>
                ))}
              </div>
            </div>
            <div className="stats">
              <div className="stat">
                <span className="micro">State</span>
                <strong>{s.state}</strong>
              </div>
              <div className="stat">
                <span className="micro">Head</span>
                <strong>{s.head}</strong>
              </div>
              <div className="stat">
                <span className="micro">{tr('Langkah', 'Steps')}</span>
                <strong>{s.steps}</strong>
              </div>
              <div className={'stat status-' + s.status.split(' ')[0]!.toLowerCase()}>
                <span className="micro">Status</span>
                <strong>{statusText(s, tr)}</strong>
              </div>
            </div>
            <p className="lba-explain" aria-live="polite">
              {s.last && (
                <code className="sym">
                  δ({s.last.from}, {s.last.read}) = ({s.last.to}, {s.last.write}, {s.last.move})
                </code>
              )}{' '}
              {s.status === 'Rejected' && rejectedFrom
                ? pick(stateInfo[rejectedFrom]?.reject ?? ['', ''])
                : info
                  ? pick(info.phase) + ': ' + pick(info.task)
                  : ''}
            </p>
            <div className="row controls">
              <button
                className="btn primary"
                disabled={halted}
                onClick={() => setPlaying(!playing)}
                aria-pressed={playing}
              >
                {playing ? tr('Jeda', 'Pause') : tr('Jalankan', 'Run')}
              </button>
              <button className="btn" disabled={halted || playing} onClick={step}>
                {tr('Langkah', 'Step')} →
              </button>
              <button
                className="btn"
                disabled={history.length < 2 || playing}
                onClick={() => {
                  setRejectedFrom(null);
                  setHistory((h) => h.slice(0, -1));
                }}
              >
                ↶ Undo
              </button>
              {!compact && (
                <button className="btn" disabled={halted} onClick={runToEnd}>
                  {tr('Sampai selesai', 'To the end')} ⇥
                </button>
              )}
              <button
                className="btn"
                onClick={() => {
                  setPlaying(false);
                }}
                disabled={!playing}
              >
                ■ Stop
              </button>
              <button className="btn" onClick={reset}>
                ↺ Reset
              </button>
            </div>
          </>
        )}
      </div>
      {!compact && machine && (
        <div className="lab-side">
          <section className="lab-panel" aria-labelledby="lba-table">
            <h2 id="lba-table">{tr('Tabel transisi', 'Transition table')}</h2>
            <p className="micro">
              {tr(
                rows.length +
                  ' baris ditampilkan; setiap pasangan lain menuju reject tanpa bergerak.',
                rows.length + ' rows shown; every other pair goes to reject without moving.',
              )}
            </p>
            <div
              className="table-scroll tall"
              tabIndex={0}
              role="region"
              aria-label={tr('Tabel transisi', 'Transition table')}
            >
              <table className="rule-table mono">
                <thead>
                  <tr>
                    <th scope="col">q</th>
                    <th scope="col">{tr('baca', 'read')}</th>
                    <th scope="col">q′</th>
                    <th scope="col">{tr('tulis', 'write')}</th>
                    <th scope="col">{tr('gerak', 'move')}</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r) => {
                    const key = r.from + '|' + r.read;
                    return (
                      <tr
                        key={key}
                        className={
                          key === lastKey ? 'current' : r.from === s.state && !halted ? 'state' : ''
                        }
                      >
                        <td>{r.from}</td>
                        <td>{r.read}</td>
                        <td>{r.to}</td>
                        <td>{r.write}</td>
                        <td>{r.move}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>
          <section className="lab-panel" aria-labelledby="lba-hist">
            <h2 id="lba-hist">{tr('Riwayat konfigurasi', 'Configuration history')}</h2>
            <ol className="config-history" start={Math.max(0, history.length - 12) + 0}>
              {shownHistory.map((h, i) => {
                const c = tapeCells(machine, h);
                return (
                  <li key={history.length - shownHistory.length + i} value={h.steps}>
                    <code className="sym">
                      {c.slice(0, h.head).join('')}
                      <b>[{h.state}]</b>
                      {c.slice(h.head).join('')}
                    </code>
                  </li>
                );
              })}
            </ol>
            {history.length >= HISTORY_CAP && (
              <p className="micro">
                {tr(
                  'Riwayat dibatasi ' + HISTORY_CAP + ' konfigurasi terakhir.',
                  'History keeps the last ' + HISTORY_CAP + ' configurations.',
                )}
              </p>
            )}
          </section>
        </div>
      )}
    </div>
  );
}
