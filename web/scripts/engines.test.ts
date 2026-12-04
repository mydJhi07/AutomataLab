import { describe, expect, it } from 'vitest';
import {
  abcGrammar,
  analyzeGrammar,
  applicable,
  classify,
  contextualSplits,
  grammarPresets,
  matchRoles,
  occurrences,
  parseGrammar,
  rewrite,
} from '../src/engines/grammar';
import { searchMembership } from '../src/engines/membership';
import { advance, compile, lba, run, tapeCells, type Program } from '../src/engines/machine';

const abc = () => parseGrammar('a b c', 'S B C', 'S', abcGrammar);
const rule = (text: string, vars = 'S A B C W Z') =>
  parseGrammar('a b c', vars, 'S', text).rules[0]!;
const inL = (w: string) => {
  const n = w.length / 3;
  return n >= 1 && Number.isInteger(n) && w === 'a'.repeat(n) + 'b'.repeat(n) + 'c'.repeat(n);
};
function* words(maxLength: number, alphabet = 'abc') {
  for (let n = 0; n <= maxLength; n++)
    for (let i = 0; i < alphabet.length ** n; i++) {
      let w = '';
      for (let k = 0, x = i; k < n; k++, x = Math.floor(x / alphabet.length))
        w = alphabet[x % alphabet.length] + w;
      yield w;
    }
}

describe('grammar parser', () => {
  it('rejects malformed declarations and productions', () => {
    for (const rules of ['', 'a → S', 'S →', 'S → d', 'S → a | a', 'S → a → b'])
      expect(() => parseGrammar('a', 'S', 'S', rules)).toThrow();
    expect(() => parseGrammar('S', 'S', 'S', 'S → ε')).toThrow();
    expect(() => parseGrammar('a', 'S', 'X', 'S → a')).toThrow();
    expect(() => parseGrammar('ab', 'S', 'S', 'S → a')).toThrow();
    expect(() => parseGrammar('a', 'S', 'S', 'S → a\n'.repeat(1) + 'x'.repeat(5000))).toThrow();
  });
  it('treats hostile text as inert symbols or rejects it', () => {
    expect(() => parseGrammar('<', 'S', 'S', 'S → <script>')).toThrow();
    const g = parseGrammar('<', 'S', 'S', 'S → <');
    expect(g.rules[0]!.right).toEqual(['<']);
  });
  it('reports line numbers counted from the original text', () => {
    expect(() => parseGrammar('a', 'S', 'S', '\nS → a\nS → q')).toThrow(/^Baris 3/);
  });
});

