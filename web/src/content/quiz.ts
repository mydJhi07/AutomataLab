import type { Bi, ChapterId } from './types';

export type Level = 'beginner' | 'intermediate' | 'advanced';
export type Kind =
  | 'multiple-choice'
  | 'true-false'
  | 'classification'
  | 'rule-validation'
  | 'context-matching'
  | 'derivation'
  | 'lba-prediction'
  | 'reasoning'
  | 'proof';
export interface Question {
  id: string;
  chapter: ChapterId;
  section: string;
  level: Level;
  kind: Kind;
  prompt: Bi;
  choices: Bi[];
  answer: number;
  explanation: Bi;
}
const TF: Bi[] = [
  ['Benar', 'True'],
  ['Salah', 'False'],
];

export const questions: Question[] = [
  // Chapter 01 — Understanding CSG
  {
    id: 'u01',
    chapter: 'understand',
    section: 'grammar',
    level: 'beginner',
    kind: 'multiple-choice',
    prompt: [
      'Dalam G = (V, Σ, P, S), komponen Σ adalah …',
      'In G = (V, Σ, P, S), the component Σ is …',
    ],
    choices: [
      ['himpunan nonterminal', 'the set of nonterminals'],
      ['himpunan terminal', 'the set of terminals'],
      ['himpunan produksi', 'the set of productions'],
      ['simbol awal', 'the start symbol'],
    ],
    answer: 1,
    explanation: [
      'Σ berisi terminal, simbol yang muncul di string akhir. V berisi nonterminal, P produksi, S simbol awal.',
      'Σ holds the terminals, the symbols of final strings. V holds nonterminals, P productions, S the start symbol.',
    ],
  },
  {
    id: 'u02',
    chapter: 'understand',
    section: 'symbols',
    level: 'beginner',
    kind: 'true-false',
    prompt: [
      'String kosong ε adalah anggota L_abc = {aⁿbⁿcⁿ | n ≥ 1}.',
      'The empty string ε belongs to L_abc = {aⁿbⁿcⁿ | n ≥ 1}.',
    ],
    choices: TF,
    answer: 1,
    explanation: [
      'Salah. ε berasal dari n = 0, sedangkan syaratnya n ≥ 1.',
      'False. ε would need n = 0, but the condition is n ≥ 1.',
    ],
  },
  {
    id: 'u03',
    chapter: 'understand',
    section: 'definition',
    level: 'beginner',
    kind: 'multiple-choice',
    prompt: [
      'Pada aturan αAβ → αγβ, bagian yang dipertahankan adalah …',
      'In the rule αAβ → αγβ, the preserved parts are …',
    ],
    choices: [
      ['A dan γ', 'A and γ'],
      ['α dan β', 'α and β'],
      ['hanya γ', 'only γ'],
      ['seluruh sisi kiri', 'the whole left side'],
    ],
    answer: 1,
    explanation: [
      'α dan β muncul identik di kedua sisi; hanya A yang diganti γ.',
      'α and β appear identically on both sides; only A is replaced by γ.',
    ],
  },
  {
    id: 'u04',
    chapter: 'understand',
    section: 'definition',
    level: 'beginner',
    kind: 'multiple-choice',
    prompt: ['Syarat untuk γ pada bentuk kontekstual adalah …', 'In contextual form, γ must be …'],
    choices: [
      ['boleh kosong', 'possibly empty'],
      ['tidak kosong', 'nonempty'],
      ['hanya terminal', 'terminals only'],
      ['sepanjang A', 'as long as A'],
    ],
    answer: 1,
    explanation: [
      'γ ∈ (V ∪ Σ)⁺. Karena itu aturan kontekstual tidak pernah memperpendek string. Pengecualian satu-satunya adalah S → ε.',
      'γ ∈ (V ∪ Σ)⁺, so contextual rules never shorten the string. The only exception is S → ε.',
    ],
  },
  {
    id: 'u05',
    chapter: 'understand',
    section: 'definition',
    level: 'intermediate',
    kind: 'classification',
    prompt: [
      'Dengan B nonterminal dan a, b terminal, aturan aB → ab adalah …',
      'With B a nonterminal and a, b terminals, the rule aB → ab is …',
    ],
    choices: [
      ['kontekstual dengan α = a, A = B, γ = b', 'contextual with α = a, A = B, γ = b'],
      ['kontekstual dengan β = a', 'contextual with β = a'],
      ['tidak sah karena ada terminal di kiri', 'illegal because a terminal is on the left'],
      ['memperpendek string', 'length-decreasing'],
    ],
    answer: 0,
    explanation: [
      'Konteks kiri α = a dipertahankan, B diganti b, β = ε. Terminal boleh menjadi konteks.',
      'The left context α = a is kept, B becomes b, β = ε. Terminals may serve as context.',
    ],
  },
  {
    id: 'u06',
    chapter: 'understand',
    section: 'noncontracting',
    level: 'intermediate',
    kind: 'rule-validation',
    prompt: [
      'Aturan mana yang non-contracting tetapi tidak berbentuk αAβ → αγβ?',
      'Which rule is noncontracting but not of the form αAβ → αγβ?',
    ],
    choices: [
      ['aB → ab', 'aB → ab'],
      ['CB → BC', 'CB → BC'],
      ['S → aBC', 'S → aBC'],
      ['AB → A', 'AB → A'],
    ],
    answer: 1,
    explanation: [
      'CB → BC mempertahankan panjang 2, tetapi menukar dua simbol sehingga tidak ada konteks yang tersalin. AB → A memperpendek.',
      'CB → BC keeps length 2 but swaps two symbols, so no context is copied. AB → A shortens.',
    ],
  },
  {
    id: 'u07',
    chapter: 'understand',
    section: 'noncontracting',
    level: 'intermediate',
    kind: 'true-false',
    prompt: [
      'Grammar S → aS | ε memenuhi pengecualian ε pada CSG.',
      'The grammar S → aS | ε satisfies the CSG ε exception.',
    ],
    choices: TF,
    answer: 1,
    explanation: [
      'Salah. S muncul di sisi kanan aS, sehingga S → ε dapat menghapus S di tengah derivasi.',
      'False. S occurs in the right side aS, so S → ε could delete S mid-derivation.',
    ],
  },
  {
    id: 'u08',
    chapter: 'understand',
    section: 'symbols',
    level: 'intermediate',
    kind: 'reasoning',
    prompt: [
      'Berapa banyak string sepanjang tepat 4 atas Σ = {a, b}?',
      'How many strings of length exactly 4 exist over Σ = {a, b}?',
    ],
    choices: [
      ['8', '8'],
      ['16', '16'],
      ['4', '4'],
      ['32', '32'],
    ],
    answer: 1,
    explanation: [
      'Setiap posisi punya 2 pilihan: 2⁴ = 16.',
      'Each position has 2 choices: 2⁴ = 16.',
    ],
  },
  {
    id: 'u09',
    chapter: 'understand',
    section: 'definition',
    level: 'intermediate',
    kind: 'context-matching',
    prompt: [
      'Bentuk BaB dan aturan aB → ab (B nonterminal). Hasil satu langkah yang sah adalah …',
      'Form BaB and rule aB → ab (B a nonterminal). The result of one legal step is …',
    ],
    choices: [
      ['bab', 'bab'],
      ['Bab', 'Bab'],
      ['Bbb', 'Bbb'],
      ['BaBb', 'BaBb'],
    ],
    answer: 1,
    explanation: [
      'Hanya B terakhir yang didahului a. B pertama tidak memiliki konteks a di kirinya, dan satu langkah hanya mengganti satu kemunculan.',
      'Only the last B is preceded by a. The first B has no a on its left, and one step rewrites one occurrence.',
    ],
  },
  {
    id: 'u10',
    chapter: 'understand',
    section: 'properties',
    level: 'advanced',
    kind: 'reasoning',
    prompt: [
      'Mengapa membership untuk bahasa context-sensitive dapat diputuskan?',
      'Why is membership decidable for context-sensitive languages?',
    ],
    choices: [
      ['Karena setiap CSL regular', 'Because every CSL is regular'],
      [
        'Karena bentuk sentensial pada derivasi w tidak pernah lebih panjang dari |w|, sehingga ruang pencarian berhingga',
        'Because sentential forms on a derivation of w never exceed |w|, so the search space is finite',
      ],
      ['Karena derivasi selalu deterministik', 'Because derivations are always deterministic'],
      ['Karena CSG tidak memiliki rekursi', 'Because CSGs have no recursion'],
    ],
    answer: 1,
    explanation: [
      'Sifat non-contracting membatasi panjang bentuk; himpunan bentuk sepanjang ≤ |w| berhingga sehingga pencarian lengkap selalu berhenti.',
      'The noncontracting property bounds form length; forms of length ≤ |w| are finitely many, so an exhaustive search always halts.',
    ],
  },
  {
    id: 'u11',
    chapter: 'understand',
    section: 'noncontracting',
    level: 'advanced',
    kind: 'multiple-choice',
    prompt: [
      'Pernyataan yang benar tentang definisi kontekstual dan non-contracting adalah …',
      'Which statement about the contextual and noncontracting definitions is correct?',
    ],
    choices: [
      [
        'Setiap aturan non-contracting berbentuk kontekstual',
        'Every noncontracting rule is contextual',
      ],
      ['Keduanya menghasilkan kelas bahasa yang sama', 'They generate the same class of languages'],
      ['Grammar non-contracting lebih kuat', 'Noncontracting grammars are more powerful'],
      ['Grammar kontekstual lebih kuat', 'Contextual grammars are more powerful'],
    ],
    answer: 1,
    explanation: [
      'Kesetaraan berlaku pada kelas bahasa (dengan konvensi ε yang sama), bukan aturan demi aturan; CB → BC adalah contoh tandingan untuk pilihan pertama.',
      'The equivalence holds for language classes (with matching ε conventions), not rule by rule; CB → BC refutes the first option.',
    ],
  },
  {
    id: 'u12',
    chapter: 'understand',
    section: 'properties',
    level: 'advanced',
    kind: 'multiple-choice',
    prompt: [
      'Secara umum, masalah membership CSL adalah …',
      'In general, the CSL membership problem is …',
    ],
    choices: [
      ['dapat diselesaikan dalam waktu linear', 'solvable in linear time'],
      ['dapat diselesaikan dalam waktu polinomial', 'solvable in polynomial time'],
      ['PSPACE-complete', 'PSPACE-complete'],
      ['tidak decidable', 'undecidable'],
    ],
    answer: 2,
    explanation: [
      'Masalah umum "diberikan CSG G dan string w, apakah w ∈ L(G)?" decidable dengan ruang linear terhadap |w| dan PSPACE-complete. Bahkan ada satu CSL tetap yang membership-nya PSPACE-complete. Tanpa P = PSPACE, tidak ada algoritma waktu polinomial.',
      'The general problem "given a CSG G and a string w, is w ∈ L(G)?" is decidable in space linear in |w| and is PSPACE-complete. There is even a single fixed CSL whose membership is PSPACE-complete. Unless P = PSPACE, no polynomial-time algorithm exists.',
    ],
  },
  // Chapter 02 — Comparison
  {
    id: 'c01',
    chapter: 'compare',
    section: 'regular',
    level: 'beginner',
    kind: 'multiple-choice',
    prompt: [
      'Model pengenal untuk bahasa regular adalah …',
      'The recogniser for regular languages is …',
    ],
    choices: [
      ['Pushdown automaton', 'Pushdown automaton'],
      ['Finite automaton', 'Finite automaton'],
      ['Linear bounded automaton', 'Linear bounded automaton'],
      ['Tidak ada', 'None'],
    ],
    answer: 1,
    explanation: [
      'FA (deterministik atau nondeterministik) mengenali tepat bahasa regular.',
      'FAs (deterministic or not) recognise exactly the regular languages.',
    ],
  },
  {
    id: 'c02',
    chapter: 'compare',
    section: 'context-free',
    level: 'beginner',
    kind: 'multiple-choice',
    prompt: [
      'Bahasa mana yang context-free tetapi tidak regular?',
      'Which language is context-free but not regular?',
    ],
    choices: [
      ['a*b*', 'a*b*'],
      ['{aⁿbⁿ | n ≥ 1}', '{aⁿbⁿ | n ≥ 1}'],
      ['{aⁿbⁿcⁿ | n ≥ 1}', '{aⁿbⁿcⁿ | n ≥ 1}'],
      ['{a}', '{a}'],
    ],
    answer: 1,
    explanation: [
      'aⁿbⁿ memerlukan penghitungan tak terbatas (stack), sedangkan a*b* dan {a} regular, dan aⁿbⁿcⁿ tidak context-free.',
      'aⁿbⁿ needs unbounded counting (a stack); a*b* and {a} are regular, and aⁿbⁿcⁿ is not context-free.',
    ],
  },
  {
    id: 'c03',
    chapter: 'compare',
    section: 'hierarchy',
    level: 'beginner',
    kind: 'true-false',
    prompt: [
      'Setiap bahasa regular juga merupakan bahasa context-sensitive.',
      'Every regular language is also context-sensitive.',
    ],
    choices: TF,
    answer: 0,
    explanation: [
      'Benar, karena REG ⊊ CFL ⊊ CSL (dengan konvensi ε yang sesuai).',
      'True, since REG ⊊ CFL ⊊ CSL (with matching ε conventions).',
    ],
  },
  {
    id: 'c04',
    chapter: 'compare',
    section: 'context-free',
    level: 'beginner',
    kind: 'multiple-choice',
    prompt: [
      'Memori tambahan pada pushdown automaton adalah …',
      'The extra memory of a pushdown automaton is …',
    ],
    choices: [
      ['tidak ada', 'none'],
      ['sebuah stack', 'a stack'],
      ['pita sepanjang input', 'a tape as long as the input'],
      ['pita tak hingga dua arah', 'an unbounded two-way tape'],
    ],
    answer: 1,
    explanation: ['PDA = kontrol berhingga + stack LIFO.', 'PDA = finite control + a LIFO stack.'],
  },
  {
    id: 'c05',
    chapter: 'compare',
    section: 'regular',
    level: 'intermediate',
    kind: 'classification',
    prompt: [
      'Grammar S → aT, T → Sb | b memenuhi bentuk paling ketat …',
      'The grammar S → aT, T → Sb | b satisfies the tightest form …',
    ],
    choices: [
      ['regular (linear kanan)', 'regular (right-linear)'],
      [
        'context-free (linear campuran, tidak regular secara bentuk)',
        'context-free (mixed linear, not regular in form)',
      ],
      ['hanya non-contracting', 'noncontracting only'],
      ['hanya Type 0', 'Type 0 only'],
    ],
    answer: 1,
    explanation: [
      'S → aT linear kanan, T → Sb linear kiri. Campuran ini context-free dan menghasilkan aⁿbⁿ, yang tidak regular.',
      'S → aT is right-linear, T → Sb is left-linear. The mix is context-free and generates aⁿbⁿ, which is not regular.',
    ],
  },
  {
    id: 'c06',
    chapter: 'compare',
    section: 'regular',
    level: 'intermediate',
    kind: 'reasoning',
    prompt: ['Mengapa a*b* regular?', 'Why is a*b* regular?'],
    choices: [
      ['Karena memerlukan stack', 'Because it needs a stack'],
      [
        'Karena cukup mengingat fase a atau fase b',
        'Because remembering the a-phase or b-phase suffices',
      ],
      ['Karena memerlukan pita', 'Because it needs a tape'],
      ['Karena jumlah a sama dengan b', 'Because the number of as equals the number of bs'],
    ],
    answer: 1,
    explanation: [
      'Dua state cukup: fase a dan fase b. Tidak ada hitungan yang perlu dibandingkan.',
      'Two states suffice: an a-phase and a b-phase. No counts need comparing.',
    ],
  },
  {
    id: 'c07',
    chapter: 'compare',
    section: 'table',
    level: 'intermediate',
    kind: 'true-false',
    prompt: [
      'Grammar yang ditulis dalam bentuk CSG selalu menghasilkan bahasa yang bukan context-free.',
      'A grammar written in CSG form always generates a non-context-free language.',
    ],
    choices: TF,
    answer: 1,
    explanation: [
      'Salah. S → aS | a adalah CSG yang sah dengan bahasa regular a⁺. Bentuk grammar hanya memberi batas atas.',
      'False. S → aS | a is a legal CSG whose language a⁺ is regular. Grammar form only gives an upper bound.',
    ],
  },
  {
    id: 'c08',
    chapter: 'compare',
    section: 'context-sensitive',
    level: 'intermediate',
    kind: 'multiple-choice',
    prompt: [
      'Model yang cukup untuk mengenali aⁿbⁿcⁿ adalah …',
      'Which model suffices to recognise aⁿbⁿcⁿ?',
    ],
    choices: [
      ['Finite automaton', 'Finite automaton'],
      ['Deterministic PDA', 'Deterministic PDA'],
      ['Nondeterministic PDA', 'Nondeterministic PDA'],
      ['Linear bounded automaton', 'Linear bounded automaton'],
    ],
    answer: 3,
    explanation: [
      'aⁿbⁿcⁿ bukan context-free, jadi tidak ada PDA (deterministik maupun tidak) yang mengenalinya; LBA cukup.',
      'aⁿbⁿcⁿ is not context-free, so no PDA (deterministic or not) recognises it; an LBA does.',
    ],
  },
  {
    id: 'c09',
    chapter: 'compare',
    section: 'hierarchy',
    level: 'intermediate',
    kind: 'multiple-choice',
    prompt: ['Notasi A ⊊ B berarti …', 'The notation A ⊊ B means …'],
    choices: [
      ['A = B', 'A = B'],
      ['A ⊆ B dan ada anggota B di luar A', 'A ⊆ B and some member of B is outside A'],
      ['A dan B saling lepas', 'A and B are disjoint'],
      ['B ⊆ A', 'B ⊆ A'],
    ],
    answer: 1,
    explanation: [
      'Inklusi ketat: termuat dan tidak sama.',
      'Strict inclusion: contained and not equal.',
    ],
  },
  {
    id: 'c10',
    chapter: 'compare',
    section: 'not-context-free',
    level: 'advanced',
    kind: 'proof',
    prompt: [
      'Pada bukti pemompaan dengan s = aᵖbᵖcᵖ, mengapa vxy tidak dapat memuat a dan c sekaligus?',
      'In the pumping proof with s = aᵖbᵖcᵖ, why can vxy not contain both an a and a c?',
    ],
    choices: [
      ['Karena |vy| ≥ 1', 'Because |vy| ≥ 1'],
      [
        'Karena |vxy| ≤ p sedangkan ada p simbol b di antara a dan c',
        'Because |vxy| ≤ p while p bs lie between the as and the cs',
      ],
      ['Karena u kosong', 'Because u is empty'],
      ['Karena p genap', 'Because p is even'],
    ],
    answer: 1,
    explanation: [
      'Jendela yang memuat a dan c harus mencakup seluruh blok b (p simbol) ditambah dua simbol lagi, jadi panjangnya ≥ p + 2 > p.',
      'A window containing an a and a c must span the whole b block (p symbols) plus two more, so its length is ≥ p + 2 > p.',
    ],
  },
  {
    id: 'c11',
    chapter: 'compare',
    section: 'table',
    level: 'advanced',
    kind: 'multiple-choice',
    prompt: [
      'Membership untuk sembarang CFG dapat diputuskan dalam …',
      'Membership for an arbitrary CFG can be decided in …',
    ],
    choices: [
      ['waktu polinomial, misalnya CYK O(n³)', 'polynomial time, e.g. CYK in O(n³)'],
      ['hanya ruang eksponensial', 'exponential space only'],
      ['tidak decidable', 'it is undecidable'],
      ['waktu konstan', 'constant time'],
    ],
    answer: 0,
    explanation: [
      'Algoritma CYK (grammar dalam CNF) memutuskan membership CFG dalam O(n³).',
      'The CYK algorithm (for CNF grammars) decides CFG membership in O(n³).',
    ],
  },
  {
    id: 'c12',
    chapter: 'compare',
    section: 'hierarchy',
    level: 'advanced',
    kind: 'classification',
    prompt: ['Bahasa mana yang berada di CSL − CFL?', 'Which language lies in CSL − CFL?'],
    choices: [
      ['{ww | w ∈ {a,b}⁺}', '{ww | w ∈ {a,b}⁺}'],
      ['{wwᴿ | w ∈ {a,b}*}', '{wwᴿ | w ∈ {a,b}*}'],
      ['a*b*', 'a*b*'],
      ['{aⁿbⁿ | n ≥ 1}', '{aⁿbⁿ | n ≥ 1}'],
    ],
    answer: 0,
    explanation: [
      'Bahasa salinan ww tidak context-free tetapi context-sensitive. Palindrom genap wwᴿ dan aⁿbⁿ context-free; a*b* regular.',
      'The copy language ww is context-sensitive but not context-free. Even palindromes wwᴿ and aⁿbⁿ are context-free; a*b* is regular.',
    ],
  },
  // Chapter 03 — Production rules and derivation
  {
    id: 'd01',
    chapter: 'derive',
    section: 'applying',
    level: 'beginner',
    kind: 'multiple-choice',
    prompt: ['Satu langkah derivasi mengganti …', 'One derivation step rewrites …'],
    choices: [
      ['semua kemunculan sisi kiri', 'every occurrence of the left side'],
      [
        'tepat satu kemunculan sisi kiri dari satu aturan',
        'exactly one occurrence of one rule’s left side',
      ],
      ['semua nonterminal', 'every nonterminal'],
      ['satu terminal', 'one terminal'],
    ],
    answer: 1,
    explanation: [
      'Langkah xuy ⇒ xvy memilih satu aturan u → v dan satu posisi.',
      'A step xuy ⇒ xvy chooses one rule u → v and one position.',
    ],
  },
  {
    id: 'd02',
    chapter: 'derive',
    section: 'walkthrough',
    level: 'beginner',
    kind: 'derivation',
    prompt: [
      'Hasil menerapkan S → aSBC pada bentuk S adalah …',
      'Applying S → aSBC to the form S gives …',
    ],
    choices: [
      ['aSBC', 'aSBC'],
      ['aBC', 'aBC'],
      ['SBC', 'SBC'],
      ['abc', 'abc'],
    ],
    answer: 0,
    explanation: [
      'S diganti seluruhnya oleh sisi kanan aSBC.',
      'S is replaced by the whole right side aSBC.',
    ],
  },
  {
    id: 'd03',
    chapter: 'derive',
    section: 'validity',
    level: 'beginner',
    kind: 'true-false',
    prompt: [
      'Pada grammar non-contracting, panjang bentuk sentensial tidak pernah turun selama derivasi.',
      'In a noncontracting grammar, sentential-form length never decreases during a derivation.',
    ],
    choices: TF,
    answer: 0,
    explanation: [
      'Benar. Setiap langkah mengganti u dengan v, |u| ≤ |v|. (Langkah S → ε hanya mungkin dari bentuk S sendiri.)',
      'True. Each step replaces u by v with |u| ≤ |v|. (The step S → ε is only possible from the form S itself.)',
    ],
  },
  {
    id: 'd04',
    chapter: 'derive',
    section: 'anatomy',
    level: 'beginner',
    kind: 'context-matching',
    prompt: [
      'Pada aaBCBC (posisi dimulai dari 1), di posisi mana CB → BC berlaku?',
      'In aaBCBC (positions start at 1), where does CB → BC apply?',
    ],
    choices: [
      ['3', '3'],
      ['4', '4'],
      ['5', '5'],
      ['2', '2'],
    ],
    answer: 1,
    explanation: [
      'Posisi 4–5 berisi C lalu B. Menggantinya menghasilkan aaBBCC.',
      'Positions 4–5 hold C then B. Rewriting them gives aaBBCC.',
    ],
  },
  {
    id: 'd05',
    chapter: 'derive',
    section: 'walkthrough',
    level: 'intermediate',
    kind: 'derivation',
    prompt: [
      'Dalam grammar aⁿbⁿcⁿ, bentuk mana yang dapat langsung mengikuti aaBBCC?',
      'In the aⁿbⁿcⁿ grammar, which form can directly follow aaBBCC?',
    ],
    choices: [
      ['aabBCC', 'aabBCC'],
      ['aaBBcC', 'aaBBcC'],
      ['aabbCC', 'aabbCC'],
      ['aaBCBC', 'aaBCBC'],
    ],
    answer: 0,
    explanation: [
      'Satu-satunya langkah adalah aB → ab di posisi 2. C belum didahului b atau c, dan BC → CB bukan aturan.',
      'The only step is aB → ab at position 2. No C is preceded by b or c yet, and BC → CB is not a rule.',
    ],
  },
  {
    id: 'd06',
    chapter: 'derive',
    section: 'applying',
    level: 'intermediate',
    kind: 'context-matching',
    prompt: [
      'Pasangan (aturan, posisi) mana yang berlaku pada aabBCC?',
      'Which (rule, position) pair applies to aabBCC?',
    ],
    choices: [
      ['bB → bb di posisi 3', 'bB → bb at position 3'],
      ['bC → bc di posisi 4', 'bC → bc at position 4'],
      ['aB → ab di posisi 2', 'aB → ab at position 2'],
      ['CB → BC di posisi 4', 'CB → BC at position 4'],
    ],
    answer: 0,
    explanation: [
      'Posisi 3–4 berisi b lalu B. Tidak ada C yang didahului b atau c, tidak ada B yang didahului a, dan tidak ada CB.',
      'Positions 3–4 hold b then B. No C follows b or c, no B follows a, and there is no CB.',
    ],
  },
  {
    id: 'd07',
    chapter: 'derive',
    section: 'more-examples',
    level: 'intermediate',
    kind: 'reasoning',
    prompt: [
      'Berapa langkah pada derivasi terpendek aaabbbccc?',
      'How many steps are in the shortest derivation of aaabbbccc?',
    ],
    choices: [
      ['9', '9'],
      ['12', '12'],
      ['15', '15'],
      ['7', '7'],
    ],
    answer: 1,
    explanation: [
      '(n² + 5n)/2 dengan n = 3: 3 ekspansi + 3 pertukaran + 6 terminalisasi = 12.',
      '(n² + 5n)/2 with n = 3: 3 expansions + 3 swaps + 6 terminalisations = 12.',
    ],
  },
  {
    id: 'd08',
    chapter: 'derive',
    section: 'proof',
    level: 'intermediate',
    kind: 'true-false',
    prompt: [
      'Satu derivasi sukses untuk aabbcc membuktikan bahwa L(G) = {aⁿbⁿcⁿ | n ≥ 1}.',
      'One successful derivation of aabbcc proves that L(G) = {aⁿbⁿcⁿ | n ≥ 1}.',
    ],
    choices: TF,
    answer: 1,
    explanation: [
      'Salah. Ia hanya membuktikan aabbcc ∈ L(G). Kesamaan bahasa perlu kelengkapan dan kebenaran.',
      'False. It only proves aabbcc ∈ L(G). Language equality needs completeness and soundness.',
    ],
  },
  {
    id: 'd09',
    chapter: 'derive',
    section: 'more-examples',
    level: 'intermediate',
    kind: 'derivation',
    prompt: [
      'Bentuk aabcBC pada grammar aⁿbⁿcⁿ adalah …',
      'In the aⁿbⁿcⁿ grammar, the form aabcBC is …',
    ],
    choices: [
      ['anggota L(G)', 'a member of L(G)'],
      ['jalan buntu', 'a dead end'],
      ['bentuk awal', 'the start form'],
      ['belum dapat ditentukan', 'undetermined'],
    ],
    answer: 1,
    explanation: [
      'Tidak ada aturan yang berlaku (tidak ada cB, BC, atau B yang didahului a/b), dan bentuknya masih memuat nonterminal.',
      'No rule applies (no cB, BC, or B after a/b), yet the form still contains nonterminals.',
    ],
  },
  {
    id: 'd10',
    chapter: 'derive',
    section: 'proof',
    level: 'advanced',
    kind: 'reasoning',
    prompt: [
      'Invariant #a = #B + #b = #C + #c akan rusak jika aturan mana ditambahkan?',
      'The invariant #a = #B + #b = #C + #c would break if which rule were added?',
    ],
    choices: [
      ['cC → cc', 'cC → cc'],
      ['CB → BC', 'CB → BC'],
      ['aB → abb', 'aB → abb'],
      ['bC → bc', 'bC → bc'],
    ],
    answer: 2,
    explanation: [
      'aB → abb mengganti satu B dengan dua b, menambah #B + #b. Aturan lain hanya menukar atau mengganti satu-satu.',
      'aB → abb replaces one B with two bs, increasing #B + #b. The others only swap or replace one-for-one.',
    ],
  },
  {
    id: 'd11',
    chapter: 'derive',
    section: 'proof',
    level: 'advanced',
    kind: 'proof',
    prompt: [
      'Arah kebenaran (L(G) ⊆ {aⁿbⁿcⁿ}) memerlukan …',
      'The soundness direction (L(G) ⊆ {aⁿbⁿcⁿ}) requires …',
    ],
    choices: [
      ['satu contoh derivasi', 'one example derivation'],
      ['invariant yang berlaku untuk setiap derivasi', 'invariants that hold for every derivation'],
      ['uji semua string sepanjang ≤ 9', 'testing all strings of length ≤ 9'],
      ['pencarian BFS', 'a BFS search'],
    ],
    answer: 1,
    explanation: [
      'Kebenaran harus menutup semua derivasi yang mungkin, termasuk yang buntu; invariant yang dibuktikan dengan induksi melakukannya.',
      'Soundness must cover every possible derivation, including dead ends; invariants proved by induction do this.',
    ],
  },
  {
    id: 'd12',
    chapter: 'derive',
    section: 'proof',
    level: 'advanced',
    kind: 'reasoning',
    prompt: [
      'Jika CB → BC diganti BC → CB, bahasa grammar menjadi …',
      'If CB → BC is replaced by BC → CB, the language becomes …',
    ],
    choices: [
      ['tetap {aⁿbⁿcⁿ}', 'still {aⁿbⁿcⁿ}'],
      ['{abc}', '{abc}'],
      ['∅', '∅'],
      ['semua string atas {a, b, c}', 'all strings over {a, b, c}'],
    ],
    answer: 1,
    explanation: [
      'Untuk n ≥ 2 urutan BⁿCⁿ tak lagi tercapai, sedangkan n = 1 tidak memerlukan pertukaran. Invariant kebenaran tetap berlaku.',
      'For n ≥ 2 the order BⁿCⁿ is unreachable, while n = 1 needs no swap. The soundness invariants still hold.',
    ],
  },
  // Chapter 04 — Linear bounded automata
  {
    id: 'r01',
    chapter: 'recognize',
    section: 'what-is-lba',
    level: 'beginner',
    kind: 'multiple-choice',
    prompt: ['LBA adalah mesin Turing yang …', 'An LBA is a Turing machine that …'],
    choices: [
      ['tidak dapat menulis', 'cannot write'],
      [
        'head-nya dibatasi pada bagian pita yang berisi input',
        'keeps its head on the part of the tape holding the input',
      ],
      ['memiliki stack', 'has a stack'],
      ['hanya bergerak ke kanan', 'only moves right'],
    ],
    answer: 1,
    explanation: [
      'LBA tetap membaca dan menulis dua arah; yang dibatasi adalah ruang pita.',
      'An LBA still reads and writes in both directions; only its tape space is bounded.',
    ],
  },
  {
    id: 'r02',
    chapter: 'recognize',
    section: 'bounds',
    level: 'beginner',
    kind: 'multiple-choice',
    prompt: [
      'Pada simulator, input aabbcc menempati berapa sel pita?',
      'In the simulator, how many tape cells does input aabbcc occupy?',
    ],
    choices: [
      ['6', '6'],
      ['7', '7'],
      ['8', '8'],
      ['12', '12'],
    ],
    answer: 2,
    explanation: [
      'Enam sel data ditambah penanda ⊢ dan ⊣.',
      'Six data cells plus the markers ⊢ and ⊣.',
    ],
  },
  {
    id: 'r03',
    chapter: 'recognize',
    section: 'configurations',
    level: 'beginner',
    kind: 'true-false',
    prompt: [
      'Jika simulator mencapai batas langkah, input pasti ditolak.',
      'If the simulator reaches its step limit, the input is rejected.',
    ],
    choices: TF,
    answer: 1,
    explanation: [
      'Salah. Batas langkah hanya menghentikan pengamatan (status Execution limit reached).',
      'False. The step limit only stops observation (status Execution limit reached).',
    ],
  },
  {
    id: 'r04',
    chapter: 'recognize',
    section: 'algorithm',
    level: 'beginner',
    kind: 'multiple-choice',
    prompt: [
      'Pada LBA demo, simbol X di pita berarti …',
      'On the demo LBA tape, the symbol X means …',
    ],
    choices: [
      ['sebuah state', 'a state'],
      ['sebuah a yang sudah dipasangkan', 'an a that has been matched'],
      ['penanda ujung', 'an end marker'],
      ['sel kosong', 'a blank cell'],
    ],
    answer: 1,
    explanation: [
      'X, Y, Z menandai a, b, c yang sudah dipakai dalam sebuah putaran.',
      'X, Y, Z mark the a, b, c used in a round.',
    ],
  },
  {
    id: 'r05',
    chapter: 'recognize',
    section: 'algorithm',
    level: 'intermediate',
    kind: 'lba-prediction',
    prompt: ['Hasil LBA demo pada input abc adalah …', 'The demo LBA’s result on input abc is …'],
    choices: [
      ['Accept', 'Accept'],
      ['Reject', 'Reject'],
      ['Loop', 'Loop'],
      ['Boundary violation', 'Boundary violation'],
    ],
    answer: 0,
    explanation: [
      'Urutan lolos, satu putaran menghasilkan ⊢XYZ⊣, finish hanya melihat Y dan Z lalu ⊣.',
      'The order check passes, one round yields ⊢XYZ⊣, and finish sees only Y, Z and then ⊣.',
    ],
  },
  {
    id: 'r06',
    chapter: 'recognize',
    section: 'algorithm',
    level: 'intermediate',
    kind: 'lba-prediction',
    prompt: ['Hasil LBA demo pada aabcc adalah …', 'The demo LBA’s result on aabcc is …'],
    choices: [
      ['Accept', 'Accept'],
      ['Reject: findB tidak menemukan b yang belum ditandai', 'Reject: findB finds no unmarked b'],
      ['Reject: urutan blok salah', 'Reject: wrong block order'],
      ['Loop', 'Loop'],
    ],
    answer: 1,
    explanation: [
      'Putaran 1 → ⊢XaYZc⊣. Putaran 2 menandai a kedua, lalu findB bertemu Z sebelum b.',
      'Round 1 → ⊢XaYZc⊣. Round 2 marks the second a, then findB meets Z before any b.',
    ],
  },
  {
    id: 'r07',
    chapter: 'recognize',
    section: 'algorithm',
    level: 'intermediate',
    kind: 'lba-prediction',
    prompt: [
      'Pada input cba, LBA demo menolak di fase …',
      'On input cba, the demo LBA rejects during …',
    ],
    choices: [
      ['penandaan putaran kedua', 'the second marking round'],
      ['pemeriksaan urutan (state q0)', 'the order check (state q0)'],
      ['pemeriksaan sisa (finish)', 'the leftover check (finish)'],
      ['tidak menolak', 'it does not reject'],
    ],
    answer: 1,
    explanation: [
      'q0 mensyaratkan simbol pertama a. Membaca c langsung menuju reject.',
      'q0 requires the first symbol to be a. Reading c goes straight to reject.',
    ],
  },
  {
    id: 'r08',
    chapter: 'recognize',
    section: 'algorithm',
    level: 'intermediate',
    kind: 'lba-prediction',
    prompt: [
      'Setelah putaran penandaan pertama pada aabbcc, isi pita adalah …',
      'After the first marking round on aabbcc, the tape reads …',
    ],
    choices: [
      ['⊢XaYbZc⊣', '⊢XaYbZc⊣'],
      ['⊢XXYYZZ⊣', '⊢XXYYZZ⊣'],
      ['⊢aXbYcZ⊣', '⊢aXbYcZ⊣'],
      ['⊢XYZabc⊣', '⊢XYZabc⊣'],
    ],
    answer: 0,
    explanation: [
      'Setiap putaran menandai a, b dan c pertama yang belum ditandai.',
      'Each round marks the first unmarked a, b and c.',
    ],
  },
  {
    id: 'r09',
    chapter: 'recognize',
    section: 'configurations',
    level: 'intermediate',
    kind: 'reasoning',
    prompt: [
      'Batas atas konfigurasi |Q|·(n+2)·|Γ|ⁿ untuk |Q| = 11, |Γ| = 9, n = 2 adalah …',
      'The configuration bound |Q|·(n+2)·|Γ|ⁿ for |Q| = 11, |Γ| = 9, n = 2 is …',
    ],
    choices: [
      ['3564', '3564'],
      ['396', '396'],
      ['891', '891'],
      ['99', '99'],
    ],
    answer: 0,
    explanation: ['11 · 4 · 81 = 3564.', '11 · 4 · 81 = 3564.'],
  },
  {
    id: 'r10',
    chapter: 'recognize',
    section: 'determinism',
    level: 'advanced',
    kind: 'multiple-choice',
    prompt: [
      'Status pertanyaan "apakah LBA deterministik sekuat LBA nondeterministik?" adalah …',
      'The status of "are deterministic LBAs as powerful as nondeterministic ones?" is …',
    ],
    choices: [
      ['terbukti setara', 'proved equivalent'],
      ['terbukti berbeda', 'proved different'],
      ['masih terbuka', 'still open'],
      ['tidak bermakna', 'meaningless'],
    ],
    answer: 2,
    explanation: [
      'Ini masalah LBA pertama (DSPACE(n) = NSPACE(n)?), yang belum terpecahkan.',
      'This is the first LBA problem (DSPACE(n) = NSPACE(n)?), which remains unsolved.',
    ],
  },
  {
    id: 'r11',
    chapter: 'recognize',
    section: 'determinism',
    level: 'advanced',
    kind: 'multiple-choice',
    prompt: [
      'Kelas CSL tertutup terhadap komplemen berdasarkan …',
      'CSLs are closed under complement by …',
    ],
    choices: [
      ['teorema Savitch', 'Savitch’s theorem'],
      ['teorema Immerman–Szelepcsényi', 'the Immerman–Szelepcsényi theorem'],
      ['lemma pemompaan', 'the pumping lemma'],
      ['teorema Kleene', 'Kleene’s theorem'],
    ],
    answer: 1,
    explanation: [
      'Immerman dan Szelepcsényi (1988) membuktikan NSPACE(s) tertutup terhadap komplemen untuk s(n) ≥ log n, termasuk s(n) = n.',
      'Immerman and Szelepcsényi (1988) proved NSPACE(s) closed under complement for s(n) ≥ log n, including s(n) = n.',
    ],
  },
  {
    id: 'r12',
    chapter: 'recognize',
    section: 'csg-lba',
    level: 'advanced',
    kind: 'proof',
    prompt: [
      'Dalam konstruksi grammar → LBA, mengapa pita sepanjang |w| cukup?',
      'In the grammar → LBA construction, why is a tape of length |w| enough?',
    ],
    choices: [
      [
        'Karena aturan non-contracting, setiap bentuk pada derivasi w panjangnya ≤ |w|',
        'Because the rules are noncontracting, every form on a derivation of w has length ≤ |w|',
      ],
      ['Karena LBA deterministik', 'Because the LBA is deterministic'],
      ['Karena alfabet pita kecil', 'Because the tape alphabet is small'],
      ['Karena grammar regular', 'Because the grammar is regular'],
    ],
    answer: 0,
    explanation: [
      'Derivasi mundur hanya memperpendek atau mempertahankan isi pita.',
      'The reverse derivation only shortens or preserves the tape contents.',
    ],
  },
];

