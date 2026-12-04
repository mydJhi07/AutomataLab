export interface Lesson {
  title: [string, string];
  question: [string, string];
  definition: [string, string];
  example: [string, string];
  check: [string, string];
  answer: [string, string];
}
export const foundations: Lesson[] = [
  {
    title: ['Alfabet, simbol, dan string', 'Alphabet, symbol, and string'],
    question: [
      'Apa yang menentukan panjang sebuah masukan?',
      'What determines the length of an input?',
    ],
    definition: [
      'Alfabet Σ adalah himpunan simbol berhingga dan tidak kosong. String w adalah urutan berhingga simbol dari Σ. Panjang |w| menghitung posisi simbol. String kosong ε memiliki nol posisi. Konkatenasi uv menyambung urutan u diikuti v, sehingga |uv| = |u| + |v|.',
      'An alphabet Σ is a finite nonempty set of symbols. A string w is a finite sequence over Σ. Its length |w| counts symbol positions. The empty string ε has no positions. Concatenating u and v places v after u, giving |uv| = |u| + |v|.',
    ],
    example: [
      'Ambil Σ = {0,1}, u = 01 dan v = 10. Tuliskan u lalu v untuk memperoleh 0110. Kedua simbol tengah tetap dihitung walau sama. Panjangnya 2 + 2 = 4. Jika v diganti ε, hasilnya 01.',
      'Take Σ = {0,1}, u = 01 and v = 10. Write u followed by v to obtain 0110. The identical middle symbols occupy separate positions. The length is 2 + 2 = 4. Replacing v by ε leaves 01.',
    ],
    check: ['Apakah 001 dan 1 merupakan string yang sama?', 'Are 001 and 1 the same string?'],
    answer: [
      'Tidak. Nilai bilangan binernya sama, tetapi panjang dan urutan simbolnya berbeda.',
      'No. They denote the same binary number but have different symbol sequences and lengths.',
    ],
  },
  {
    title: ['Bahasa formal', 'Formal language'],
    question: [
      'Bagaimana aturan menyatakan himpunan yang tak hingga?',
      'How can a finite rule describe an infinite set?',
    ],
    definition: [
      'Σ* mengumpulkan semua string berhingga atas Σ, termasuk ε. Bahasa formal L adalah sembarang subset Σ*. Untuk menguji membership, periksa apakah string memenuhi syarat yang mendefinisikan L. Bahasa boleh kosong, berhingga, atau tak hingga.',
      'Σ* contains all finite strings over Σ, including ε. A formal language L is any subset of Σ*. Membership asks whether a string meets the condition defining L. A language may be empty, finite or infinite.',
    ],
    example: [
      'Definisikan L = {0ⁿ1 | n ≥ 0}. Untuk n = 0, bagian nol kosong dan stringnya 1. Untuk n = 2 diperoleh 001. String 010 memiliki nol setelah 1 sehingga tak ada n yang menghasilkannya.',
      'Define L = {0ⁿ1 | n ≥ 0}. At n = 0 the zero block is empty, giving 1. At n = 2 we get 001. The string 010 has a zero after its one, so no n produces it.',
    ],
    check: ['Apa perbedaan ∅ dan {ε}?', 'How do ∅ and {ε} differ?'],
    answer: [
      'Bahasa pertama tidak memiliki anggota. Bahasa kedua memiliki tepat satu anggota, yaitu string sepanjang nol.',
      'The first language has no members. The second has exactly one member of length zero.',
    ],
  },
  {
    title: ['Terminal dan nonterminal', 'Terminals and nonterminals'],
    question: [
      'Kapan sebuah bentuk sentensial sudah menjadi keluaran?',
      'When is a sentential form an output?',
    ],
    definition: [
      'Terminal adalah simbol alfabet keluaran. Nonterminal menandai bagian yang masih dapat ditulis ulang. Kedua himpunan saling lepas. Sebuah string masuk bahasa grammar jika ada derivasi dari simbol awal yang berakhir pada string yang seluruh simbolnya terminal.',
      'Terminals belong to the output alphabet. Nonterminals mark parts that may still be rewritten. These two sets are disjoint. A string belongs to the generated language when some derivation from the start symbol reaches that string with only terminals remaining.',
    ],
    example: [
      'Gunakan S → aSb dan S → ε. Dari S diperoleh aSb lalu aaSbb. Keduanya bentuk sentensial. Terapkan S → ε untuk memperoleh aabb. Langkah terakhir menghapus penanda S tanpa menambahkan karakter tercetak.',
      'Use S → aSb and S → ε. From S derive aSb and then aaSbb. Both are sentential forms. Applying S → ε yields aabb. The last step removes the marker S without appending a printed character.',
    ],
    check: ['Apakah huruf kapital selalu nonterminal?', 'Must uppercase letters be nonterminals?'],
    answer: [
      'Perannya ditentukan oleh deklarasi grammar. Kapital hanyalah konvensi penamaan.',
      'The grammar declaration determines the role. Uppercase spelling is a naming convention.',
    ],
  },
  {
    title: ['Struktur grammar', 'Grammar structure'],
    question: [
      'Informasi apa yang dibutuhkan untuk mendefinisikan grammar?',
      'What information defines a grammar?',
    ],
    definition: [
      'Dalam G = (V, Σ, P, S), V berisi nonterminal, Σ berisi terminal, P adalah himpunan produksi berhingga, dan S ∈ V adalah simbol awal. Mulai dari S dan gunakan P. Mengganti simbol awal dapat mengubah bahasa meski aturan lainnya sama.',
      'In G = (V, Σ, P, S), V contains nonterminals, Σ contains terminals, P is a finite set of productions and S ∈ V is the start symbol. Start from S and apply P. Changing the start can change the language even with identical rules.',
    ],
    example: [
      'Ambil V = {S,A}, Σ = {a,b}, P = {S → aA, A → b}. Mulai dari S menghasilkan ab. Mulai dari A menghasilkan b. Aturan menyebut A pada sisi kanan produksi pertama sehingga A harus dideklarasikan.',
      'Let V = {S,A}, Σ = {a,b} and P = {S → aA, A → b}. Starting at S yields ab. Starting at A yields b. The first production refers to A, so the declaration must include it.',
    ],
    check: [
      'Bolehkah S sekaligus menjadi terminal pada konvensi ini?',
      'Can S also be a terminal under this convention?',
    ],
    answer: ['Tidak, karena S ∈ V dan V ∩ Σ = ∅.', 'No. S ∈ V and V ∩ Σ = ∅.'],
  },
  {
    title: ['Produksi dan derivasi', 'Production rules and derivation'],
    question: [
      'Bagaimana memeriksa bahwa satu panah derivasi sah?',
      'How can we validate a single derivation arrow?',
    ],
    definition: [
      'Untuk produksi u → v, satu langkah berbentuk xuy ⇒ xvy. Prefiks x dan sufiks y tetap persis sama. Tanda ⇒* mengizinkan nol atau lebih langkah. Jika u cocok beberapa kali, posisi yang diganti adalah bagian dari deskripsi langkah.',
      'For a production u → v, one step has the form xuy ⇒ xvy. The prefix x and suffix y are preserved exactly. The notation ⇒* allows zero or more steps. When u occurs more than once, the chosen position is part of the step.',
    ],
    example: [
      'Dari S → AA dan A → a, mulai S ⇒ AA. Pilih A kedua sehingga AA ⇒ Aa. Pilih A pertama sehingga Aa ⇒ aa. Mengubah AA langsung menjadi aa akan memakai dua penerapan aturan, sehingga tidak boleh diberi satu panah ⇒.',
      'With S → AA and A → a, start with S ⇒ AA. Rewriting the second A yields Aa. Rewriting the first A then yields aa. Jumping directly from AA to aa uses two applications and cannot be labelled with one ⇒.',
    ],
    check: ['Apakah S ⇒* S selalu benar?', 'Is S ⇒* S always true?'],
    answer: [
      'Ya. Ambil derivasi dengan nol langkah, bahkan jika tidak ada produksi S → S.',
      'Yes. Choose a zero-step derivation, even when there is no rule S → S.',
    ],
  },
  {
    title: ['Grammar regular dan finite automata', 'Regular grammars and finite automata'],
    question: [
      'Bagaimana aturan linear menjadi memori berhingga?',
      'How do linear rules become finite memory?',
    ],
    definition: [
      'Dalam bentuk linear kanan sederhana, A → aB menghasilkan simbol a dan menyisakan B. Sebuah automaton dapat menyimpan B sebagai state berikutnya. Produksi A → ε menjadikan A state penerima. Konstruksi ini mengenali tepat string yang grammar hasilkan.',
      'In simple right-linear form, A → aB emits a while leaving B. An automaton can remember B as its next state. A rule A → ε makes A accepting. The resulting automaton recognizes exactly the generated strings.',
    ],
    example: [
      'Gunakan S → 0S, S → 1A, A → ε. State S berulang saat membaca 0. Membaca 1 membawa mesin ke A. Pada 001, lintasan S,S,S,A berakhir menerima. Tambahan simbol setelah 1 tidak punya lintasan lanjutan.',
      'Use S → 0S, S → 1A, A → ε. State S loops on 0 and moves to A on 1. On 001 the path S,S,S,A ends in acceptance. An extra symbol after the one has no continuation.',
    ],
    check: ['Mengapa bahasa ini memuat 1?', 'Why does this language contain 1?'],
    answer: [
      'Loop untuk 0 dapat dijalani nol kali. Derivasinya S ⇒ 1A ⇒ 1.',
      'The zero loop can be taken zero times. The derivation is S ⇒ 1A ⇒ 1.',
    ],
  },
  {
    title: [
      'Grammar context-free dan pushdown automata',
      'Context-free grammars and pushdown automata',
    ],
    question: [
      'Untuk apa stack jika mesin sudah memiliki state?',
      'What does a stack add to finite control?',
    ],
    definition: [
      'Dalam CFG, satu nonterminal di sisi kiri dapat diganti tanpa menguji tetangganya. Rekursi dapat memasangkan simbol berjauhan. Pushdown automaton menggunakan stack last-in-first-out untuk mencatat kewajiban yang belum diselesaikan. Secara umum, NPDA mengenali tepat kelas CFL.',
      'A CFG rewrites a single nonterminal without inspecting its neighbors. Recursion can pair distant symbols. A pushdown automaton uses a last-in-first-out stack to record obligations. In general, nondeterministic PDAs recognize exactly the context-free languages.',
    ],
    example: [
      'Untuk S → aSb atau ε, setiap pemakaian aturan pertama menambah sepasang a dan b. Pada input aabb, PDA mendorong dua penanda saat membaca aa lalu mengeluarkan dua penanda saat membaca bb. State terpisah melarang a muncul setelah fase b dimulai.',
      'With S → aSb or ε, each recursive step adds a matching a and b. On aabb the PDA pushes twice while reading aa and pops twice for bb. Separate control states prevent a return to the a phase after the b phase starts.',
    ],
    check: [
      'Apakah stack kosong saja cukup jika masih ada input?',
      'Is an empty stack enough if input remains?',
    ],
    answer: [
      'Untuk pengenal ini, seluruh input juga harus habis. Jika masih ada b, jumlahnya berlebihan.',
      'This recognizer must also consume the entire input. Another b would be unmatched.',
    ],
  },
  {
    title: ['Hierarki Chomsky', 'Chomsky hierarchy'],
    question: [
      'Apa arti satu kelas bahasa berada di dalam kelas lain?',
      'What does it mean for one language class to contain another?',
    ],
    definition: [
      'Dengan konvensi ε yang konsisten, REG ⊊ CFL ⊊ CSL ⊊ RE. Inklusi ketat berarti semua bahasa kelas kiri termasuk kelas kanan dan ada bahasa di kanan yang tidak ada di kiri. Grammar menghasilkan bahasa, sedangkan mesin mengenalinya.',
      'With consistent ε conventions, REG ⊊ CFL ⊊ CSL ⊊ RE. Strict inclusion means every language on the left belongs to the right, and some language on the right lies outside the left. Grammars generate languages, while machines recognize them.',
    ],
    example: [
      'Bahasa a*b* regular karena automaton hanya perlu mengingat fase. Bahasa {aⁿbⁿ} memerlukan penyamaan dua hitungan dan dapat dikenali PDA. Bahasa {aⁿbⁿcⁿ} juga menyamakan hitungan ketiga dan dapat dikenali dengan menandai pita terbatas. Contoh ini memperlihatkan pola kebutuhan memori.',
      'The regular language a*b* needs only a phase state. The language {aⁿbⁿ} matches two counts and admits a PDA. The language {aⁿbⁿcⁿ} matches a third count and admits a bounded-tape marking algorithm. These examples illustrate different memory requirements.',
    ],
    check: [
      'Jika TM mengenali L, apakah L pasti di luar REG?',
      'If a TM recognizes L, must L lie outside REG?',
    ],
    answer: [
      'Tidak. TM juga dapat menyimulasikan automaton berhingga. Konstruksi mesin memberi batas atas kemampuan yang dibutuhkan.',
      'No. A TM can also simulate a finite automaton. A machine construction gives an upper bound on the power required.',
    ],
  },
];
