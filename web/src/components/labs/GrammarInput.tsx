import { useId, useMemo, useState } from 'react';
import { useLanguage } from '../../config/language';
import { grammarPresets, parseGrammar, type Grammar, type Preset } from '../../engines/grammar';
import { englishError } from '../../content/validation-en';

export interface GrammarFields {
  terminals: string;
  variables: string;
  start: string;
  rules: string;
  target: string;
}
const fromPreset = (p: Preset): GrammarFields => ({
  terminals: p.terminals,
  variables: p.variables,
  start: p.start,
  rules: p.rules,
  target: p.target,
});

/** Shared, validated grammar editor used by the analyzer, derivation and membership labs. */
export function useGrammarInput(initial = 'abc') {
  const [english] = useLanguage();
  const [preset, setPreset] = useState(initial);
  const [fields, setFields] = useState(() =>
    fromPreset(grammarPresets.find((p) => p.id === initial) ?? grammarPresets[0]!),
  );
  const parsed = useMemo(():
    { grammar: Grammar; error?: undefined } | { grammar?: undefined; error: string } => {
    try {
      return {
        grammar: parseGrammar(fields.terminals, fields.variables, fields.start, fields.rules),
      };
    } catch (e) {
      const message = (e as Error).message;
      return { error: english ? englishError(message) : message };
    }
  }, [fields, english]);
  const choose = (id: string) => {
    const p = grammarPresets.find((x) => x.id === id);
    setPreset(id);
    if (p) setFields(fromPreset(p));
  };
  const update = (patch: Partial<GrammarFields>) => {
    setPreset('custom');
    setFields((f) => ({ ...f, ...patch }));
  };
  return { preset, choose, fields, update, ...parsed };
}

export function GrammarEditor({ input }: { input: ReturnType<typeof useGrammarInput> }) {
  const [english] = useLanguage();
  const id = useId();
  const tr = (a: string, b: string) => (english ? b : a);
  const { fields, update } = input;
  return (
    <div className="grammar-editor">
      <div className="field">
        <label htmlFor={id + 'p'}>{tr('Contoh grammar', 'Example grammar')}</label>
        <select id={id + 'p'} value={input.preset} onChange={(e) => input.choose(e.target.value)}>
          {grammarPresets.map((p) => (
            <option key={p.id} value={p.id}>
              {p.title[english ? 1 : 0]}
            </option>
          ))}
          <option value="custom">{tr('Grammar sendiri', 'Custom grammar')}</option>
        </select>
      </div>
      <div className="field-row">
        <div className="field">
          <label htmlFor={id + 't'}>{tr('Terminal Σ', 'Terminals Σ')}</label>
          <input
            id={id + 't'}
            value={fields.terminals}
            spellCheck={false}
            maxLength={200}
            onChange={(e) => update({ terminals: e.target.value })}
          />
        </div>
        <div className="field">
          <label htmlFor={id + 'v'}>{tr('Nonterminal V', 'Nonterminals V')}</label>
          <input
            id={id + 'v'}
            value={fields.variables}
            spellCheck={false}
            maxLength={200}
            onChange={(e) => update({ variables: e.target.value })}
          />
        </div>
        <div className="field narrow">
          <label htmlFor={id + 's'}>{tr('Awal S', 'Start S')}</label>
          <input
            id={id + 's'}
            value={fields.start}
            spellCheck={false}
            maxLength={4}
            onChange={(e) => update({ start: e.target.value })}
          />
        </div>
      </div>
      <div className="field">
        <label htmlFor={id + 'r'}>
          {tr(
            'Produksi (satu per baris, | untuk alternatif, ε untuk kosong)',
            'Productions (one per line, | for alternatives, ε for empty)',
          )}
        </label>
        <textarea
          id={id + 'r'}
          rows={7}
          value={fields.rules}
          spellCheck={false}
          maxLength={4096}
          onChange={(e) => update({ rules: e.target.value })}
          aria-describedby={input.error ? id + 'e' : undefined}
          aria-invalid={!!input.error}
        />
      </div>
      <div className="symbol-keys" aria-label={tr('Sisipkan simbol', 'Insert symbol')}>
        {['→', 'ε', '|'].map((s) => (
          <button
            key={s}
            type="button"
            className="btn small"
            onClick={() =>
              update({ rules: fields.rules + (s === '|' ? ' | ' : s === '→' ? ' → ' : 'ε') })
            }
          >
            {s}
          </button>
        ))}
      </div>
      {input.error && (
        <p className="error" id={id + 'e'} role="alert">
          {input.error}
        </p>
      )}
    </div>
  );
}