export const finalAssessment = [
  'u03',
  'u06',
  'u10',
  'c02',
  'c05',
  'c10',
  'd04',
  'd05',
  'd11',
  'r02',
  'r06',
  'r10',
];

export interface Proof {
  id: string;
  chapter: ChapterId;
  prompt: Bi;
  criteria: Bi[];
  solution: Bi;
}
export const proofs: Proof[] = [
  {
    id: 'p1',
    chapter: 'understand',
    prompt: [
      'Buktikan bahwa setiap aturan kontekstual non-contracting, dan tunjukkan bahwa kebalikannya tidak berlaku untuk aturan individual.',
      'Prove that every contextual rule is noncontracting, and show the converse fails for individual rules.',
    ],
    criteria: [
      [
        'Menghitung |αAβ| = |α| + 1 + |β| dan |αγβ| = |α| + |γ| + |β|.',
        'Computes |αAβ| = |α| + 1 + |β| and |αγβ| = |α| + |γ| + |β|.',
      ],
      ['Memakai |γ| ≥ 1 untuk menyimpulkan |u| ≤ |v|.', 'Uses |γ| ≥ 1 to conclude |u| ≤ |v|.'],
      [
        'Memberi contoh tandingan seperti CB → BC dan menjelaskan mengapa tidak ada dekomposisi α, A, β.',
        'Gives a counterexample such as CB → BC and explains why no α, A, β decomposition exists.',
      ],
    ],
    solution: [
      'Untuk αAβ → αγβ: |αAβ| = |α| + 1 + |β| ≤ |α| + |γ| + |β| karena |γ| ≥ 1. Jadi setiap aturan kontekstual non-contracting. Untuk CB → BC, coba A = C (α = ε, β = B): sisi kanan harus diakhiri B, padahal diakhiri C. Coba A = B (α = C, β = ε): sisi kanan harus diawali C, padahal diawali B. Tidak ada dekomposisi, walaupun |CB| = |BC|.',
      'For αAβ → αγβ: |αAβ| = |α| + 1 + |β| ≤ |α| + |γ| + |β| since |γ| ≥ 1. So every contextual rule is noncontracting. For CB → BC, try A = C (α = ε, β = B): the right side would have to end with B but ends with C. Try A = B (α = C, β = ε): it would have to start with C but starts with B. No decomposition exists although |CB| = |BC|.',
    ],
  },
  {
    id: 'p2',
    chapter: 'compare',
    prompt: [
      'Buktikan dengan lemma pemompaan bahwa {aⁿbⁿcⁿ | n ≥ 1} tidak context-free.',
      'Prove with the pumping lemma that {aⁿbⁿcⁿ | n ≥ 1} is not context-free.',
    ],
    criteria: [
      ['Memilih s = aᵖbᵖcᵖ untuk p yang diberikan lemma.', 'Chooses s = aᵖbᵖcᵖ for the lemma’s p.'],
      [
        'Menangani kasus v atau y memuat dua jenis simbol (urutan rusak).',
        'Handles the case where v or y holds two symbol types (order breaks).',
      ],
      [
        'Menangani kasus satu jenis per bagian memakai |vxy| ≤ p (paling banyak dua blok bertambah).',
        'Handles the single-type case using |vxy| ≤ p (at most two blocks grow).',
      ],
    ],
    solution: [
      'Andaikan context-free dengan panjang pemompaan p, ambil s = aᵖbᵖcᵖ = uvxyz. Jika v atau y memuat dua jenis simbol, uv²xy²z memiliki simbol yang tidak berurutan. Jika tidak, karena |vxy| ≤ p jendela itu tidak menyentuh a dan c sekaligus, sehingga paling banyak dua hitungan naik dan satu tetap p; dengan |vy| ≥ 1 hitungannya tidak sama. Kedua kasus memberi uv²xy²z ∉ L, kontradiksi.',
      'Assume it is context-free with pumping length p and take s = aᵖbᵖcᵖ = uvxyz. If v or y contains two symbol types, uv²xy²z has symbols out of order. Otherwise, since |vxy| ≤ p the window cannot touch both as and cs, so at most two counts grow while one stays p; with |vy| ≥ 1 the counts differ. Either way uv²xy²z ∉ L, a contradiction.',
    ],
  },
  {
    id: 'p3',
    chapter: 'derive',
    prompt: [
      'Buktikan dengan induksi pada panjang derivasi bahwa setiap bentuk sentensial grammar aⁿbⁿcⁿ memenuhi #a = #B + #b = #C + #c.',
      'Prove by induction on derivation length that every sentential form of the aⁿbⁿcⁿ grammar satisfies #a = #B + #b = #C + #c.',
    ],
    criteria: [
      ['Basis: bentuk S memberi 0 = 0 = 0.', 'Base: the form S gives 0 = 0 = 0.'],
      [
        'Langkah: memeriksa ketujuh aturan satu per satu.',
        'Step: checks all seven rules individually.',
      ],
      [
        'Menyimpulkan bahwa string terminal mempunyai #a = #b = #c.',
        'Concludes that terminal strings have #a = #b = #c.',
      ],
    ],
    solution: [
      'Basis: S tidak memuat a, B, b, C, c. Langkah: anggap bentuk z memenuhi invariant. S → aSBC dan S → aBC menambah tepat satu a, satu B, satu C, jadi ketiga ruas naik satu. CB → BC tidak mengubah hitungan. aB → ab dan bB → bb mengganti satu B dengan satu b (#B + #b tetap). bC → bc dan cC → cc mengganti satu C dengan satu c. Pada string terminal #B = #C = 0, sehingga #a = #b = #c.',
      'Base: S contains no a, B, b, C or c. Step: assume form z satisfies the invariant. S → aSBC and S → aBC each add exactly one a, one B and one C, so all three sides grow by one. CB → BC leaves the counts unchanged. aB → ab and bB → bb replace one B with one b (#B + #b unchanged). bC → bc and cC → cc replace one C with one c. In a terminal string #B = #C = 0, so #a = #b = #c.',
    ],
  },
  {
    id: 'p4',
    chapter: 'recognize',
    prompt: [
      'Buktikan bahwa setiap run LBA demo yang menerima mempunyai input aⁿbⁿcⁿ dengan n ≥ 1.',
      'Prove that every accepting run of the demo LBA has input aⁿbⁿcⁿ with n ≥ 1.',
    ],
    criteria: [
      [
        'Fase pemeriksaan urutan menjamin input berbentuk a⁺b⁺c⁺.',
        'The order check guarantees the input has the form a⁺b⁺c⁺.',
      ],
      [
        'Invariant: setelah k putaran tepat k simbol tiap blok ditandai.',
        'Invariant: after k rounds exactly k symbols of each block are marked.',
      ],
      [
        'Penerimaan memerlukan tidak ada a, b, c tersisa sehingga ketiga blok sama panjang.',
        'Acceptance requires no remaining a, b, c, so all three blocks are equal.',
      ],
    ],
    solution: [
      'Accept hanya dicapai dari finish, yang hanya dicapai dari pick setelah pemeriksaan urutan lolos, jadi input berbentuk aⁱbʲcᵏ dengan i, j, k ≥ 1. Setiap putaran sukses menandai tepat satu a, satu b dan satu c, sehingga setelah r putaran ada r X, r Y, r Z. finish dimasuki ketika tidak ada a tersisa (r = i) dan menerima hanya jika sel sisanya Y atau Z saja, yaitu r = j dan r = k. Maka i = j = k ≥ 1.',
      'Accept is reached only from finish, which is reached only from pick after the order check passed, so the input is aⁱbʲcᵏ with i, j, k ≥ 1. Each successful round marks exactly one a, one b and one c, so after r rounds there are r Xs, Ys and Zs. finish is entered when no a remains (r = i) and accepts only if the remaining cells are Ys and Zs, i.e. r = j and r = k. Hence i = j = k ≥ 1.',
    ],
  },
];
