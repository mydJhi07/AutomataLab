// Derivation traces computed by the grammar engine (never hard-coded sentential forms).
import {
  abcGrammar,
  applicable,
  contextualSplits,
  occurrences,
  parseGrammar,
  rewrite,
  type Grammar,
} from '../engines/grammar';

export const abc: Grammar = parseGrammar('a b c', 'S B C', 'S', abcGrammar);

export interface TraceStep {
  before: string[];
  after: string[];
  rule: number;
  position: number;
}

function step(g: Grammar, form: string[], rule: number, position: number): TraceStep {
  return { before: form, after: rewrite(form, g.rules[rule]!, position), rule, position };
}

/** The standard derivation of aⁿbⁿcⁿ: expand S, sort markers with leftmost CB → BC, terminalise. */
export function canonicalDerivation(n: number, g: Grammar = abc): TraceStep[] {
  if (!Number.isInteger(n) || n < 1 || n > 8) throw Error('n must be 1–8');
  const find = (text: string) =>
    g.rules.findIndex((r) => r.left.join('') + '→' + r.right.join('') === text);
  const steps: TraceStep[] = [];
  let form = [g.start];
  for (let k = 1; k <= n; k++) {
    const rule = find(k < n ? 'S→aSBC' : 'S→aBC');
    const s = step(g, form, rule, form.indexOf('S'));
    steps.push(s);
    form = s.after;
  }
  const swap = find('CB→BC');
  for (
    let pos = occurrences(form, g.rules[swap]!)[0];
    pos !== undefined;
    pos = occurrences(form, g.rules[swap]!)[0]
  ) {
    const s = step(g, form, swap, pos);
    steps.push(s);
    form = s.after;
  }
  for (let moves = applicable(form, g); moves.length; moves = applicable(form, g)) {
    const s = step(g, form, moves[0]!.rule, moves[0]!.position);
    steps.push(s);
    form = s.after;
  }
  return steps;
}

/** Index ranges for highlighting a step: matched context/target before, new symbols after. */
export function stepRoles(g: Grammar, s: TraceStep) {
  const rule = g.rules[s.rule]!;
  const split = contextualSplits(rule, g.variables)[0];
  const before = new Map<number, 'left-context' | 'target' | 'right-context' | 'whole'>();
  const after = new Map<number, 'left-context' | 'new' | 'right-context'>();
  rule.left.forEach((_, i) => {
    before.set(
      s.position + i,
      !split
        ? 'whole'
        : i < split.alpha.length
          ? 'left-context'
          : i === split.alpha.length
            ? 'target'
            : 'right-context',
    );
  });
  if (split) {
    split.alpha.forEach((_, i) => after.set(s.position + i, 'left-context'));
    split.gamma.forEach((_, i) => after.set(s.position + split.alpha.length + i, 'new'));
    split.beta.forEach((_, i) =>
      after.set(s.position + split.alpha.length + split.gamma.length + i, 'right-context'),
    );
  } else rule.right.forEach((_, i) => after.set(s.position + i, 'new'));
  return { before, after, split, rule };
}
