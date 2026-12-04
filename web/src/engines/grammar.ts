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

// Symbols are single Unicode code points. Whitespace separates declarations.
export function parseGrammar(
  terminalsText: string,
  variablesText: string,
  start: string,
  source: string,
): Grammar {
  const terminals = terminalsText.trim().split(/\s+/u).filter(Boolean);
  const variables = variablesText.trim().split(/\s+/u).filter(Boolean);
  const alphabet = [...terminals, ...variables];
  if (alphabet.length > 64 || alphabet.some((x) => [...x].length !== 1 || /[ε|→>-]/u.test(x)))
    throw Error('Gunakan maksimal 64 simbol tunggal. ε dicadangkan untuk string kosong.');
  if (new Set(alphabet).size !== alphabet.length)
    throw Error('Setiap simbol hanya boleh muncul dalam satu deklarasi.');
  if (!variables.includes(start)) throw Error('Simbol awal harus terdaftar sebagai nonterminal.');
  if (!source.trim() || source.length > 4096)
    throw Error('Masukkan aturan produksi sepanjang 1–4096 karakter.');
  const rules: Rule[] = [];
  const seen = new Set<string>();
  for (const [index, line] of source.trim().split(/\r?\n/u).entries()) {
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
  return { terminals, variables, start, rules };
}

export function classify(g: Grammar) {
  const startsOnRight = g.rules.some((r) => r.right.includes(g.start));
  const contracting = g.rules.filter((r) => r.right.length < r.left.length);
  const noncontracting = contracting.every(
    (r) => r.left.length === 1 && r.left[0] === g.start && !r.right.length && !startsOnRight,
  );
  const cfg = g.rules.every((r) => r.left.length === 1);
  // This convention admits terminal strings, unit productions and epsilon.
  const linear = (side: 'left' | 'right') =>
    cfg &&
    g.rules.every((r) => {
      const variables = r.right.filter((x) => g.variables.includes(x));
      if (!variables.length) return true;
      return (
        variables.length === 1 && variables[0] === r.right[side === 'left' ? 0 : r.right.length - 1]
      );
    });
  const right = linear('right'),
    left = linear('left');
  return {
    type: right || left ? 3 : cfg ? 2 : noncontracting ? 1 : 0,
    right,
    left,
    cfg,
    noncontracting,
    contracting,
  };
}
export function occurrences(form: string[], rule: Rule): number[] {
  return form.flatMap((_, index) =>
    rule.left.every((s, i) => form[index + i] === s) ? [index] : [],
  );
}
export function rewrite(form: string[], rule: Rule, index: number): string[] {
  if (!occurrences(form, rule).includes(index)) throw Error('Kemunculan aturan tidak cocok.');
  const result = [...form.slice(0, index), ...rule.right, ...form.slice(index + rule.left.length)];
  if (result.length > 256) throw Error('Batas bentuk sentensial 256 simbol tercapai.');
  return result;
}
export const abcGrammar = 'S → aSBC | aBC\nCB → BC\naB → ab\nbB → bb\nbC → bc\ncC → cc';
