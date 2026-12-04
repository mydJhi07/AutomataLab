// Pure grammar engine: parsing, rule analysis, occurrences and one-step rewriting.
// Symbols are single Unicode code points. No string is ever evaluated as code.
export interface Rule {
  left: string[];
  right: string[];
}
export interface Grammar {
  terminals: string[];
  variables: string[];
  start: string;
  rules: Rule[];
}

export const MAX_FORM = 256;

export function parseGrammar(
  terminalsText: string,
  variablesText: string,
  start: string,
  source: string,
): Grammar {
  const terminals = terminalsText.trim().split(/\s+/u).filter(Boolean);
  const variables = variablesText.trim().split(/\s+/u).filter(Boolean);
  const alphabet = [...terminals, ...variables];
  if (
    !terminals.length ||
    !variables.length ||
    alphabet.length > 64 ||
    alphabet.some((x) => [...x].length !== 1 || /[ε|→>\-\s]/u.test(x))
  )
    throw Error('Gunakan maksimal 64 simbol tunggal. ε dicadangkan untuk string kosong.');
  if (new Set(alphabet).size !== alphabet.length)
    throw Error('Setiap simbol hanya boleh muncul dalam satu deklarasi.');
  if (!variables.includes(start.trim()))
    throw Error('Simbol awal harus terdaftar sebagai nonterminal.');
  if (!source.trim() || source.length > 4096)
    throw Error('Masukkan aturan produksi sepanjang 1–4096 karakter.');
  const rules: Rule[] = [];
  const seen = new Set<string>();
  for (const [index, line] of source.split(/\r?\n/u).entries()) {
    if (!line.trim()) continue;
    const parts = line.replace(/\s+/gu, '').split(/→|->/u);
    const error = (detail: string) => Error('Baris ' + (index + 1) + ': ' + detail);
    if (parts.length !== 2) throw error('Gunakan satu panah per baris.');
    const left = [...parts[0]!];
    if (!left.some((s) => variables.includes(s)) || left.some((s) => !alphabet.includes(s)))
      throw error('Sisi kiri harus berisi simbol terdaftar dan minimal satu nonterminal.');
    for (const alternative of parts[1]!.split('|')) {
      if (!alternative) throw error('Tuliskan ε untuk sisi kanan kosong.');
      const right = alternative === 'ε' ? [] : [...alternative];
      if (right.some((s) => !alphabet.includes(s)))
        throw error('Sisi kanan memuat simbol yang tidak terdaftar.');
      const key = JSON.stringify([left, right]);
      if (seen.has(key)) throw error('Produksi duplikat.');
      seen.add(key);
      rules.push({ left, right });
    }
  }
  if (!rules.length) throw Error('Masukkan aturan produksi sepanjang 1–4096 karakter.');
  if (rules.length > 128) throw Error('Gunakan paling banyak 128 produksi.');
  return { terminals, variables, start: start.trim(), rules };
}

export function showRule(rule: Rule) {
  return (rule.left.join('') || 'ε') + ' → ' + (rule.right.join('') || 'ε');
}

/** A decomposition of a rule as αAβ → αγβ with A a nonterminal and γ nonempty. */
export interface ContextSplit {
  alpha: string[];
  target: string;
  beta: string[];
  gamma: string[];
}

export function contextualSplits(rule: Rule, variables: readonly string[]): ContextSplit[] {
  const { left, right } = rule;
  const splits: ContextSplit[] = [];
  for (let i = 0; i < left.length; i++) {
    const target = left[i]!;
    if (!variables.includes(target)) continue;
    const alpha = left.slice(0, i),
      beta = left.slice(i + 1);
    if (alpha.length + beta.length >= right.length) continue; // γ must be nonempty
    if (!alpha.every((s, j) => right[j] === s)) continue;
    const offset = right.length - beta.length;
    if (!beta.every((s, j) => right[offset + j] === s)) continue;
    splits.push({ alpha, target, beta, gamma: right.slice(alpha.length, offset) });
  }
  return splits;
}

export interface RuleReport {
  rule: Rule;
  contextFree: boolean;
  rightLinear: boolean;
  leftLinear: boolean;
  nonContracting: boolean;
  splits: ContextSplit[];
  epsilon: boolean;
  /** S → ε where S never appears on a right-hand side. */
  startException: boolean;
}

export interface GrammarReport {
  rules: RuleReport[];
  regular: 'right' | 'left' | null;
  contextFree: boolean;
  /** Every production has the form αAβ → αγβ, apart from a permitted S → ε. */
  contextual: boolean;
  /** Every production satisfies |u| ≤ |v|, apart from a permitted S → ε. */
  nonContracting: boolean;
  startOnRight: boolean;
  /** Most restrictive Chomsky form satisfied by the grammar as written. */
  form: 3 | 2 | 1 | 0;
}

