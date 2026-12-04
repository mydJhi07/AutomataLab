export const readings = {
  mit: [
    'MIT OpenCourseWare · Theory of Computation',
    'https://ocw.mit.edu/courses/18-404j-theory-of-computation-fall-2020/pages/lecture-notes/',
  ],
  csg: [
    'Automata Theory and Formal Languages · Linear Bounded Automata and Context-Sensitive Grammars',
    'https://cs.brown.edu/courses/csci1810/fall-2024/resources/ch2_readings/automata_theory_and_formal_languages.pdf#page=168',
  ],
  ug: [
    'University of Mississippi · A Hierarchy of Formal Languages and Automata',
    'https://john.cs.olemiss.edu/~hcc/csci311/notes/chap11/ch11.html',
  ],
  halting: [
    'MIT OpenCourseWare · Undecidability',
    'https://ocw.mit.edu/courses/18-404j-theory-of-computation-fall-2020/pages/lecture-notes/',
  ],
  imitation: [
    'Stanford Encyclopedia of Philosophy · The Turing Test',
    'https://plato.stanford.edu/entries/turing-test/',
  ],
  complexity: [
    'Clay Mathematics Institute · P vs NP',
    'https://www.claymath.org/millennium/p-vs-np/',
  ],
} as const;
export function reading(module: string, number: number) {
  if (module === 'csg') return readings.csg;
  if (module === 'ug') return readings.ug;
  if (module === 'tm' && (number === 14 || number === 15)) return readings.imitation;
  if (module === 'tm' && number === 12) return readings.halting;
  if (module === 'cc' && number === 16) return readings.complexity;
  return readings.mit;
}
