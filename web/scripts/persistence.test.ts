import { afterEach, describe, expect, it, vi } from 'vitest';
import { moduleBank, loadAnswers } from '../src/content/assessment';
import { englishQuestions } from '../src/content/questions-en';
afterEach(() => vi.unstubAllGlobals());
describe('saved quiz answers', () => {
  const bank = moduleBank('ug');
  it.each(['{', 'null', '{}', '[{"id":"ug-01","option":99}]', '[{"id":"wrong","option":1}]'])(
    'ignores malformed or obsolete progress %s',
    (raw) => {
      vi.stubGlobal('localStorage', { getItem: () => raw });
      expect(loadAnswers('demo', bank)).toEqual([]);
    },
  );
  it('preserves indices in either language', () => {
    vi.stubGlobal('localStorage', { getItem: () => '[{"id":"ug-01","option":0}]' });
    expect(loadAnswers('demo', bank)).toEqual([0]);
    expect(englishQuestions['ug-01']!.choices[0]).toBe('At least one nonterminal');
  });
  it('continues when storage is blocked', () => {
    vi.stubGlobal('localStorage', {
      getItem() {
        throw new Error('blocked');
      },
    });
    expect(loadAnswers('demo', bank)).toEqual([]);
  });
});