export function analyzeGrammar(g: Grammar): GrammarReport {
  const startOnRight = g.rules.some((r) => r.right.includes(g.start));
  const isVar = (s: string) => g.variables.includes(s);
  const rules = g.rules.map((rule): RuleReport => {
    const contextFree = rule.left.length === 1 && isVar(rule.left[0]!);
    const vars = rule.right.filter(isVar);
    const linear = (side: 'left' | 'right') =>
      contextFree &&
      (vars.length === 0 ||
        (vars.length === 1 &&
          rule.right[side === 'right' ? rule.right.length - 1 : 0] === vars[0]));
    const epsilon = rule.right.length === 0;
    return {
      rule,
      contextFree,
      rightLinear: linear('right'),
      leftLinear: linear('left'),
      nonContracting: rule.left.length <= rule.right.length,
      splits: contextualSplits(rule, g.variables),
      epsilon,
      startException:
        epsilon && rule.left.length === 1 && rule.left[0] === g.start && !startOnRight,
    };
  });
  const regular = rules.every((r) => r.rightLinear)
    ? 'right'
    : rules.every((r) => r.leftLinear)
      ? 'left'
      : null;
  const contextFree = rules.every((r) => r.contextFree);
  const contextual = rules.every((r) => r.splits.length > 0 || r.startException);
  const nonContracting = rules.every((r) => r.nonContracting || r.startException);
  return {
    rules,
    regular,
    contextFree,
    contextual,
    nonContracting,
    startOnRight,
    form: regular ? 3 : contextFree ? 2 : nonContracting ? 1 : 0,
  };
}

/** Backwards-compatible summary used by older tests and the analyzer header. */
export function classify(g: Grammar) {
  const report = analyzeGrammar(g);
  return {
    type: report.form,
    right: report.regular === 'right' || report.rules.every((r) => r.rightLinear),
    left: report.regular === 'left' || report.rules.every((r) => r.leftLinear),
    cfg: report.contextFree,
    noncontracting: report.nonContracting,
    contextual: report.contextual,
    contracting: report.rules
      .filter((r) => !r.nonContracting && !r.startException)
      .map((r) => r.rule),
  };
}

export function occurrences(form: readonly string[], rule: Rule): number[] {
  const out: number[] = [];
  for (let index = 0; index + rule.left.length <= form.length; index++)
    if (rule.left.every((s, i) => form[index + i] === s)) out.push(index);
  return out;
}

export function rewrite(form: readonly string[], rule: Rule, index: number): string[] {
  if (!occurrences(form, rule).includes(index)) throw Error('Kemunculan aturan tidak cocok.');
  const result = [...form.slice(0, index), ...rule.right, ...form.slice(index + rule.left.length)];
  if (result.length > MAX_FORM) throw Error('Batas bentuk sentensial 256 simbol tercapai.');
  return result;
}

export interface Move {
  rule: number;
  position: number;
}
/** Every (rule, occurrence) pair that can rewrite the current sentential form. */
export function applicable(form: readonly string[], g: Grammar): Move[] {
  return g.rules.flatMap((rule, i) =>
    occurrences(form, rule).map((position) => ({ rule: i, position })),
  );
}

export type Role = 'left-context' | 'target' | 'right-context' | 'whole';
/** Roles of the symbols covered by one occurrence, used for highlighting. */
export function matchRoles(rule: Rule, position: number, variables: readonly string[]) {
  const split = contextualSplits(rule, variables)[0];
  const roles = new Map<number, Role>();
  rule.left.forEach((_, i) => {
    const role: Role = !split
      ? 'whole'
      : i < split.alpha.length
        ? 'left-context'
        : i === split.alpha.length
          ? 'target'
          : 'right-context';
    roles.set(position + i, role);
  });
  return { roles, split };
}

export const abcGrammar = 'S → aSBC | aBC\nCB → BC\naB → ab\nbB → bb\nbC → bc\ncC → cc';

export interface Preset {
  id: string;
  title: [string, string];
  terminals: string;
  variables: string;
  start: string;
  rules: string;
  target: string;
}
export const grammarPresets: Preset[] = [
  {
    id: 'abc',
    title: ['CSG aⁿbⁿcⁿ (non-contracting)', 'CSG aⁿbⁿcⁿ (noncontracting)'],
    terminals: 'a b c',
    variables: 'S B C',
    start: 'S',
    rules: abcGrammar,
    target: 'aabbcc',
  },
  {
    id: 'abc-strict',
    title: ['CSG aⁿbⁿcⁿ (bentuk kontekstual)', 'CSG aⁿbⁿcⁿ (contextual form)'],
    terminals: 'a b c',
    variables: 'S B C W Z',
    start: 'S',
    rules: 'S → aSBC | aBC\nCB → CZ\nCZ → WZ\nWZ → WC\nWC → BC\naB → ab\nbB → bb\nbC → bc\ncC → cc',
    target: 'aabbcc',
  },
  {
    id: 'anbn',
    title: ['CFG aⁿbⁿ', 'CFG aⁿbⁿ'],
    terminals: 'a b',
    variables: 'S',
    start: 'S',
    rules: 'S → aSb | ab',
    target: 'aaabbb',
  },
  {
    id: 'regular',
    title: ['Regular a*b*', 'Regular a*b*'],
    terminals: 'a b',
    variables: 'S T',
    start: 'S',
    rules: 'S → aS | bT | ε\nT → bT | ε',
    target: 'aabb',
  },
  {
    id: 'epsilon',
    title: ['Pengecualian S → ε', 'Start-symbol ε exception'],
    terminals: 'a b c',
    variables: 'S A B C',
    start: 'S',
    rules: 'S → A | ε\nA → aABC | aBC\nCB → BC\naB → ab\nbB → bb\nbC → bc\ncC → cc',
    target: 'abc',
  },
  {
    id: 'type0',
    title: ['Type 0 (aturan menyusut)', 'Type 0 (contracting rule)'],
    terminals: 'a',
    variables: 'S A B',
    start: 'S',
    rules: 'S → AB\nAB → A\nA → a',
    target: 'a',
  },
];