describe('rule analysis', () => {
  it('finds the contextual decomposition αAβ → αγβ', () => {
    expect(contextualSplits(rule('aB → ab'), ['S', 'B', 'C'])).toEqual([
      { alpha: ['a'], target: 'B', beta: [], gamma: ['b'] },
    ]);
    expect(contextualSplits(rule('S → aSBC'), ['S', 'B', 'C'])[0]).toEqual({
      alpha: [],
      target: 'S',
      beta: [],
      gamma: ['a', 'S', 'B', 'C'],
    });
    const both = contextualSplits(rule('aBc → aCc'), ['S', 'B', 'C']);
    expect(both).toEqual([{ alpha: ['a'], target: 'B', beta: ['c'], gamma: ['C'] }]);
  });
  it('recognises that CB → BC is noncontracting but not contextual', () => {
    const report = analyzeGrammar(abc());
    const swap = report.rules.find((r) => r.rule.left.join('') === 'CB')!;
    expect(swap.nonContracting).toBe(true);
    expect(swap.splits).toEqual([]);
    expect(report.nonContracting).toBe(true);
    expect(report.contextual).toBe(false);
    expect(report.form).toBe(1);
  });
  it('accepts the four-rule contextual simulation of CB → BC', () => {
    const preset = grammarPresets.find((p) => p.id === 'abc-strict')!;
    const g = parseGrammar(preset.terminals, preset.variables, preset.start, preset.rules);
    expect(analyzeGrammar(g).contextual).toBe(true);
    let form = [...'CB'];
    for (const [r, target] of [
      ['CB → CZ', 'CZ'],
      ['CZ → WZ', 'WZ'],
      ['WZ → WC', 'WC'],
      ['WC → BC', 'BC'],
    ] as const) {
      const ru = g.rules.find((x) => x.left.join('') + ' → ' + x.right.join('') === r)!;
      form = rewrite(form, ru, occurrences(form, ru)[0]!);
      expect(form.join('')).toBe(target);
    }
  });
  it('classifies orientation, epsilon exception and contraction', () => {
    for (const [rules, expected] of [
      ['S → aS | ε', 3],
      ['S → Sa | a', 3],
      ['S → aS | Sa', 2],
      ['S → aSb | ab', 2],
      ['S → AB\nAB → A', 0],
      ['S → ε | AB\nAB → BA', 1],
      ['S → ε | AB\nAB → SA', 0],
      ['S → aA\nA → ε', 3],
    ] as const)
      expect(classify(parseGrammar('a b', 'S A B', 'S', rules)).type, rules).toBe(expected);
  });
  it('a CFG with a non-start ε-rule is Type 2 in form but not noncontracting', () => {
    const r = analyzeGrammar(parseGrammar('a b', 'S A', 'S', 'S → aAb\nA → aAb | ε'));
    expect(r.form).toBe(2);
    expect(r.nonContracting).toBe(false);
  });
  it('the start exception fails when S appears on a right side', () => {
    const r = analyzeGrammar(parseGrammar('a', 'S', 'S', 'S → aS | ε'));
    expect(r.rules[1]!.startException).toBe(false);
    expect(r.nonContracting).toBe(false);
  });
  it('highlight roles mark context and target', () => {
    const { roles } = matchRoles(rule('aB → ab'), 1, ['S', 'B', 'C']);
    expect([...roles]).toEqual([
      [1, 'left-context'],
      [2, 'target'],
    ]);
    const swap = matchRoles(rule('CB → BC'), 4, ['S', 'B', 'C']);
    expect([...swap.roles.values()]).toEqual(['whole', 'whole']);
  });
});

describe('derivation', () => {
  it('validates every step of S ⇒* aabbcc with rule, position and length', () => {
    const g = abc();
    const trace = ['S', 'aSBC', 'aaBCBC', 'aaBBCC', 'aabBCC', 'aabbCC', 'aabbcC', 'aabbcc'];
    let form = ['S'];
    for (const target of trace.slice(1)) {
      const next = applicable(form, g)
        .map((m) => rewrite(form, g.rules[m.rule]!, m.position))
        .find((x) => x.join('') === target);
      expect(next, target).toBeDefined();
      expect(next!.length).toBeGreaterThanOrEqual(form.length);
      form = next!;
    }
  });
  it('lists overlapping occurrences and leaves the old form untouched', () => {
    const r = { left: ['A', 'A'], right: ['B'] },
      form = [...'AAA'];
    expect(occurrences(form, r)).toEqual([0, 1]);
    expect(rewrite(form, r, 1)).toEqual(['A', 'B']);
    expect(form.join('')).toBe('AAA');
    expect(() => rewrite(form, r, 2)).toThrow();
  });
  it('a premature terminalisation reaches a dead end', () => {
    const g = abc();
    let form = [...'aaBCBC'];
    form = rewrite(
      form,
      g.rules.find((r) => r.left.join('') === 'aB')!,
      1,
    ); // aabCBC
    form = rewrite(
      form,
      g.rules.find((r) => r.left.join('') === 'bC')!,
      2,
    ); // aabcBC
    expect(form.join('')).toBe('aabcBC');
    // Only the "BC" pair could still change, but no rule has left side cB, BC or cB.
    expect(applicable(form, g)).toEqual([]);
  });
});

