export type Move = 'L' | 'R' | 'S';
export type Rule = { from: string; read: string; to: string; write: string; move: Move };
export type Program = {
  states: string;
  inputAlphabet: string;
  tapeAlphabet: string;
  transitions: string;
  input: string;
  bounded?: boolean;
};
export type Machine = {
  rules: Rule[];
  table: Map<string, Rule>;
  initial: Snapshot;
  max: number;
  bounded: boolean;
};
export type Snapshot = {
  tape: Map<number, string>;
  head: number;
  state: string;
  steps: number;
  status:
    | 'Ready'
    | 'Running'
    | 'Accepted'
    | 'Rejected'
    | 'Undefined transition'
    | 'Execution limit reached'
    | 'Boundary violation';
  last?: Rule;
};
export const blank = '□';
export const LEFT_END = '⊢';
export const RIGHT_END = '⊣';
function symbols(text: string) {
  return [...text];
}
export function compile(p: Program): Machine {
  if (p.transitions.length > 16384 || p.states.length > 1024 || p.input.length > 64)
    throw Error('Batas editor: 64 unit input, 1024 karakter state dan 16384 karakter transisi.');
  const states = p.states.trim().split(/\s+/);
  const inputAlphabet = symbols(p.inputAlphabet),
    tapeAlphabet = symbols(p.tapeAlphabet);
  if ([states, inputAlphabet, tapeAlphabet].some((list) => new Set(list).size !== list.length))
    throw Error('Deklarasi mengandung duplikat.');
  if (!['q0', 'accept', 'reject'].every((s) => states.includes(s)))
    throw Error('State q0, accept, dan reject wajib tersedia.');
  if (
    !tapeAlphabet.includes(blank) ||
    inputAlphabet.includes(blank) ||
    inputAlphabet.some((s) => !tapeAlphabet.includes(s))
  )
    throw Error('Periksa alfabet input, alfabet pita dan simbol kosong □.');
  if (symbols(p.input).some((s) => !inputAlphabet.includes(s)))
    throw Error('Input memuat simbol di luar alfabet.');
  if (
    p.bounded &&
    [LEFT_END, RIGHT_END].some((m) => !tapeAlphabet.includes(m) || inputAlphabet.includes(m))
  )
    throw Error('Penanda ujung ⊢ dan ⊣ harus berada di alfabet pita, bukan alfabet input.');
  const rules: Rule[] = [],
    table = new Map<string, Rule>();
  for (const [i, line] of p.transitions.split(/\r?\n/).entries()) {
    if (!line.trim()) continue;
    const parts = line.trim().split(/\s+/);
    const [from, read, to, write, move] = parts;
    if (
      parts.length !== 5 ||
      !states.includes(from!) ||
      !states.includes(to!) ||
      ['accept', 'reject'].includes(from!) ||
      !tapeAlphabet.includes(read!) ||
      !tapeAlphabet.includes(write!) ||
      !['L', 'R', 'S'].includes(move!)
    )
      throw Error('Transisi tidak sah pada baris ' + (i + 1));
    if (
      p.bounded &&
      ((read === LEFT_END && (write !== LEFT_END || move === 'L')) ||
        (read === RIGHT_END && (write !== RIGHT_END || move === 'R')))
    )
      throw Error('Transisi pada baris ' + (i + 1) + ' menimpa penanda ujung atau keluar batas.');
    const key = JSON.stringify([from, read]);
    if (table.has(key)) throw Error('Transisi deterministik ganda pada baris ' + (i + 1));
    const rule = { from: from!, read: read!, to: to!, write: write!, move: move as Move };
    table.set(key, rule);
    rules.push(rule);
  }
  const cells = p.bounded ? [LEFT_END, ...symbols(p.input), RIGHT_END] : symbols(p.input);
  return {
    rules,
    table,
    bounded: !!p.bounded,
    max: cells.length - 1,
    initial: {
      tape: new Map(cells.map((s, i) => [i, s])),
      head: p.bounded ? 1 : 0,
      state: 'q0',
      steps: 0,
      status: 'Ready',
    },
  };
}
export function advance(machine: Machine, s: Snapshot, limit: number): Snapshot {
  if (!['Ready', 'Running'].includes(s.status)) return s;
  if (s.steps >= limit) return { ...s, status: 'Execution limit reached' };
  const rule = machine.table.get(JSON.stringify([s.state, s.tape.get(s.head) ?? blank]));
  if (!rule) return { ...s, status: 'Undefined transition' };
  const head = s.head + (rule.move === 'L' ? -1 : rule.move === 'R' ? 1 : 0);
  if (machine.bounded && (head < 0 || head > machine.max))
    return { ...s, status: 'Boundary violation' };
  const tape = new Map(s.tape);
  if (rule.write === blank) tape.delete(s.head);
  else tape.set(s.head, rule.write);
  return {
    tape,
    head,
    state: rule.to,
    steps: s.steps + 1,
    last: rule,
    status: rule.to === 'accept' ? 'Accepted' : rule.to === 'reject' ? 'Rejected' : 'Running',
  };
}
export function signature(s: Snapshot) {
  return JSON.stringify([s.state, s.head, [...s.tape].sort(([a], [b]) => a - b)]);
}
/** Run until a halting status or the step limit; returns every snapshot when `trace` is set. */
export function run(machine: Machine, limit: number, trace = false) {
  let s = machine.initial;
  const history: Snapshot[] = [];
  while (s.status === 'Ready' || s.status === 'Running') {
    s = advance(machine, s, limit);
    if (trace) history.push(s);
  }
  return { final: s, history };
}
export function tapeCells(machine: Machine, s: Snapshot): string[] {
  return Array.from({ length: machine.max + 1 }, (_, i) => s.tape.get(i) ?? blank);
}
// Deterministic LBA for { aⁿbⁿcⁿ | n ≥ 1 }. The tape holds ⊢ w ⊣ and the head never leaves it.
// First verify the block order a⁺b⁺c⁺; each later round marks one a, b and c as X, Y and Z.
// Every (state, symbol) pair not listed below moves to reject without moving.
function lbaProgram(): Program {
  const alphabet = 'abcXYZ⊢⊣';
  const rows: string[] = [];
  function transitions(from: string, cases: Record<string, [string, string, Move]>) {
    for (const ch of alphabet) {
      const [to, write, move] = cases[ch] ?? ['reject', ch, 'S'];
      rows.push([from, ch, to, write, move].join(' '));
    }
  }
  transitions('q0', { a: ['as', 'a', 'R'] });
  transitions('as', { a: ['as', 'a', 'R'], b: ['bs', 'b', 'R'] });
  transitions('bs', { b: ['bs', 'b', 'R'], c: ['cs', 'c', 'R'] });
  transitions('cs', { c: ['cs', 'c', 'R'], '⊣': ['back', '⊣', 'L'] });
  const back: Record<string, [string, string, Move]> = { '⊢': ['pick', '⊢', 'R'] };
  for (const ch of 'abcXYZ') back[ch] = ['back', ch, 'L'];
  transitions('back', back);
  transitions('pick', { X: ['pick', 'X', 'R'], a: ['findB', 'X', 'R'], Y: ['finish', 'Y', 'R'] });
  transitions('findB', { a: ['findB', 'a', 'R'], Y: ['findB', 'Y', 'R'], b: ['findC', 'Y', 'R'] });
  transitions('findC', { b: ['findC', 'b', 'R'], Z: ['findC', 'Z', 'R'], c: ['back', 'Z', 'L'] });
  transitions('finish', {
    Y: ['finish', 'Y', 'R'],
    Z: ['finish', 'Z', 'R'],
    '⊣': ['accept', '⊣', 'S'],
  });
  return {
    bounded: true,
    input: 'aabbcc',
    inputAlphabet: 'abc',
    tapeAlphabet: alphabet + blank,
    states: 'q0 as bs cs back pick findB findC finish accept reject',
    transitions: rows.join('\n'),
  };
}
export const lba = lbaProgram();
