const modules = [
  {
    id: 'csg',
    n: '01',
    type: 'TYPE 1',
    title: 'Context-Sensitive Grammar',
    color: '#f8d541',
    desc: 'Ketika aturan produksi membutuhkan konteks.',
    formula: 'αAβ → αγβ',
    topics: [
      'Introduction to CSG',
      'Formal definition',
      'Production rules',
      'Non-contracting grammar',
      'Regular vs CFG vs CSG',
      'String derivation',
      'Language aⁿbⁿcⁿ',
      'Linear Bounded Automata',
      'LBA components',
      'Language recognition',
      'Applications and limitations',
      'Summary',
    ],
    intro:
      'Context-Sensitive Grammar (CSG) adalah grammar Type 1 yang aturan produksinya dapat bergantung pada simbol di sekitarnya. Ia mampu menghasilkan bahasa yang tidak dapat dihasilkan oleh context-free grammar, misalnya bahasa dengan jumlah a, b, dan c yang sama.',
    definition:
      'Dalam bentuk kontekstual, αAβ → αγβ, A adalah nonterminal dan γ tidak kosong. Bentuk non-contracting yang ekuivalen pada tingkat kelas bahasa menggunakan aturan u → v dengan |u| ≤ |v| dan u mengandung nonterminal. Terdapat pengecualian ε untuk simbol awal dengan syarat tertentu.',
    analogy:
      'Bayangkan suatu kata hanya boleh diganti jika kata di sebelahnya sesuai aturan. Konteks di kiri dan kanan menentukan apakah penggantian sah.',
    example:
      'S ⇒ aSBC ⇒ aaBCBC ⇒ aaBBCC ⇒ aabBCC ⇒ aabbCC ⇒ aabbcC ⇒ aabbcc. Setiap langkah tidak memperpendek string.',
    extra:
      'Linear Bounded Automaton adalah mesin Turing dengan ruang kerja yang dibatasi secara linear terhadap panjang input. LBA nondeterministik mengenali tepat kelas bahasa context-sensitive.',
    lab: 'derive',
  },
  {
    id: 'ug',
    n: '02',
    type: 'TYPE 0',
    title: 'Unrestricted Grammar',
    color: '#d2bde9',
    desc: 'Aturan penulisan ulang paling umum dalam hierarki Chomsky.',
    formula: 'u → v',
    topics: [
      'Introduction',
      'Formal definition',
      'Production rules',
      'String rewriting',
      'Contracting rules',
      'Four grammar types',
      'Recursively enumerable languages',
      'Turing Machine equivalence',
      'Recognition limits',
      'Summary',
    ],
    intro:
      'Unrestricted Grammar adalah grammar Type 0 dalam hierarki Chomsky. Aturannya paling umum: sisi kiri harus mengandung setidaknya satu nonterminal, sedangkan sisi kanan boleh berupa string apa pun, termasuk ε.',
    definition:
      'G = (V, Σ, P, S). Untuk aturan u → v, u ∈ (V ∪ Σ)* V (V ∪ Σ)* dan v ∈ (V ∪ Σ)*. Panjang sisi kanan tidak harus lebih besar atau sama.',
    analogy:
      'Seperti sistem penyuntingan naskah, sekumpulan simbol bisa diubah, diperpanjang, atau dihapus menurut aturan yang diberikan.',
    example:
      'S → AB, AB → A, A → a menghasilkan S ⇒ AB ⇒ A ⇒ a. Aturan AB → A memperpendek string, sehingga tidak memenuhi bentuk non-contracting CSG.',
    extra:
      'Bahasa yang dihasilkan Type 0 adalah bahasa Turing-recognizable (recursively enumerable). Mesin Turing dapat menerima anggota bahasa; pada nonanggota mesin bisa menolak atau tidak berhenti.',
    lab: 'analyzer',
  },
  {
    id: 'tm',
    n: '03',
    type: 'COMPUTABILITY',
    title: 'Turing Machine',
    color: '#a9c9f1',
    desc: 'Mesin abstrak yang mendefinisikan kemampuan komputasi.',
    formula: 'δ(q, a) = (p, b, R)',
    topics: [
      'What is a Turing Machine?',
      'Importance in IT',
      'Tape, head, state',
      'Formal 7-tuple',
      'Transition function',
      'State diagram',
      'Execution trace',
      'Language recognition',
      'Decidable languages',
      'Recognizable languages',
      'Decider vs recognizer',
      'Halting problem',
      'Universal TM',
      'Turing Test',
      'Turing Test vs TM',
      'Summary',
    ],
    intro:
      'Turing Machine adalah model matematis komputasi dengan pita, kepala baca-tulis, state, dan aturan transisi. Model ini mendasari gagasan algoritma, komputabilitas, serta batas masalah yang dapat diselesaikan komputer.',
    definition:
      'M = (Q, Σ, Γ, δ, q₀, qaccept, qreject). Fungsi transisi menentukan simbol yang ditulis, state berikutnya, serta perpindahan head. Pita dapat diperluas secara teoretis tanpa batas.',
    analogy:
      'Bayangkan robot dengan instruksi sederhana dan buku kotak-kotak yang dapat diperpanjang. Robot membaca satu kotak, mengganti simbol, lalu bergerak kiri atau kanan.',
    example:
      'Untuk input 111, mesin yang memiliki δ(q₀,1)=(q₀,0,R) mengubah setiap 1 menjadi 0. Setelah membaca simbol kosong, mesin masuk ke state accept. Hasil pita: 000.',
    extra:
      'Decider selalu berhenti untuk setiap input. Recognizer menerima setiap anggota bahasa tetapi bisa tidak berhenti untuk nonanggota. Turing Test berbeda: ia menguji kemampuan mesin meniru percakapan manusia, bukan kemampuan komputabilitas formal.',
    lab: 'tm',
  },
  {
    id: 'cc',
    n: '04',
    type: 'COMPLEXITY',
    title: 'Computational Complexity',
    color: '#bbd9a0',
    desc: 'Mengukur biaya waktu dan ruang suatu komputasi.',
    formula: 'P ⊆ NP,   NP-C = NP ∩ NP-Hard',
    topics: [
      'Introduction',
      'Input size',
      'Time complexity',
      'Space complexity',
      'Best / average / worst case',
      'Big O, Ω, Θ',
      'Growth rate',
      'Decision vs optimization',
      'Relationship to automata',
      'Deterministic vs nondeterministic',
      'Class P',
      'Class NP',
      'NP-Hard',
      'NP-Complete',
      'Polynomial reduction',
      'P vs NP',
      'Applications',
      'Summary',
    ],
    intro:
      'Computational Complexity mempelajari sumber daya yang dibutuhkan untuk menyelesaikan masalah sebagai fungsi ukuran input, terutama waktu dan ruang. Bahasa formal menyediakan cara merepresentasikan masalah keputusan sebagai himpunan string.',
    definition:
      'T(n) dan S(n) mengukur penggunaan waktu dan ruang. Kelas P berisi masalah keputusan yang dapat diputuskan dalam waktu polinomial deterministik; NP berisi masalah yang sertifikat ya-nya dapat diverifikasi dalam waktu polinomial.',
    analogy:
      'Mengecek apakah rute yang diberikan memenuhi batas jarak jauh lebih mudah daripada mencari rute terbaik dari semua kemungkinan.',
    example:
      'Untuk n = 10, n² = 100 sementara 2ⁿ = 1024 dan n! = 3.628.800. Ini nilai fungsi ilustratif, bukan waktu nyata semua algoritma.',
    extra:
      'NP-Hard berarti setiap masalah NP dapat direduksi dalam waktu polinomial ke masalah tersebut. NP-Complete adalah NP-Hard sekaligus berada di NP. P vs NP masih merupakan masalah terbuka.',
    lab: 'complexity',
  },
];
const foundation = {
  id: 'foundation',
  n: '00',
  type: 'PREREQUISITE',
  title: 'Foundations of Formal Language',
  color: '#e6dfcb',
  desc: 'Dasar alfabet, string, grammar dan automata.',
  formula: 'G = (V, Σ, P, S)',
  topics: [
    'Alphabet and symbols',
    'String',
    'Formal language',
    'Terminal and nonterminal',
    'Grammar and derivation',
    'Regular grammar and FA',
    'CFG and PDA',
    'Chomsky hierarchy',
  ],
  intro:
    'Bahasa formal adalah himpunan string di atas suatu alfabet. Grammar menghasilkan string melalui aturan produksi; automata mengenali string.',
  definition:
    'Alfabet Σ adalah himpunan simbol. Σ* adalah himpunan semua string berhingga, termasuk ε. Bahasa L adalah subset Σ*.',
  analogy:
    'Alfabet adalah kumpulan huruf, string adalah rangkaian huruf, bahasa adalah kumpulan rangkaian yang sah.',
  example:
    'Jika Σ={a,b}, string abba ∈ Σ*. Grammar S → aS | b menghasilkan b, ab, aab, dan seterusnya.',
  extra:
    'Hierarki bahasa: regular ⊊ context-free ⊊ context-sensitive ⊊ Turing-recognizable (dengan konvensi ε yang sesuai).',
  lab: 'analyzer',
};
export const chapters = [foundation, ...modules];