describe('membership search', () => {
  it('agrees with the language predicate for every word up to length 7', () => {
    const g = abc();
    for (const w of words(7)) {
      const v = searchMembership(g, [...w], { maxNodes: 200000 });
      expect(v.status, w).toBe(inL(w) ? 'ACCEPT' : 'REJECT');
    }
  }, 120000);
  it('finds shortest derivations of length (n² + 5n) / 2', () => {
    const g = abc();
    for (const n of [1, 2, 3]) {
      const w = 'a'.repeat(n) + 'b'.repeat(n) + 'c'.repeat(n);
      const v = searchMembership(g, [...w], { maxNodes: 500000 });
      expect(v.status).toBe('ACCEPT');
      if (v.status === 'ACCEPT') expect(v.steps.length).toBe((n * n + 5 * n) / 2);
    }
  });
  it('reports UNKNOWN when the node budget is exhausted', () => {
    const v = searchMembership(abc(), [...'aaabbbccc'], { maxNodes: 5 });
    expect(v.status).toBe('UNKNOWN');
  });
  it('never claims REJECT without the noncontracting guarantee', () => {
    const g = parseGrammar('a', 'S A B', 'S', 'S → AB\nAB → A\nA → a');
    expect(searchMembership(g, ['a'], { maxNodes: 1000 }).status).toBe('ACCEPT');
    const v = searchMembership(g, ['a', 'a'], { maxNodes: 1000 });
    expect(v.status).toBe('UNKNOWN');
  });
  it('handles the empty word through the start exception only', () => {
    const p = grammarPresets.find((x) => x.id === 'epsilon')!;
    const g = parseGrammar(p.terminals, p.variables, p.start, p.rules);
    expect(searchMembership(g, [], { maxNodes: 10 }).status).toBe('ACCEPT');
    expect(searchMembership(abc(), [], { maxNodes: 10 }).status).toBe('REJECT');
    expect(searchMembership(g, [...'abc'], { maxNodes: 10000 }).status).toBe('ACCEPT');
  });
  it('rejects non-terminal targets', () => {
    expect(() => searchMembership(abc(), ['B'], { maxNodes: 10 })).toThrow();
  });
});

describe('LBA for aⁿbⁿcⁿ', () => {
  const runOn = (input: string, limit = 100000) => {
    const m = compile({ ...lba, input });
    let s = m.initial;
    while (s.status === 'Ready' || s.status === 'Running') {
      const next = advance(m, s, limit);
      expect(next.head).toBeGreaterThanOrEqual(0);
      expect(next.head).toBeLessThanOrEqual(m.max);
      expect(next.tape.get(0)).toBe('⊢');
      expect(next.tape.get(m.max)).toBe('⊣');
      expect(next.tape.size).toBe(input.length + 2);
      s = next;
    }
    return s;
  };
  it('agrees with an independent predicate on all 29,524 words of length ≤ 9', () => {
    let count = 0;
    for (const w of words(9)) {
      count++;
      expect(runOn(w).status, w).toBe(inL(w) ? 'Accepted' : 'Rejected');
    }
    expect(count).toBe(29524);
  }, 120000);
  it('accepts long members and rejects near misses', () => {
    for (const n of [10, 15, 21]) {
      const w = 'a'.repeat(n) + 'b'.repeat(n) + 'c'.repeat(n);
      expect(runOn(w).status).toBe('Accepted');
      expect(runOn(w.slice(1)).status).toBe('Rejected');
      expect(runOn(w + 'c').status === 'Rejected' || w.length + 1 > 64).toBe(true);
      expect(runOn('a'.repeat(n) + 'b'.repeat(n + 1) + 'c'.repeat(n - 1)).status).toBe('Rejected');
    }
  });
  it('produces the documented trace for aabbcc', () => {
    const m = compile({ ...lba, input: 'aabbcc' });
    const { final, history } = run(m, 1000, true);
    expect(final.status).toBe('Accepted');
    const marks = history.filter((s) => s.last && s.last.read !== s.last.write);
    expect(marks.map((s) => s.last!.read + '→' + s.last!.write)).toEqual([
      'a→X',
      'b→Y',
      'c→Z',
      'a→X',
      'b→Y',
      'c→Z',
    ]);
    expect(tapeCells(m, final).join('')).toBe('⊢XXYYZZ⊣');
    expect(final.steps).toBe(history.length);
  });
  it('reports an execution limit instead of a rejection', () => {
    const m = compile({ ...lba, input: 'aabbcc' });
    expect(run(m, 10).final.status).toBe('Execution limit reached');
  });
  it('rejects the empty word and invalid symbols', () => {
    expect(runOn('').status).toBe('Rejected');
    expect(() => compile({ ...lba, input: 'abd' })).toThrow();
    expect(() => compile({ ...lba, input: 'a'.repeat(65) })).toThrow();
  });
  it('refuses programs that overwrite or cross an end marker', () => {
    const bad: Program = {
      ...lba,
      transitions: lba.transitions.replace('back ⊢ pick ⊢ R', 'back ⊢ pick ⊢ L'),
    };
    expect(() => compile(bad)).toThrow();
  });
});
