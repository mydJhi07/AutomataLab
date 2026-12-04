import type { Chapter } from '../types';

export const compare: Chapter = {
  id: 'compare',
  n: '02',
  verb: ['Bandingkan', 'Compare'],
  title: ['Perbandingan Grammar', 'Grammar Comparison'],
  question: [
    'Apa perbedaan Regular Grammar, Context-Free Grammar, dan Context-Sensitive Grammar?',
    'What is the difference between Regular, Context-Free and Context-Sensitive Grammars?',
  ],
  lead: [
    'Tiga keluarga grammar, tiga jenis memori, tiga bahasa contoh. Lihat apa yang bertambah di setiap tingkat dan mengapa aⁿbⁿcⁿ berada di luar jangkauan CFG.',
    'Three grammar families, three kinds of memory, three example languages. See what each level adds and why aⁿbⁿcⁿ lies beyond the reach of CFGs.',
  ],
  formula: String.raw`\mathrm{REG} \subsetneq \mathrm{CFL} \subsetneq \mathrm{CSL}`,
  color: '#a9c9f1',
  lab: 'analyzer',
  sections: [
    {
      id: 'regular',
      title: ['Regular grammar dan finite automata', 'Regular grammars and finite automata'],
      question: [
        'Bahasa apa yang dapat dikenali hanya dengan mengingat "sedang berada di fase mana"?',
        'Which languages can be recognised by remembering only "which phase am I in"?',
      ],
      intuition: [
        [
          'Regular grammar menulis string dari kiri ke kanan dan hanya menyisakan satu nonterminal di ujung. Nonterminal itu berperan seperti state: ringkasan berhingga tentang masa lalu. Tidak ada cara menyimpan hitungan yang tumbuh tanpa batas.',
          'A regular grammar writes the string left to right and leaves a single nonterminal at the end. That nonterminal acts like a state: a finite summary of the past. There is no way to store a count that grows without bound.',
        ],
      ],
      formal: [
        [
          'Grammar **linear kanan**: setiap produksi berbentuk `A → wB` atau `A → w` dengan `A, B ∈ V` dan `w ∈ Σ*`. Grammar **linear kiri**: `A → Bw` atau `A → w`. Grammar regular memakai salah satu orientasi secara konsisten.',
          '**Right-linear** grammar: every production is `A → wB` or `A → w` with `A, B ∈ V` and `w ∈ Σ*`. **Left-linear**: `A → Bw` or `A → w`. A regular grammar uses one orientation consistently.',
        ],
        [
          'Bahasa yang dihasilkan tepat bahasa yang dikenali **finite automaton** (FA): kontrol berhingga tanpa memori tambahan.',
          'The languages generated are exactly those recognised by **finite automata** (FA): finite control with no extra memory.',
        ],
      ],
      math: [
        String.raw`L_{1} = a^{*}b^{*}:\qquad S \to aS \mid bT \mid \varepsilon,\qquad T \to bT \mid \varepsilon`,
      ],
      figure: 'machines',
      caption: [
        'Tiga model pengenal: FA (kontrol saja), PDA (kontrol + stack), LBA (kontrol + pita sepanjang input).',
        'Three recognisers: FA (control only), PDA (control + stack), LBA (control + tape as long as the input).',
      ],
      example: {
        title: ['Menurunkan aabb ∈ a*b*', 'Deriving aabb ∈ a*b*'],
        steps: [
          ['`S ⇒ aS ⇒ aaS` — fase a.', '`S ⇒ aS ⇒ aaS` — phase a.'],
          [
            '`aaS ⇒ aabT` — pindah ke fase b; S tidak dapat muncul lagi.',
            '`aaS ⇒ aabT` — switch to phase b; S can no longer appear.',
          ],
          ['`aabT ⇒ aabbT ⇒ aabb` — T → ε menutup.', '`aabT ⇒ aabbT ⇒ aabb` — T → ε closes.'],
          [
            'FA dua state (fase a, fase b), keduanya menerima, mengenali bahasa yang sama.',
            'A two-state FA (phase a, phase b), both accepting, recognises the same language.',
          ],
        ],
      },
      misconceptions: [
        {
          wrong: [
            'Mencampur aturan linear kanan dan linear kiri tetap menghasilkan bahasa regular.',
            'Mixing right-linear and left-linear rules still yields a regular language.',
          ],
          right: [
            '`S → aT`, `T → Sb | b` mencampur keduanya dan menghasilkan `{aⁿbⁿ | n ≥ 1}`, yang tidak regular.',
            '`S → aT`, `T → Sb | b` mixes both and generates `{aⁿbⁿ | n ≥ 1}`, which is not regular.',
          ],
        },
      ],
      exercise: {
        prompt: [
          'Apakah `ba ∈ a*b*`? Jelaskan dengan grammar di atas.',
          'Is `ba ∈ a*b*`? Explain with the grammar above.',
        ],
        solution: [
          'Tidak. Setelah `b` dibuat, satu-satunya nonterminal adalah T, dan T hanya menghasilkan `b` atau ε. Tidak ada `a` setelah `b`.',
          'No. Once a `b` is produced the only nonterminal is T, which only produces `b` or ε. No `a` can follow a `b`.',
        ],
      },
      summary: [
        [
          'Regular: satu nonterminal di ujung, orientasi konsisten.',
          'Regular: one nonterminal at one end, consistent orientation.',
        ],
        [
          'Pengenal: finite automaton, memori berhingga.',
          'Recogniser: finite automaton, finite memory.',
        ],
      ],
      refs: ['sipser', 'hmu'],
      lab: 'analyzer',
    },
    {
      id: 'context-free',
      title: [
        'Context-free grammar dan pushdown automata',
        'Context-free grammars and pushdown automata',
      ],
      question: [
        'Memori apa yang dibutuhkan untuk memeriksa bahwa jumlah a sama dengan jumlah b?',
        'What memory is needed to check that the number of as equals the number of bs?',
      ],
      intuition: [
        [
          'Pada CFG, sisi kiri selalu satu nonterminal, tetapi sisi kanan bebas. Nonterminal boleh berada di tengah, sehingga satu aturan dapat menambah simbol di kiri dan kanan sekaligus. Itulah cara CFG memasangkan dua blok yang berjauhan.',
          'In a CFG the left side is always one nonterminal, but the right side is free. A nonterminal may sit in the middle, so one rule can add symbols on both the left and the right. That is how a CFG pairs two distant blocks.',
        ],
        [
          'Pengenalnya, pushdown automaton (PDA), menambah sebuah stack: simpan satu penanda untuk setiap `a`, buang satu untuk setiap `b`.',
          'Its recogniser, the pushdown automaton (PDA), adds a stack: push one marker for each `a`, pop one for each `b`.',
        ],
      ],
      formal: [
        [
          'Grammar **context-free**: setiap produksi berbentuk `A → v` dengan `A ∈ V`, `v ∈ (V ∪ Σ)*`. Bahasa yang dihasilkan tepat bahasa yang dikenali PDA nondeterministik.',
          '**Context-free** grammar: every production has the form `A → v` with `A ∈ V`, `v ∈ (V ∪ Σ)*`. The languages generated are exactly those recognised by nondeterministic PDAs.',
        ],
      ],
      math: [String.raw`L_{2}=\{a^{n}b^{n}\mid n\ge 1\}:\qquad S\to aSb \mid ab`],
      example: {
        title: ['Derivasi aaabbb', 'Deriving aaabbb'],
        steps: [
          ['`S ⇒ aSb ⇒ aaSbb ⇒ aaabbb`.', '`S ⇒ aSb ⇒ aaSbb ⇒ aaabbb`.'],
          [
            'Setiap pemakaian `S → aSb` menambah satu pasangan a…b; `S → ab` menutup pasangan terdalam.',
            'Each use of `S → aSb` adds one a…b pair; `S → ab` closes the innermost pair.',
          ],
          [
            'PDA pada `aaabbb`: push tiga kali, pop tiga kali, stack kosong tepat saat input habis → terima.',
            'PDA on `aaabbb`: push three times, pop three times, the stack empties exactly when input ends → accept.',
          ],
        ],
      },
      misconceptions: [
        {
          wrong: ['Setiap CFG otomatis merupakan CSG.', 'Every CFG is automatically a CSG.'],
          right: [
            'Hanya jika tidak memakai aturan ε selain pengecualian simbol awal. Namun setiap bahasa context-free dapat dihasilkan oleh CFG tanpa ε (kecuali mungkin S → ε), sehingga **CFL ⊆ CSL** tetap berlaku pada tingkat bahasa.',
            'Only if it has no ε-rules beyond the start-symbol exception. But every context-free language has an ε-free CFG (except possibly S → ε), so **CFL ⊆ CSL** still holds at the language level.',
          ],
        },
      ],
      advanced: {
        title: ['Mengapa `aⁿbⁿ` tidak regular', 'Why `aⁿbⁿ` is not regular'],
        body: [
          [
            'Andaikan FA dengan p state mengenali aⁿbⁿ. Saat membaca `aᵖ`, mesin melewati p + 1 konfigurasi state, jadi dua prefiks `aⁱ` dan `aʲ` (i < j) berakhir di state yang sama. Maka `aⁱbⁱ` dan `aʲbⁱ` diperlakukan sama: keduanya diterima atau ditolak. Hanya yang pertama anggota — kontradiksi. Inilah inti lemma pemompaan untuk bahasa regular.',
            'Suppose an FA with p states recognises aⁿbⁿ. While reading `aᵖ` it passes through p + 1 states, so two prefixes `aⁱ` and `aʲ` (i < j) end in the same state. Then `aⁱbⁱ` and `aʲbⁱ` are treated alike: both accepted or both rejected. Only the first is a member — contradiction. This is the heart of the pumping lemma for regular languages.',
          ],
        ],
      },
      exercise: {
        prompt: [
          'Tuliskan CFG untuk `{aⁿbⁿ | n ≥ 0}` dan jelaskan mengapa ia bukan CSG secara sintaks.',
          'Give a CFG for `{aⁿbⁿ | n ≥ 0}` and explain why it is not a CSG syntactically.',
        ],
        solution: [
          '`S → aSb | ε`. Aturan `S → ε` dipakai sementara S muncul di sisi kanan, sehingga pengecualian ε tidak terpenuhi. Versi CSG: `S₀ → S | ε`, `S → aSb | ab`.',
          '`S → aSb | ε`. The rule `S → ε` is used while S occurs on a right side, so the ε exception fails. A CSG version: `S₀ → S | ε`, `S → aSb | ab`.',
        ],
      },
      summary: [
        [
          'CFG: satu nonterminal di kiri, apa pun di kanan.',
          'CFG: one nonterminal on the left, anything on the right.',
        ],
        ['Pengenal: PDA nondeterministik (stack).', 'Recogniser: nondeterministic PDA (a stack).'],
        ['aⁿbⁿ context-free tetapi tidak regular.', 'aⁿbⁿ is context-free but not regular.'],
      ],
      refs: ['sipser', 'hmu'],
      lab: 'derive',
    },
    {
      id: 'context-sensitive',
      title: ['CSG dan linear bounded automata', 'CSGs and linear bounded automata'],
      question: [
        'Apa yang diperoleh grammar dan mesin ketika mereka boleh melihat konteks?',
        'What do grammars and machines gain when they may look at context?',
      ],
      intuition: [
        [
          'CSG mengizinkan sisi kiri lebih dari satu simbol, asalkan string tidak memendek. Mesin pengenalnya, linear bounded automaton (LBA), boleh membaca dan menulis di mana saja pada pita sepanjang input, bergerak bolak-balik berulang kali. Memori ini cukup untuk menandai dan memasangkan tiga blok.',
          'A CSG allows left sides of more than one symbol, provided the string never shrinks. Its recogniser, the linear bounded automaton (LBA), may read and write anywhere on a tape as long as the input, moving back and forth repeatedly. That memory suffices to mark and pair three blocks.',
        ],
      ],
      formal: [
        [
          'Grammar **context-sensitive**: setiap produksi `αAβ → αγβ` (atau, setara pada tingkat bahasa, non-contracting `|u| ≤ |v|`), plus pengecualian `S → ε`. Bahasa yang dihasilkan tepat bahasa yang dikenali **LBA nondeterministik**.',
          '**Context-sensitive** grammar: every production `αAβ → αγβ` (or, equivalently at the language level, noncontracting `|u| ≤ |v|`), plus the `S → ε` exception. The languages generated are exactly those recognised by **nondeterministic LBAs**.',
        ],
      ],
      math: [
        String.raw`L_{3}=\{a^{n}b^{n}c^{n}\mid n\ge 1\}:\quad S\to aSBC\mid aBC,\; CB\to BC,\; aB\to ab,\; bB\to bb,\; bC\to bc,\; cC\to cc`,
      ],
      example: {
        title: ['Satu bahasa, dua sudut pandang', 'One language, two viewpoints'],
        steps: [
          [
            '**Grammar** menghasilkan `aabbcc` dalam tujuh langkah (Chapter 03).',
            'The **grammar** produces `aabbcc` in seven steps (Chapter 03).',
          ],
          [
            '**LBA** menerima `aabbcc` dengan memeriksa urutan blok lalu menandai satu a, b, c per putaran (Chapter 04).',
            'The **LBA** accepts `aabbcc` by checking the block order and then marking one a, b, c per round (Chapter 04).',
          ],
          [
            'Keduanya mendefinisikan himpunan yang sama, tetapi dari arah berbeda: grammar **membangkitkan**, mesin **mengenali**.',
            'Both define the same set, from opposite directions: the grammar **generates**, the machine **recognises**.',
          ],
        ],
      },
      misconceptions: [
        {
          wrong: ['LBA hanyalah PDA dengan dua stack.', 'An LBA is just a PDA with two stacks.'],
          right: [
            'PDA dua stack tanpa batas setara mesin Turing. LBA dibatasi ruang linear terhadap panjang input.',
            'A PDA with two unbounded stacks is as powerful as a Turing machine. An LBA is limited to space linear in the input length.',
          ],
        },
      ],
      exercise: {
        prompt: [
          'Sebutkan satu hal yang dapat dilakukan LBA tetapi tidak dapat dilakukan PDA.',
          'Name one thing an LBA can do that a PDA cannot.',
        ],
        solution: [
          'Membaca ulang input dan menulis penanda di atasnya (pita baca-tulis dua arah); PDA hanya membaca input sekali dari kiri ke kanan dan hanya melihat puncak stack.',
          'Re-read the input and write markers over it (a two-way read/write tape); a PDA reads its input once left to right and sees only the stack top.',
        ],
      },
      summary: [
        ['CSG ↔ LBA nondeterministik.', 'CSG ↔ nondeterministic LBA.'],
        [
          'aⁿbⁿcⁿ context-sensitive tetapi tidak context-free.',
          'aⁿbⁿcⁿ is context-sensitive but not context-free.',
        ],
      ],
      refs: ['hu79', 'linz', 'kuroda64'],
      lab: 'lba',
    },
    {
      id: 'table',
      title: ['Tabel perbandingan sembilan dimensi', 'A nine-dimension comparison'],
      question: [
        'Bagaimana merangkum perbedaan ketiganya tanpa mencampuradukkan grammar dan bahasa?',
        'How can we summarise the differences without confusing grammars and languages?',
      ],
      intuition: [
        [
          'Bandingkan secara berpasangan: bentuk aturan (sintaks grammar), kelas bahasa (himpunan yang dihasilkan), dan mesin (cara mengenali). Ketiga sudut pandang ini sejajar tetapi bukan hal yang sama.',
          'Compare in parallel: rule shape (grammar syntax), language class (the generated sets) and machine (how they are recognised). The three viewpoints are aligned but not identical.',
        ],
      ],
      figure: 'comparison',
      caption: [
        'Baris tabel ini juga tersedia di Cheat Sheet pada halaman Resources.',
        'This table is also available in the Cheat Sheet on the Resources page.',
      ],
      misconceptions: [
        {
          wrong: [
            'Grammar yang ditulis dalam bentuk CSG pasti menghasilkan bahasa yang bukan context-free.',
            'A grammar written in CSG form must generate a non-context-free language.',
          ],
          right: [
            'Bentuk grammar hanya memberi batas atas. `S → aS | a` adalah CSG yang sah dan bahasanya regular. Kelas minimal sebuah bahasa harus dibuktikan terpisah.',
            'Grammar form only gives an upper bound. `S → aS | a` is a legal CSG and its language is regular. The minimal class of a language must be proved separately.',
          ],
        },
        {
          wrong: [
            'Membership CSL tidak dapat diputuskan seperti Type 0.',
            'CSL membership is undecidable, like Type 0.',
          ],
          right: [
            'Membership CSL decidable (ruang linear), sedangkan Type 0 hanya recognizable.',
            'CSL membership is decidable (linear space), while Type 0 is only recognisable.',
          ],
        },
      ],
      exercise: {
        prompt: [
          'Untuk baris "membership", urutkan ketiga kelas dari yang paling murah diputuskan.',
          'For the "membership" row, order the three classes from cheapest to decide.',
        ],
        solution: [
          'Regular: waktu linear dengan DFA. Context-free: waktu polinomial (misalnya CYK O(n³)). Context-sensitive: decidable dalam ruang linear, PSPACE-complete secara umum.',
          'Regular: linear time with a DFA. Context-free: polynomial time (e.g. CYK in O(n³)). Context-sensitive: decidable in linear space, PSPACE-complete in general.',
        ],
      },
      summary: [
        [
          'Grammar ↔ kelas bahasa ↔ mesin: tiga sudut pandang sejajar.',
          'Grammar ↔ language class ↔ machine: three aligned viewpoints.',
        ],
        [
          'Bentuk grammar memberi batas atas, bukan kelas minimal.',
          'Grammar form gives an upper bound, not the minimal class.',
        ],
      ],
      refs: ['sipser', 'hu79'],
      lab: 'analyzer',
    },
    {
      id: 'hierarchy',
      title: ['Hierarki Chomsky', 'The Chomsky hierarchy'],
      question: [
        'Apa arti "satu kelas berada di dalam kelas lain", dan apa makna tanda ⊊?',
        'What does "one class lies inside another" mean, and what does the symbol ⊊ say?',
      ],
      intuition: [
        [
          'Setiap tingkat hierarki melonggarkan bentuk aturan dan memperkuat mesin. Akibatnya setiap kelas bahasa termuat di kelas berikutnya, dan selalu ada bahasa baru yang hanya muncul di tingkat yang lebih tinggi.',
          'Each level of the hierarchy relaxes the rule shape and strengthens the machine. Consequently every language class is contained in the next, and there is always a new language that appears only at the higher level.',
        ],
      ],
      formal: [
        [
          'Dengan konvensi ε yang konsisten: `REG ⊊ CFL ⊊ CSL ⊊ RE`. `A ⊊ B` berarti setiap anggota A anggota B, dan ada anggota B yang bukan anggota A.',
          'With consistent ε conventions: `REG ⊊ CFL ⊊ CSL ⊊ RE`. `A ⊊ B` means every member of A is a member of B, and some member of B is not in A.',
        ],
        [
          'Saksi pemisah: `aⁿbⁿ ∈ CFL − REG` dan `aⁿbⁿcⁿ ∈ CSL − CFL`. Type 0 (unrestricted, RE) disebut di sini hanya untuk melengkapi hierarki; di situs ini kita tidak mempelajarinya lebih jauh.',
          'Separating witnesses: `aⁿbⁿ ∈ CFL − REG` and `aⁿbⁿcⁿ ∈ CSL − CFL`. Type 0 (unrestricted, RE) is mentioned only to complete the hierarchy; this site does not study it further.',
        ],
      ],
      math: [
        String.raw`\mathrm{REG}\;\subsetneq\;\mathrm{CFL}\;\subsetneq\;\mathrm{CSL}\;\subsetneq\;\mathrm{RE}`,
      ],
      figure: 'hierarchy',
      caption: [
        'Diagram himpunan bersarang. Setiap contoh bahasa diletakkan di cincin terkecil yang memuatnya.',
        'A nested-set diagram. Each example language sits in the smallest ring that contains it.',
      ],
      misconceptions: [
        {
          wrong: [
            'Karena aⁿbⁿcⁿ ∈ CSL, maka a*b* bukan CSL.',
            'Since aⁿbⁿcⁿ ∈ CSL, a*b* is not a CSL.',
          ],
          right: [
            'Inklusi berarti a*b* termasuk REG, CFL **dan** CSL sekaligus. Diagram bersarang tidak berarti kelas-kelasnya saling lepas.',
            'Inclusion means a*b* belongs to REG, CFL **and** CSL at once. Nested regions do not mean disjoint classes.',
          ],
        },
      ],
      guided: {
        prompt: [
          'Di cincin terkecil mana bahasa `{ww | w ∈ {a,b}⁺}` berada?',
          'In which smallest ring does `{ww | w ∈ {a,b}⁺}` sit?',
        ],
        hint: [
          'Bahasa ini memerlukan pencocokan simbol berjarak jauh dalam urutan yang sama, bukan terbalik seperti palindrom.',
          'It needs to match distant symbols in the same order, not reversed as in palindromes.',
        ],
        solution: [
          'CSL − CFL. Ia tidak context-free (dapat dibuktikan dengan lemma pemompaan), tetapi LBA dapat menandai dan membandingkan kedua paruh di pita yang sama.',
          'CSL − CFL. It is not context-free (provable with the pumping lemma), but an LBA can mark and compare both halves on the same tape.',
        ],
      },
      summary: [
        ['REG ⊊ CFL ⊊ CSL ⊊ RE.', 'REG ⊊ CFL ⊊ CSL ⊊ RE.'],
        [
          'Setiap inklusi ketat memiliki bahasa saksi.',
          'Each strict inclusion has a witness language.',
        ],
      ],
      refs: ['chomsky59', 'sipser', 'hu79'],
    },
    {
      id: 'not-context-free',
      title: ['Mengapa `aⁿbⁿcⁿ` bukan context-free', 'Why `aⁿbⁿcⁿ` is not context-free'],
      question: [
        'Bagaimana kita yakin bahwa tidak ada CFG—bukan hanya belum ditemukan—untuk aⁿbⁿcⁿ?',
        'How can we be sure that no CFG exists for aⁿbⁿcⁿ, not merely that none has been found?',
      ],
      intuition: [
        [
          'Sebuah stack hanya dapat "menghitung mundur" satu kali: setelah blok b memakai hitungan a, informasinya sudah hilang untuk blok c. Pada grammar, pohon derivasi yang sangat tinggi pasti mengulang nonterminal yang sama pada satu jalur; bagian yang diulang dapat dipompa, dan pemompaan itu hanya menyentuh paling banyak dua dari tiga blok.',
          'A stack can "count down" only once: after the b block consumes the count of as, that information is gone for the c block. For grammars, a very tall derivation tree must repeat a nonterminal along one path; the repeated part can be pumped, and pumping touches at most two of the three blocks.',
        ],
        [
          'Penjelasan intuitif ini **bukan** bukti. Argumen "stack tidak cukup" untuk satu PDA tertentu tidak menyingkirkan PDA lain yang lebih cerdik. Bukti di bawah berlaku untuk **setiap** CFG.',
          'This intuition is **not** a proof. Arguing that one particular PDA’s stack is insufficient does not exclude a cleverer PDA. The proof below covers **every** CFG.',
        ],
      ],
      figure: 'pumping',
      caption: [
        'Jendela vxy sepanjang ≤ p tidak mungkin menyentuh blok a dan blok c sekaligus karena ada p simbol b di antaranya.',
        'A window vxy of length ≤ p cannot touch both the a block and the c block, since p bs lie between them.',
      ],
      formal: [
        [
          '**Lemma pemompaan CFL.** Jika L context-free, ada p ≥ 1 sehingga setiap `s ∈ L` dengan |s| ≥ p dapat ditulis `s = uvxyz` dengan |vy| ≥ 1, |vxy| ≤ p, dan `uvⁱxyⁱz ∈ L` untuk semua i ≥ 0.',
          '**Pumping lemma for CFLs.** If L is context-free there is p ≥ 1 such that every `s ∈ L` with |s| ≥ p can be written `s = uvxyz` with |vy| ≥ 1, |vxy| ≤ p and `uvⁱxyⁱz ∈ L` for all i ≥ 0.',
        ],
      ],
      advanced: {
        title: ['Bukti lengkap', 'Full proof'],
        body: [
          [
            'Andaikan L_abc context-free dengan panjang pemompaan p. Ambil `s = aᵖbᵖcᵖ ∈ L_abc`, |s| = 3p ≥ p. Tulis s = uvxyz sesuai lemma.',
            'Assume L_abc is context-free with pumping length p. Take `s = aᵖbᵖcᵖ ∈ L_abc`, |s| = 3p ≥ p. Write s = uvxyz as in the lemma.',
          ],
          [
            '**Kasus 1:** v atau y memuat dua jenis simbol berbeda. Maka `uv²xy²z` memuat simbol yang urutannya salah (misalnya b sebelum a), sehingga bukan anggota L_abc.',
            '**Case 1:** v or y contains two different symbols. Then `uv²xy²z` has symbols out of order (e.g. a b before an a), so it is not in L_abc.',
          ],
          [
            '**Kasus 2:** v dan y masing-masing hanya memuat satu jenis simbol. Karena |vxy| ≤ p dan blok b panjangnya p, jendela vxy tidak dapat memuat a dan c sekaligus. Jadi paling banyak dua jenis simbol bertambah pada `uv²xy²z`, sedangkan setidaknya satu jenis tetap p kali. Karena |vy| ≥ 1, jumlahnya tidak lagi sama.',
            '**Case 2:** v and y each contain a single symbol type. Since |vxy| ≤ p and the b block has length p, the window vxy cannot contain both an a and a c. So at most two symbol types grow in `uv²xy²z`, while at least one stays at p occurrences. Since |vy| ≥ 1 the counts are no longer equal.',
          ],
          [
            'Kedua kasus memberi `uv²xy²z ∉ L_abc`, bertentangan dengan lemma. Jadi L_abc tidak context-free. ∎',
            'Both cases give `uv²xy²z ∉ L_abc`, contradicting the lemma. Hence L_abc is not context-free. ∎',
          ],
        ],
      },
      misconceptions: [
        {
          wrong: [
            'Lemma pemompaan dapat membuktikan sebuah bahasa context-free.',
            'The pumping lemma can prove that a language is context-free.',
          ],
          right: [
            'Lemma hanya syarat perlu. Bahasa yang lolos pemompaan belum tentu context-free; untuk membuktikan context-free, berikan CFG atau PDA.',
            'The lemma is only a necessary condition. A language that pumps need not be context-free; to prove context-freeness, give a CFG or PDA.',
          ],
        },
      ],
      exercise: {
        prompt: [
          'Mengapa bukti memilih `s = aᵖbᵖcᵖ` dan bukan `abc`?',
          'Why does the proof choose `s = aᵖbᵖcᵖ` rather than `abc`?',
        ],
        solution: [
          'Lemma hanya menjamin dekomposisi untuk string sepanjang ≥ p, dan p tidak kita ketahui. Memilih blok berukuran p memaksa jendela |vxy| ≤ p tidak dapat menjangkau ketiga blok.',
          'The lemma only guarantees a decomposition for strings of length ≥ p, and p is unknown. Choosing blocks of size p forces the window |vxy| ≤ p to miss at least one block.',
        ],
      },
      summary: [
        [
          'Intuisi stack ≠ bukti; bukti harus mencakup semua CFG.',
          'Stack intuition ≠ proof; the proof must cover every CFG.',
        ],
        [
          'Lemma pemompaan dengan s = aᵖbᵖcᵖ menunjukkan aⁿbⁿcⁿ ∉ CFL.',
          'The pumping lemma with s = aᵖbᵖcᵖ shows aⁿbⁿcⁿ ∉ CFL.',
        ],
      ],
      refs: ['sipser', 'hmu'],
    },
  ],
};
