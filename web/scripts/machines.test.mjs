import test from 'node:test';
import assert from 'node:assert/strict';
import { advance, compile, flip, lba, presets, signature } from '../src/engines/machine.ts';
import { tour, growth, coloring, subset } from '../src/engines/challenges.ts';
function run(program, limit = 500) {
  const m = compile(program);
  let s = m.initial;
  while (['Running', 'Ready'].includes(s.status)) {
    const next = advance(m, s, limit);
    if (m.bounded) assert.ok(next.head >= 0 && next.head <= m.max);
    s = next;
  }
  return s;
}
test('LBA compares every string of length at most six against an independent language predicate', () => {
  for (let n = 0; n <= 6; n++)
    for (let i = 0; i < 3 ** n; i++) {
      const word = n
        ? i
            .toString(3)
            .padStart(n, '0')
            .split('')
            .map((c) => 'abc'[Number(c)])
            .join('')
        : '';
      const expected =
        n > 0 && n % 3 === 0 && word === 'a'.repeat(n / 3) + 'b'.repeat(n / 3) + 'c'.repeat(n / 3);
      assert.equal(run({ ...lba, input: word }).status, expected ? 'Accepted' : 'Rejected', word);
    }
});
test('TM rewrites without mutating prior tape; binary carry crosses left origin', () => {
  const m = compile(flip);
  const first = advance(m, m.initial, 20);
  assert.equal(first.tape.get(0), '0');
  assert.equal(m.initial.tape.get(0), '1');
  const result = run({ ...presets['Binary increment'], input: '111' });
  assert.equal(result.status, 'Accepted');
  assert.equal(result.tape.get(-1), '1');
  assert.equal(
    [...result.tape.entries()]
      .sort(([a], [b]) => a - b)
      .map((p) => p[1])
      .join(''),
    '1000',
  );
});
test('reject, stuck, invalid configuration, bounded move, and cap remain distinct', () => {
  assert.equal(run(presets.Reject).status, 'Rejected');
  assert.equal(run({ ...flip, transitions: '' }).status, 'Undefined transition');
  assert.equal(run(presets['Unbounded walk'], 8).status, 'Execution limit reached');
  assert.equal(run({ ...lba, input: '', transitions: 'q0 ⊣ q0 ⊣ R' }).status, 'Boundary violation');
  assert.throws(() => compile({ ...flip, input: 'a' }));
  assert.throws(() => compile({ ...flip, transitions: flip.transitions + '\nq0 1 accept 0 S' }));
  const loop = compile(presets['Repeated configuration']);
  assert.equal(signature(loop.initial), signature(advance(loop, loop.initial, 10)));
});
test('square tour, bounds and greedy comparison', () => {
  const square = [
    [0, 0],
    [1, 0],
    [1, 1],
    [0, 1],
  ];
  for (const mode of [true, false]) {
    const s = tour(square, mode);
    assert.equal(s.distance, 4);
    assert.equal(s.route.at(-1), 0);
    assert.equal(new Set(s.route).size, 4);
  }
  assert.throws(() => tour(Array(9).fill([0, 0]), false));
});
test('subset certificates preserve indices, negative values and empty subset', () => {
  assert.equal(subset([3, 7, 3], 6, [0, 2]).found, true);
  assert.throws(() => subset([3, 7, 3], 6, [0, 0]));
  assert.equal(subset([-3, 5], 2).found, true);
  assert.equal(subset([], 0).found, true);
  assert.equal(subset([], 1).found, false);
});
test('graph verification and known growth values', () => {
  const triangle = [
    [0, 1],
    [1, 2],
    [0, 2],
  ];
  assert.equal(coloring([1, 2, 3], triangle, 3).valid, true);
  assert.equal(coloring([1, 2, 1], triangle, 2).conflicts.length, 1);
  assert.equal(coloring([0, 0, 0], triangle, 3).valid, false);
  assert.deepEqual(growth(2), [1, 1, 2, 2, 4, 8, 4, 2n]);
  assert.equal(growth(30)[7], 265252859812191058636308480000000n);
});
test('palindrome recognizer agrees with reversal for every binary input through length seven', () => {
  for (let n = 0; n <= 7; n++)
    for (let i = 0; i < 2 ** n; i++) {
      const w = n ? i.toString(2).padStart(n, '0') : '';
      assert.equal(
        run({ ...presets['Binary palindrome'], input: w }).status,
        w === [...w].reverse().join('') ? 'Accepted' : 'Rejected',
        w,
      );
    }
});
test('unary addition accepts empty operands and rejects missing or duplicate separators', () => {
  for (let a = 0; a <= 5; a++)
    for (let b = 0; b <= 5; b++) {
      const s = run({ ...presets['Unary addition'], input: '1'.repeat(a) + '+' + '1'.repeat(b) });
      assert.equal(s.status, 'Accepted');
      assert.equal(s.tape.size, a + b);
      for (let i = 0; i < a + b; i++) assert.equal(s.tape.get(i), '1');
    }
  for (const input of ['', '11', '1++1'])
    assert.equal(run({ ...presets['Unary addition'], input }).status, 'Rejected');
});
