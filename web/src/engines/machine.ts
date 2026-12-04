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
    const key = JSON.stringify([from, read]);
    if (table.has(key)) throw Error('Transisi deterministik ganda pada baris ' + (i + 1));
    const rule = { from: from!, read: read!, to: to!, write: write!, move: move as Move };
    table.set(key, rule);
    rules.push(rule);
  }
  const cells = p.bounded ? ['⊢', ...symbols(p.input), '⊣'] : symbols(p.input);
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
export const flip: Program = {
  states: 'q0 accept reject',
  inputAlphabet: '01',
  tapeAlphabet: '01□',
  input: '111',
  transitions: 'q0 1 q0 0 R\nq0 0 q0 1 R\nq0 □ accept □ S',
};
// A separator is consumed while shifting the output block one cell to the left.
const unaryAddition: Program = {
  input: '111+11',
  inputAlphabet: '1+',
  tapeAlphabet: '1+□',
  states: 'q0 rest trim accept reject',
  transitions: [
    'q0 1 q0 1 R',
    'q0 + rest 1 R',
    'q0 □ reject □ S',
    'rest 1 rest 1 R',
    'rest + reject + S',
    'rest □ trim □ L',
    'trim 1 accept □ S',
  ].join('\n'),
};
// X marks a paired bit. Each pass compares the leftmost and rightmost live bits.
const palindrome: Program = {
  input: '0110',
  inputAlphabet: '01',
  tapeAlphabet: '01X□',
  states: 'q0 seek0 seek1 match0 match1 rewind accept reject',
  transitions: [
    'q0 X q0 X R',
    'q0 □ accept □ S',
    'q0 0 seek0 X R',
    'q0 1 seek1 X R',
    ...['0', '1'].flatMap((bit) => [
      ...['0', '1', 'X'].map((s) => 'seek' + bit + ' ' + s + ' seek' + bit + ' ' + s + ' R'),
      'seek' + bit + ' □ match' + bit + ' □ L',
      'match' + bit + ' X match' + bit + ' X L',
      'match' + bit + ' □ accept □ S',
      'match' + bit + ' ' + bit + ' rewind X L',
      'match' +
        bit +
        ' ' +
        (bit === '0' ? '1' : '0') +
        ' reject ' +
        (bit === '0' ? '1' : '0') +
        ' S',
    ]),
    ...['0', '1', 'X'].map((s) => 'rewind ' + s + ' rewind ' + s + ' L'),
    'rewind □ q0 □ R',
  ].join('\n'),
};

export const presets: Record<string, Program> = {
  'Binary symbol replacement': flip,
  'Unary addition': unaryAddition,
  'Binary palindrome': palindrome,
  'Binary increment': {
    ...flip,
    input: '1011',
    states: 'q0 carry accept reject',
    transitions:
      'q0 0 q0 0 R\nq0 1 q0 1 R\nq0 □ carry □ L\ncarry 1 carry 0 L\ncarry 0 accept 1 S\ncarry □ accept 1 S',
  },
  Reject: { ...flip, input: '', transitions: 'q0 □ reject □ S' },
  'Repeated configuration': { ...flip, input: '', transitions: 'q0 □ q0 □ S' },
  'Unbounded walk': { ...flip, input: '', transitions: 'q0 □ q0 □ R' },
};
// First verify the block order; each subsequent pass marks one a, b and c.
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
