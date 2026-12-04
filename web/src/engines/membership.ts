// Breadth-first derivation search. For a noncontracting grammar every sentential form on a
// derivation of w has length at most |w|, so the search space is finite and exhausting it is a
// proof of non-membership. Without that property the search is only a semi-procedure.
import { analyzeGrammar, rewrite, occurrences, type Grammar } from './grammar';

export interface DerivationStep {
  form: string[];
  rule: number;
  position: number;
}
export type Verdict =
  | { status: 'ACCEPT'; steps: DerivationStep[]; explored: number; pruned: boolean }
  | { status: 'REJECT'; explored: number; pruned: true }
  | {
      status: 'UNKNOWN';
      explored: number;
      pruned: boolean;
      reason: 'node-limit' | 'not-noncontracting';
    };

export interface SearchOptions {
  maxNodes: number;
  /** Extra length allowed when the grammar is not noncontracting (heuristic, incomplete). */
  slack?: number;
  onProgress?: (explored: number, frontier: number) => void;
}

export function searchMembership(g: Grammar, target: string[], options: SearchOptions): Verdict {
  if (target.some((s) => !g.terminals.includes(s)))
    throw Error('Target hanya boleh memuat simbol terminal.');
  if (target.length > 24) throw Error('Panjang target maksimal 24 simbol.');
  const report = analyzeGrammar(g);
  const pruned = report.nonContracting;
  const startRule = g.rules.findIndex(
    (r) => r.left.length === 1 && r.left[0] === g.start && r.right.length === 0,
  );
  if (pruned && target.length === 0) {
    // Only the start-symbol exception can produce ε in a noncontracting grammar.
    return startRule >= 0
      ? {
          status: 'ACCEPT',
          explored: 1,
          pruned,
          steps: [{ form: [], rule: startRule, position: 0 }],
        }
      : { status: 'REJECT', explored: 1, pruned };
  }
  const bound = pruned ? target.length : target.length + (options.slack ?? 6);
  const goal = target.join('');
  const start = [g.start];
  const parents = new Map<string, { parent: string | null; rule: number; position: number }>();
  parents.set(g.start, { parent: null, rule: -1, position: -1 });
  const forms = new Map<string, string[]>([[g.start, start]]);
  let frontier: string[] = [g.start];
  let explored = 0;
  while (frontier.length) {
    const next: string[] = [];
    for (const key of frontier) {
      const form = forms.get(key)!;
      explored++;
      if (explored > options.maxNodes)
        return { status: 'UNKNOWN', explored: explored - 1, pruned, reason: 'node-limit' };
      if (options.onProgress && explored % 2000 === 0) options.onProgress(explored, next.length);
      for (const [ruleIndex, rule] of g.rules.entries()) {
        if (pruned && ruleIndex === startRule) continue; // S → ε is irrelevant for nonempty targets
        for (const position of occurrences(form, rule)) {
          if (form.length - rule.left.length + rule.right.length > bound) continue;
          const result = rewrite(form, rule, position);
          const k = result.join('');
          if (parents.has(k)) continue;
          parents.set(k, { parent: key, rule: ruleIndex, position });
          if (k === goal && result.length === target.length) {
            const steps: DerivationStep[] = [];
            let cursor: string | null = k;
            while (cursor !== null) {
              const entry: { parent: string | null; rule: number; position: number } =
                parents.get(cursor)!;
              if (entry.parent === null) break;
              steps.unshift({
                form: cursor === k ? result : forms.get(cursor)!,
                rule: entry.rule,
                position: entry.position,
              });
              cursor = entry.parent;
            }
            return { status: 'ACCEPT', steps, explored, pruned };
          }
          forms.set(k, result);
          next.push(k);
        }
      }
    }
    frontier = next;
  }
  return pruned
    ? { status: 'REJECT', explored, pruned: true }
    : { status: 'UNKNOWN', explored, pruned, reason: 'not-noncontracting' };
}
