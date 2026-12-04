import test from 'node:test';
import assert from 'node:assert/strict';
import {
  parseGrammar,
  classify,
  rewrite,
  occurrences,
  abcGrammar,
} from '../src/engines/grammar.ts';
import { httpsLink, youtubeId } from '../src/config/links.ts';

test('complete non-contracting derivation aabbcc', () => {
  const grammar = parseGrammar('a b c', 'S B C', 'S', abcGrammar);
  assert.equal(classify(grammar).type, 1);
  let form = ['S'];
  for (const target of ['aSBC', 'aaBCBC', 'aaBBCC', 'aabBCC', 'aabbCC', 'aabbcC', 'aabbcc']) {
    const successors = grammar.rules.flatMap((rule) =>
      occurrences(form, rule).map((pos) => rewrite(form, rule, pos)),
    );
    const next = successors.find((x) => x.join('') === target);
    assert.ok(next, target);
    form = next;
  }
});
test('orientation, epsilon, contraction', () => {
  for (const [rules, expected] of [
    ['S → aS | ε', 3],
    ['S → Sa | a', 3],
    ['S → aS | Sa', 2],
    ['S → AB\nAB → A', 0],
    ['S → ε | AB\nAB → BA', 1],
    ['S → ε | AB\nAB → SA', 0],
  ]) {
    assert.equal(classify(parseGrammar('a', 'S A B', 'S', rules)).type, expected);
  }
});
test('positions include overlaps and rewriting preserves the prior form', () => {
  const rule = { left: ['A', 'A'], right: [] },
    form = [...'AAA'];
  assert.deepEqual(occurrences(form, rule), [0, 1]);
  assert.deepEqual(rewrite(form, rule, 1), ['A']);
  assert.equal(form.join(''), 'AAA');
  assert.throws(() => rewrite(form, rule, 2));
});
test('invalid grammar declarations and productions', () => {
  for (const rules of ['', 'a → S', 'S →', 'S → b', 'S → a | a'])
    assert.throws(() => parseGrammar('a', 'S', 'S', rules));
  assert.throws(() => parseGrammar('S', 'S', 'S', 'S → ε'));
});
test('validated links and video formats', () => {
  const id = '0123456789a';
  for (const url of [
    'https://youtu.be/' + id,
    'https://www.youtube.com/watch?v=' + id,
    'https://youtube.com/embed/' + id,
  ])
    assert.equal(youtubeId(url), id);
  for (const url of [
    '',
    'https://youtube.com.evil.invalid/watch?v=' + id,
    'https://youtu.be/short',
    'https://user@youtu.be/' + id,
  ])
    assert.equal(youtubeId(url), null);
  assert.equal(httpsLink('javascript:void(0)'), null);
});
