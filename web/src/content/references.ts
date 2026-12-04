// Only references whose bibliographic data was checked are listed. DOIs are included where the
// record was corroborated (see docs/ACADEMIC_VALIDATION.md); others are cited without a DOI.
export interface Reference {
  id: string;
  citation: string;
  scope: readonly [string, string];
  url?: string;
}
export const references: Reference[] = [
  {
    id: 'sipser',
    citation:
      'Sipser, M. (2013). Introduction to the Theory of Computation (3rd ed.). Cengage Learning.',
    scope: [
      'Bagian 1.4 (bahasa nonregular), 2.1–2.3 (CFG, PDA, bahasa non-context-free), 3.1 (mesin Turing), 5.1 (LBA dan keputusan A_LBA).',
      'Sections 1.4 (nonregular languages), 2.1–2.3 (CFGs, PDAs, non-context-free languages), 3.1 (Turing machines), 5.1 (LBAs and deciding A_LBA).',
    ],
  },
  {
    id: 'hu79',
    citation:
      'Hopcroft, J. E., & Ullman, J. D. (1979). Introduction to Automata Theory, Languages, and Computation. Addison-Wesley.',
    scope: [
      'Bab 9, The Chomsky Hierarchy: grammar context-sensitive dan linear bounded automata.',
      'Chapter 9, The Chomsky Hierarchy: context-sensitive grammars and linear bounded automata.',
    ],
  },
  {
    id: 'hmu',
    citation:
      'Hopcroft, J. E., Motwani, R., & Ullman, J. D. (2007). Introduction to Automata Theory, Languages, and Computation (3rd ed.). Pearson Addison-Wesley.',
    scope: [
      'Automata hingga, bahasa regular, grammar context-free, pushdown automata dan mesin Turing.',
      'Finite automata, regular languages, context-free grammars, pushdown automata and Turing machines.',
    ],
  },
  {
    id: 'linz',
    citation:
      'Linz, P. (2017). An Introduction to Formal Languages and Automata (6th ed.). Jones & Bartlett Learning.',
    scope: [
      'Bab 11, A Hierarchy of Formal Languages and Automata: grammar dan bahasa context-sensitive, LBA.',
      'Chapter 11, A Hierarchy of Formal Languages and Automata: context-sensitive grammars and languages, LBAs.',
    ],
  },
  {
    id: 'chomsky59',
    citation:
      'Chomsky, N. (1959). On certain formal properties of grammars. Information and Control, 2(2), 137–167.',
    scope: [
      'Sumber historis klasifikasi grammar bertingkat (hierarki Chomsky).',
      'Historical source of the graded classification of grammars (Chomsky hierarchy).',
    ],
  },
  {
    id: 'myhill60',
    citation:
      'Myhill, J. (1960). Linear bounded automata (WADD Technical Note 60-165). Wright-Patterson Air Force Base.',
    scope: ['Model LBA deterministik pertama.', 'First (deterministic) LBA model.'],
  },
  {
    id: 'landweber63',
    citation:
      'Landweber, P. S. (1963). Three theorems on phrase structure grammars of type 1. Information and Control, 6(2), 131–136.',
    scope: [
      'Bahasa yang diterima LBA deterministik adalah context-sensitive.',
      'Languages accepted by deterministic LBAs are context-sensitive.',
    ],
    url: 'https://doi.org/10.1016/S0019-9958(63)90169-4',
  },
  {
    id: 'kuroda64',
    citation:
      'Kuroda, S.-Y. (1964). Classes of languages and linear-bounded automata. Information and Control, 7(2), 207–223.',
    scope: [
      'LBA nondeterministik mengenali tepat bahasa context-sensitive; merumuskan masalah LBA.',
      'Nondeterministic LBAs accept exactly the context-sensitive languages; poses the LBA problems.',
    ],
    url: 'https://doi.org/10.1016/S0019-9958(64)90120-2',
  },
  {
    id: 'immerman88',
    citation:
      'Immerman, N. (1988). Nondeterministic space is closed under complementation. SIAM Journal on Computing, 17(5), 935–938.',
    scope: [
      'Teorema Immerman–Szelepcsényi: CSL tertutup terhadap komplemen.',
      'Immerman–Szelepcsényi theorem: CSLs are closed under complement.',
    ],
    url: 'https://doi.org/10.1137/0217058',
  },
  {
    id: 'szelepcsenyi88',
    citation:
      'Szelepcsényi, R. (1988). The method of forced enumeration for nondeterministic automata. Acta Informatica, 26(3), 279–284.',
    scope: [
      'Bukti independen ketertutupan komplemen ruang nondeterministik.',
      'Independent proof of complement closure for nondeterministic space.',
    ],
    url: 'https://doi.org/10.1007/BF00299636',
  },
  {
    id: 'shieber85',
    citation:
      'Shieber, S. M. (1985). Evidence against the context-freeness of natural language. Linguistics and Philosophy, 8(3), 333–343.',
    scope: [
      'Ketergantungan silang dalam bahasa Jerman Swiss sebagai bukti bahasa alami tidak context-free.',
      'Cross-serial dependencies in Swiss German as evidence that natural language is not context-free.',
    ],
  },
  {
    id: 'mit',
    citation: 'Sipser, M. (2020). 18.404J Theory of Computation, Fall 2020. MIT OpenCourseWare.',
    scope: ['Catatan kuliah daring terbuka.', 'Open online lecture notes.'],
    url: 'https://ocw.mit.edu/courses/18-404j-theory-of-computation-fall-2020/pages/lecture-notes/',
  },
];
export const referenceById = Object.fromEntries(references.map((r) => [r.id, r]));
/** "Sipser (2013)" style label derived from the citation itself. */
export function shortCite(r: Reference) {
  const m = /^([^,(]+?)(?:,|\s\().*?\((\d{4}[a-z]?)\)/.exec(r.citation);
  return m ? m[1]!.trim() + ' (' + m[2] + ')' : r.id;
}
