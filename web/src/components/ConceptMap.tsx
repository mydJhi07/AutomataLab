import { useTranslation } from '../config/language';
import { useState } from 'react';

const baseConcepts = [
  ['Bahasa formal', 'Himpunan string di atas suatu alfabet.', 'foundation'],
  ['Grammar', 'Sistem produksi yang menurunkan string dari simbol awal.', 'foundation'],
  [
    'Hierarki Chomsky',
    'Empat keluarga grammar menghasilkan empat kelas bahasa bertingkat.',
    'foundation',
  ],
  ['Regular grammar', 'Grammar linear kanan atau linear kiri yang konsisten.', 'foundation'],
  ['Context-free grammar', 'Setiap sisi kiri produksi berupa satu nonterminal.', 'foundation'],
  [
    'Context-sensitive grammar',
    'Pada bentuk non-contracting, panjang hasil sekurangnya sepanjang sisi kiri. Pengecualian ε memerlukan syarat simbol awal.',
    'csg',
  ],
  [
    'Unrestricted grammar',
    'Sisi kiri memuat sedikitnya satu nonterminal. Sisi kanan dapat kosong.',
    'ug',
  ],
  ['Finite automata', 'Kontrol hingga mencukupi untuk mengenali bahasa regular.', 'foundation'],
  [
    'Pushdown automata',
    'Kontrol hingga dan sebuah stack. Model nondeterministik mengenali tepat bahasa context-free.',
    'foundation',
  ],
  [
    'Linear bounded automata',
    'Pita kerja dibatasi secara linear terhadap panjang input. Model nondeterministik mengenali tepat bahasa context-sensitive.',
    'csg',
  ],
  [
    'Turing machine',
    'Kontrol hingga dengan head baca-tulis pada pita yang dapat berkembang.',
    'tm',
  ],
  ['Decidability', 'Ada mesin yang selalu berhenti dan menjawab membership dengan benar.', 'tm'],
  [
    'Recognizability',
    'Semua anggota diterima dalam waktu berhingga. Pada nonanggota mesin dapat menolak atau berjalan terus.',
    'tm',
  ],
  [
    'Computability',
    'Mempelajari masalah yang memiliki solusi algoritmis dan batas kemampuan algoritma.',
    'tm',
  ],
  [
    'Computational complexity',
    'Mengukur sumber daya algoritma sebagai fungsi panjang encoding input.',
    'cc',
  ],
  ['P', 'Bahasa yang diputuskan mesin deterministik dalam waktu polinomial.', 'cc'],
  [
    'NP',
    'Bahasa dengan sertifikat keanggotaan berukuran polinomial yang dapat diperiksa dalam waktu polinomial.',
    'cc',
  ],
  [
    'NP-hard',
    'Setiap bahasa dalam NP dapat direduksi ke masalah ini melalui reduksi many-one waktu polinomial.',
    'cc',
  ],
  ['NP-complete', 'Masalah keputusan yang berada di NP sekaligus NP-hard.', 'cc'],
] as const;
const englishDefinitions = [
  'A set of strings over an alphabet.',
  'A system of productions deriving strings from a start symbol.',
  'Four grammatical families generate nested language classes.',
  'A consistently right-linear or left-linear grammar.',
  'Every production has exactly one nonterminal on its left.',
  'In noncontracting form, a right side is at least as long as its left side, subject to a restricted start-symbol ε exception.',
  'The left side contains a nonterminal. The right side may be empty.',
  'Finite control recognizes exactly the regular languages.',
  'Finite control with one stack. Nondeterministic PDAs recognize exactly the context-free languages.',
  'Linear working space in input length. Nondeterministic LBAs recognize exactly the context-sensitive languages.',
  'Finite control and a read/write head on a potentially unbounded tape.',
  'A machine always halts and correctly decides membership.',
  'All members are accepted in finite time. A nonmember may be rejected or run forever.',
  'The study of algorithmically solvable problems and the limits of algorithms.',
  'Resource usage as a function of input encoding length.',
  'Languages decidable by deterministic machines in polynomial time.',
  'Languages with polynomial-size membership certificates verifiable in polynomial time.',
  'Every NP language reduces to this problem via a polynomial-time many-one reduction.',
  'Decision problems that are both in NP and NP-hard.',
];
const englishRelations: Record<string, string> = {
  'Prasyarat belajar': 'Learning prerequisite',
  'Inklusi ketat kelas bahasa': 'Strict language-class inclusion',
  'Ekuivalensi kelas bahasa': 'Equivalent language classes',
  'Ekuivalensi kelas bahasa · NPDA': 'Equivalent language classes · NPDA',
  'Ekuivalensi kelas bahasa · NLBA': 'Equivalent language classes · NLBA',
  'Ekuivalensi kelas bahasa · pengenalan': 'Equivalent language classes · recognition',
  'Hubungan konseptual': 'Conceptual relationship',
  'Inklusi kelas · P ⊆ NP': 'Class inclusion · P ⊆ NP',
  'Inklusi kelas': 'Class inclusion',
};
const relations: [number, number, string][] = [
  [0, 1, 'Prasyarat belajar'],
  [1, 2, 'Prasyarat belajar'],
  [2, 3, 'Prasyarat belajar'],
  [3, 4, 'Inklusi ketat kelas bahasa'],
  [4, 5, 'Inklusi ketat kelas bahasa'],
  [5, 6, 'Inklusi ketat kelas bahasa'],
  [3, 7, 'Ekuivalensi kelas bahasa'],
  [4, 8, 'Ekuivalensi kelas bahasa · NPDA'],
  [5, 9, 'Ekuivalensi kelas bahasa · NLBA'],
  [6, 10, 'Ekuivalensi kelas bahasa · pengenalan'],
  [10, 11, 'Hubungan konseptual'],
  [10, 12, 'Hubungan konseptual'],
  [11, 12, 'Inklusi ketat kelas bahasa'],
  [12, 13, 'Hubungan konseptual'],
  [13, 14, 'Prasyarat belajar'],
  [14, 15, 'Hubungan konseptual'],
  [15, 16, 'Inklusi kelas · P ⊆ NP'],
  [18, 16, 'Inklusi kelas'],
  [18, 17, 'Inklusi kelas'],
];
export function ConceptMap() {
  const tr = useTranslation();
  const [selected, select] = useState(0);
  const concepts = baseConcepts.map(
    ([title, desc, module], i) =>
      [
        tr(title, i === 0 ? 'Formal language' : i === 2 ? 'Chomsky hierarchy' : title),
        tr(desc, englishDefinitions[i]!),
        module,
      ] as const,
  );
  const concept = concepts[selected]!;
  return (
    <>
      <header className="pagehead">
        <div className="eyebrow">05 / Computation map</div>
        <h1>The computation map.</h1>
        <p>
          {tr(
            'Pilih konsep untuk melihat definisi dan arah hubungannya.',
            'Select a concept to examine its definition and the direction of its relationships.',
          )}
        </p>
      </header>
      <div className="study-layout">
        <nav className="sidebox" aria-label={tr('Konsep', 'Concepts')}>
          {concepts.map(([name], i) => (
            <button
              className="btn"
              key={name}
              aria-pressed={i === selected}
              onClick={() => select(i)}
            >
              {name}
            </button>
          ))}
        </nav>
        <article className="article" aria-live="polite">
          <h2>{concept[0]}</h2>
          <p>{concept[1]}</p>
          <a className="btn primary" href={'#/learn/' + concept[2]}>
            {tr('Baca modul terkait', 'Read related module')}
          </a>
          <h2>{tr('Relasi konsep', 'Concept relationships')}</h2>
          <ul>
            {relations
              .filter(([from, to]) => from === selected || to === selected)
              .map(([from, to, label]) => (
                <li key={from + '-' + to}>
                  <strong>{tr(label, englishRelations[label]!)}</strong>
                  <p>
                    {concepts[from]![0]} → {concepts[to]![0]}
                  </p>
                  <button className="btn" onClick={() => select(from === selected ? to : from)}>
                    {tr('Jelajahi ', 'Explore ')}
                    {concepts[from === selected ? to : from]![0]}
                  </button>
                </li>
              ))}
          </ul>
        </article>
      </div>
    </>
  );
}
