import { englishError } from '../content/validation-en';
import { useTranslation } from '../config/language';
import { TransitionDiagram } from './TransitionDiagram';
import { useEffect, useMemo, useState } from 'react';
import {
  advance,
  blank,
  compile,
  flip,
  lba,
  presets,
  signature,
  type Program,
  type Snapshot,
} from '../engines/machine';

export function MachineLab({ mode }: { mode: string }) {
  const tr = useTranslation();
  const bounded = mode === 'lba',
    halting = mode === 'halting';
  const [program, setProgram] = useState<Program>(bounded ? lba : flip);
  const [history, setHistory] = useState<Snapshot[]>([]);
  const [control, setControl] = useState<'manual' | 'auto' | 'paused' | 'stopped'>('manual');
  const [delay, setDelay] = useState(150),
    [limit, setLimit] = useState(256);
  const [focus, setFocus] = useState('');
  const compiled = useMemo(() => {
    try {
      return { machine: compile(program) };
    } catch (e) {
      return { error: (e as Error).message };
    }
  }, [program]);
  const machine = compiled.machine;
  const snapshot = history.at(-1) ?? machine?.initial;
  const repeated = useMemo(
    () =>
      halting &&
      snapshot &&
      machine &&
      history.length > 0 &&
      snapshot.status === 'Running' &&
      [machine.initial, ...history.slice(0, -1)].some((s) => signature(s) === signature(snapshot)),
    [halting, snapshot, machine, history],
  );
  const canStep =
    !!snapshot &&
    ['Ready', 'Running'].includes(snapshot.status) &&
    !repeated &&
    control !== 'stopped';
  function step() {
    if (machine && snapshot && canStep) setHistory([...history, advance(machine, snapshot, limit)]);
  }
  useEffect(() => {
    if (control !== 'auto' || !canStep || !machine || !snapshot) return;
    const timer = window.setTimeout(
      () => setHistory([...history, advance(machine, snapshot, limit)]),
      delay,
    );
    return () => window.clearTimeout(timer);
  }, [control, canStep, machine, snapshot, history, limit, delay]);
  function reset() {
    setHistory([]);
    setControl('manual');
    setFocus('');
  }
  function edit(next: Program) {
    reset();
    setProgram(next);
  }
  const status = repeated
    ? 'Proven loop'
    : !snapshot
      ? 'Invalid configuration'
      : !canStep && control !== 'stopped'
        ? snapshot.status
        : control === 'stopped'
          ? 'Stopped by user'
          : control === 'paused'
            ? 'Paused'
            : snapshot.status;
  const start = snapshot ? (bounded ? 0 : snapshot.head - 5) : 0;
  const count = bounded ? (machine?.max ?? 0) + 1 : 11;
  return (
    <section className="lab-panel">
      <h2>
        {bounded
          ? tr('Pita berbatas linear', 'Linear bounded tape')
          : halting
            ? tr('Mengapa mesin berhenti?', 'Why does the machine halt?')
            : tr('Meja eksperimen mesin Turing', 'Turing machine workbench')}
      </h2>
      <p>
        {bounded
          ? tr(
              'Mesin deterministik untuk aⁿbⁿcⁿ, n ≥ 1. Mesin memeriksa urutan blok lalu menandai satu a, b, dan c setiap putaran. Dua penanda membatasi pita.',
              'A deterministic machine for aⁿbⁿcⁿ with n ≥ 1. It checks block order and marks one a, b and c each round. Two end markers bound the tape.',
            )
          : tr(
              'Mesin deterministik berpita dua arah. S berarti head diam. State accept dan reject mengakhiri eksekusi.',
              'A deterministic two-way tape machine. S keeps the head in place. Entering accept or reject ends the run.',
            )}
      </p>
      {halting && (
        <p>
          {tr(
            'Konfigurasi lengkap yang berulang membuktikan loop pada mesin deterministik ini. Batas langkah hanya menghentikan pengamatan. Tidak ada algoritma yang memutuskan penghentian semua pasangan mesin dan input.',
            'An identical complete configuration proves a loop for this deterministic machine. A step cap ends observation. No algorithm decides halting for every machine and input.',
          )}
        </p>
      )}
      {!bounded && (
        <label>
          {tr('Preset mesin', 'Machine preset')}
          <select
            defaultValue="Binary symbol replacement"
            onChange={(e) => edit(presets[e.target.value]!)}
          >
            {Object.keys(presets).map((k) => (
              <option key={k}>{k}</option>
            ))}
          </select>
        </label>
      )}
      <label>
        {tr('Input pita', 'Tape input')}
        <input
          maxLength={64}
          value={program.input}
          onChange={(e) => edit({ ...program, input: e.target.value })}
        />
      </label>
      {!bounded && (
        <details>
          <summary>{tr('Editor konfigurasi mesin', 'Machine configuration editor')}</summary>
          {(
            [
              ['states', 'State'],
              ['inputAlphabet', tr('Alfabet input', 'Input alphabet')],
              ['tapeAlphabet', tr('Alfabet pita', 'Tape alphabet')],
            ] as const
          ).map(([key, title]) => (
            <label key={key}>
              {title}
              <input
                value={program[key]}
                onChange={(e) => edit({ ...program, [key]: e.target.value })}
              />
            </label>
          ))}
          <label>
            {tr(
              'Transisi: state baca state-baru tulis gerak',
              'Transitions: state read next-state write move',
            )}
            <textarea
              rows={7}
              value={program.transitions}
              onChange={(e) => edit({ ...program, transitions: e.target.value })}
            />
          </label>
        </details>
      )}
      <label>
        {tr('Batas langkah', 'Step limit')}
        <select
          value={limit}
          onChange={(e) => {
            reset();
            setLimit(Number(e.target.value));
          }}
        >
          {[16, 64, 256, 1024].map((n) => (
            <option key={n}>{n}</option>
          ))}
        </select>
      </label>
      <label>
        {tr('Jeda per langkah', 'Delay per step')}
        <select value={delay} onChange={(e) => setDelay(Number(e.target.value))}>
          {[20, 150, 500].map((n) => (
            <option key={n} value={n}>
              {n} ms
            </option>
          ))}
        </select>
      </label>
      {compiled.error && (
        <p role="alert">
          Invalid configuration · {tr(compiled.error, englishError(compiled.error))}
        </p>
      )}
      {snapshot && (
        <>
          <div
            className="tape"
            aria-label={tr('Pita', 'Tape')}
            style={{ overflowX: 'auto', maxWidth: '100%' }}
          >
            {Array.from({ length: count }, (_, i) => i + start).map((i) => (
              <span
                className={'cell' + (i === snapshot.head ? ' active' : '')}
                key={i}
                aria-label={tr('Sel ', 'Cell ') + i + (i === snapshot.head ? ', head' : '')}
              >
                {snapshot.tape.get(i) ?? blank}
              </span>
            ))}
          </div>
          <p role="status">
            {status} · State {snapshot.state} · Head {snapshot.head}
            {tr(' · Langkah ', ' · Step ')}
            {snapshot.steps}
          </p>
          <div className="row">
            <button
              className="btn primary"
              disabled={!canStep || control === 'auto'}
              onClick={step}
            >
              Step
            </button>
            <button
              className="btn"
              disabled={!canStep || control === 'auto'}
              onClick={() => setControl('auto')}
            >
              Run
            </button>
            <button
              className="btn"
              disabled={control !== 'auto' || !canStep}
              onClick={() => setControl('paused')}
            >
              Pause
            </button>
            <button className="btn" disabled={!canStep} onClick={() => setControl('stopped')}>
              Stop
            </button>
            <button
              className="btn"
              disabled={!history.length}
              onClick={() => {
                setControl('manual');
                setHistory(history.slice(0, -1));
              }}
            >
              Undo
            </button>
            <button className="btn" onClick={reset}>
              Reset
            </button>
          </div>
          <details>
            <summary>
              {tr('Diagram state dan tabel transisi', 'State diagram and transition table')}
            </summary>
            <p>
              {tr(
                'Pilih state untuk menelusuri panah keluarnya.',
                'Choose a state to explore its outgoing transitions.',
              )}
            </p>
            <div className="row">
              {program.states.split(/\s+/).map((s) => (
                <button
                  className="btn"
                  key={s}
                  aria-pressed={s === (focus || snapshot.state)}
                  onClick={() => setFocus(s)}
                >
                  {s}
                </button>
              ))}
            </div>
            {machine && (
              <TransitionDiagram
                rules={machine.rules}
                current={snapshot.state}
                selected={focus || snapshot.state}
                onSelect={setFocus}
              />
            )}
            <table>
              <caption>
                {tr('Transisi dari ', 'Transitions from ')}
                {focus || snapshot.state}
              </caption>
              <thead>
                <tr>
                  <th>State</th>
                  <th>{tr('Baca → tulis', 'Read → write')}</th>
                  <th>{tr('Gerak', 'Move')}</th>
                  <th>{tr('Tujuan', 'Destination')}</th>
                </tr>
              </thead>
              <tbody>
                {machine?.rules
                  .filter((r) => r.from === (focus || snapshot.state))
                  .map((r) => (
                    <tr key={r.read}>
                      <td>{r.from}</td>
                      <td>
                        {r.read} → {r.write}
                      </td>
                      <td>{r.move}</td>
                      <td>
                        <button onClick={() => setFocus(r.to)}>{r.to}</button>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </details>
          <details>
            <summary>
              {tr('Riwayat eksekusi (', 'Execution history (')}
              {history.length})
            </summary>
            <ol>
              {history.map((s, i) => (
                <li key={i}>
                  {s.last?.from} → {s.state} · head {s.head} · {s.status}
                </li>
              ))}
            </ol>
          </details>
        </>
      )}
      <a className="btn" href={bounded ? '#/learn/csg' : '#/learn/tm'}>
        {tr('Baca materi terkait', 'Read related lesson')}
      </a>
    </section>
  );
}
