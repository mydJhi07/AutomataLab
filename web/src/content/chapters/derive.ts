import type { Chapter } from '../types';

export const derive: Chapter = {
  id: 'derive',
  n: '03',
  verb: ['Turunkan', 'Derive'],
  title: ['Aturan Produksi dan Derivasi', 'Production Rules and Derivation'],
  question: [
    'Bagaimana aturan produksi Context-Sensitive Grammar bekerja?',
    'How do Context-Sensitive Grammar production rules work?',
  ],
  lead: [
    'Bongkar satu aturan menjadi bagian-bagiannya, cocokkan konteksnya pada string, terapkan langkah demi langkah hingga aabbcc, lalu buktikan bahwa grammar menghasilkan tepat aⁿbⁿcⁿ.',
    'Take a rule apart, match its context in a string, apply it step by step until aabbcc, then prove that the grammar generates exactly aⁿbⁿcⁿ.',
  ],
  formula: String.raw`x\,\alpha A\beta\,y \;\Rightarrow\; x\,\alpha\gamma\beta\,y`,
  color: '#bbd9a0',
  lab: 'derive',
  sections: [
    {
      id: 'anatomy',
      title: ['Anatomi aturan dan pencocokan konteks', 'Rule anatomy and context matching'],
      question: [
        'Bagian mana dari sebuah aturan yang dicari, dan bagian mana yang diubah?',
        'Which part of a rule is searched for, and which part is changed?',
      ],
      intuition: [
        [
          'Sisi kiri (LHS) adalah pola yang dicari sebagai substring **berurutan** dalam bentuk sentensial. Sisi kanan (RHS) adalah hasil penggantiannya. Pada aturan kontekstual, LHS terdiri atas konteks kiri α, target A dan konteks kanan β.',
          'The left-hand side (LHS) is a pattern searched for as a **contiguous** substring of the sentential form. The right-hand side (RHS) is what replaces it. In a contextual rule the LHS consists of a left context α, a target A and a right context β.',
        ],
      ],
      formal: [
        [
          'Aturan `αAβ → αγβ` dapat diterapkan pada bentuk `z` di posisi i bila `z = x αAβ y` dengan |x| = i. Hasilnya `x αγβ y`. Prefiks x dan sufiks y tidak menjadi bagian dari aturan; konteks α, β adalah bagian aturan yang **harus** cocok.',
          'The rule `αAβ → αγβ` applies to a form `z` at position i when `z = x αAβ y` with |x| = i. The result is `x αγβ y`. The prefix x and suffix y are not part of the rule; the contexts α, β are part of the rule and **must** match.',
        ],
      ],
      math: [
        String.raw`z = x\,\underbrace{\alpha\,A\,\beta}_{\text{LHS}}\,y \;\Rightarrow\; x\,\underbrace{\alpha\,\gamma\,\beta}_{\text{RHS}}\,y`,
      ],
      figure: 'rule-anatomy',
      caption: [
        'bC → bc pada aabbCC: konteks b (biru) harus cocok tepat di kiri C (kuning). Hanya C yang berubah menjadi c (hijau).',
        'bC → bc on aabbCC: the context b (blue) must sit immediately left of C (yellow). Only C becomes c (green).',
      ],
      example: {
        title: ['Mencocokkan `bC → bc`', 'Matching `bC → bc`'],
        steps: [
          ['Bentuk: `aabbCC` (posisi 1–6).', 'Form: `aabbCC` (positions 1–6).'],
          [
            'Cari substring `bC`: posisi 4–5 cocok (b di 4, C di 5).',
            'Look for the substring `bC`: positions 4–5 match (b at 4, C at 5).',
          ],
          [
            'C di posisi 6 tidak cocok karena kirinya C, bukan b.',
            'The C at position 6 does not match because its left neighbour is C, not b.',
          ],
          ['Hasil: `aabbcC`. x = `aab`, y = `C`.', 'Result: `aabbcC`. x = `aab`, y = `C`.'],
        ],
      },
      misconceptions: [
        {
          wrong: [
            'Konteks cukup muncul di mana saja dalam string.',
            'The context may appear anywhere in the string.',
          ],
          right: [
            'Konteks harus bersebelahan langsung dengan target, membentuk satu substring LHS.',
            'The context must be immediately adjacent to the target, forming one LHS substring.',
          ],
        },
      ],
      exercise: {
        prompt: [
          'Di mana `aB → ab` cocok dalam `aaBCBC`?',
          'Where does `aB → ab` match in `aaBCBC`?',
        ],
        solution: [
          'Hanya di posisi 2–3 (a, B). B di posisi 5 didahului C, jadi tidak cocok.',
          'Only at positions 2–3 (a, B). The B at position 5 follows a C, so it does not match.',
        ],
      },
      summary: [
        [
          'LHS = pola substring berurutan; RHS = penggantinya.',
          'LHS = contiguous substring pattern; RHS = its replacement.',
        ],
        ['Konteks adalah syarat yang dipertahankan.', 'Context is a preserved condition.'],
      ],
      refs: ['linz', 'hu79'],
      lab: 'derive',
    },
    {
      id: 'applying',
      title: [
        'Penerapan, pemilihan kemunculan, dan derivasi alternatif',
        'Applicability, occurrence choice and alternative derivations',
      ],
      question: [
        'Jika beberapa aturan—atau satu aturan di beberapa posisi—berlaku sekaligus, mana yang dipakai?',
        'If several rules, or one rule at several positions, apply at once, which one is used?',
      ],
      intuition: [
        [
          'Grammar tidak menentukan urutan. Setiap pasangan (aturan, posisi) yang cocok adalah langkah yang sah. Derivasi adalah satu jalur pilihan di antara banyak kemungkinan; jalur yang berbeda dapat berakhir pada string yang sama, pada string berbeda, atau pada jalan buntu.',
          'A grammar does not prescribe an order. Every matching (rule, position) pair is a legal step. A derivation is one chosen path among many; different paths may end at the same string, at different strings, or at a dead end.',
        ],
      ],
      formal: [
        [
          'Himpunan langkah yang berlaku pada bentuk z adalah `{ (r, i) | r = (u → v) ∈ P, z[i..i+|u|) = u }`. Satu langkah derivasi memilih tepat satu pasangan.',
          'The applicable steps on a form z are `{ (r, i) | r = (u → v) ∈ P, z[i..i+|u|) = u }`. One derivation step picks exactly one pair.',
        ],
      ],
      figure: 'occurrences',
      caption: [
        'Pada aaBCBC berlaku tepat dua langkah: aB → ab di posisi 2 dan CB → BC di posisi 4.',
        'On aaBCBC exactly two steps apply: aB → ab at position 2 and CB → BC at position 4.',
      ],
      example: {
        title: ['Dua jalur dari `aaBCBC`', 'Two paths from `aaBCBC`'],
        steps: [
          [
            'Jalur A: `CB → BC` di posisi 4 → `aaBBCC` → … → `aabbcc` (berhasil).',
            'Path A: `CB → BC` at position 4 → `aaBBCC` → … → `aabbcc` (success).',
          ],
          [
            'Jalur B: `aB → ab` di posisi 2 → `aabCBC`, lalu `bC → bc` → `aabcBC` → buntu.',
            'Path B: `aB → ab` at position 2 → `aabCBC`, then `bC → bc` → `aabcBC` → stuck.',
          ],
          [
            'Jalur B tidak salah sebagai langkah, tetapi tidak menghasilkan string terminal; ia tidak menambah atau mengurangi L(G).',
            'Path B is not illegal step by step, but it yields no terminal string; it neither adds to nor removes from L(G).',
          ],
        ],
      },
      misconceptions: [
        {
          wrong: [
            'Grammar harus selalu memakai aturan pertama yang cocok.',
            'A grammar must always use the first matching rule.',
          ],
          right: [
            'Urutan penulisan aturan tidak bermakna. Strategi "aturan pertama" adalah pilihan algoritma pencari, bukan bagian definisi grammar.',
            'The order in which rules are listed has no meaning. A "first rule" strategy is a choice of the search algorithm, not part of the grammar.',
          ],
        },
      ],
      guided: {
        prompt: [
          'Untuk `aabBCC`, sebutkan semua pasangan (aturan, posisi) yang berlaku.',
          'For `aabBCC`, list every applicable (rule, position) pair.',
        ],
        hint: [
          'Periksa setiap pasangan bertetangga: aa, ab, bB, BC, CC.',
          'Check each neighbouring pair: aa, ab, bB, BC, CC.',
        ],
        solution: [
          'Hanya `bB → bb` di posisi 3. Tidak ada aturan dengan LHS BC atau CC, dan C tidak didahului b atau c.',
          'Only `bB → bb` at position 3. No rule has LHS BC or CC, and no C is preceded by b or c.',
        ],
      },
      summary: [
        [
          'Satu langkah = satu aturan pada satu kemunculan.',
          'One step = one rule at one occurrence.',
        ],
        [
          'Derivasi nondeterministik; jalan buntu sah tetapi tidak menghasilkan string.',
          'Derivation is nondeterministic; dead ends are legal but produce nothing.',
        ],
      ],
      refs: ['sipser', 'linz'],
      lab: 'derive',
    },
    {
      id: 'validity',
      title: [
        'Aturan yang sah, tidak sah, dan sifat panjang',
        'Valid and invalid rules and the length property',
      ],
      question: [
        'Bagaimana memeriksa sebuah aturan termasuk CSG tanpa menebak?',
        'How can we check that a rule belongs to a CSG without guessing?',
      ],
      intuition: [
        [
          'Ada dua uji yang berbeda. Uji **kontekstual** mencari dekomposisi α, A, β, γ. Uji **non-contracting** hanya membandingkan panjang. Aturan dapat lulus uji kedua tanpa lulus uji pertama. Grammar Analyzer menjalankan keduanya.',
          'There are two different tests. The **contextual** test looks for a decomposition α, A, β, γ. The **noncontracting** test only compares lengths. A rule may pass the second without passing the first. The Grammar Analyzer runs both.',
        ],
        [
          'Akibat penting sifat non-contracting: panjang bentuk sentensial tidak pernah turun sepanjang derivasi, sehingga `|S| = 1 ≤ |z₁| ≤ |z₂| ≤ … ≤ |w|`.',
          'An important consequence of the noncontracting property: sentential-form length never decreases along a derivation, so `|S| = 1 ≤ |z₁| ≤ |z₂| ≤ … ≤ |w|`.',
        ],
      ],
      formal: [
        [
          'Prosedur uji kontekstual untuk `u → v`: untuk setiap posisi i dengan `u[i] ∈ V`, ambil α = u[0..i), β = u(i..]. Aturan kontekstual jika v diawali α, diakhiri β, dan |v| > |α| + |β| (γ tidak kosong).',
          'Contextual test for `u → v`: for every position i with `u[i] ∈ V`, take α = u[0..i), β = u(i..]. The rule is contextual if v starts with α, ends with β and |v| > |α| + |β| (γ nonempty).',
        ],
      ],
      example: {
        title: ['Lima aturan diuji', 'Five rules tested'],
        steps: [
          [
            '`aB → ab`: kontekstual (α=a, A=B, γ=b) ✓, non-contracting ✓.',
            '`aB → ab`: contextual (α=a, A=B, γ=b) ✓, noncontracting ✓.',
          ],
          [
            '`CB → BC`: kontekstual ✗, non-contracting ✓.',
            '`CB → BC`: contextual ✗, noncontracting ✓.',
          ],
          [
            '`AB → A`: kontekstual ✗, non-contracting ✗ (2 → 1).',
            '`AB → A`: contextual ✗, noncontracting ✗ (2 → 1).',
          ],
          [
            '`ab → aB` dengan a, b terminal: sisi kiri tanpa nonterminal → bukan produksi grammar.',
            '`ab → aB` with a, b terminals: no nonterminal on the left → not a grammar production.',
          ],
          [
            '`S → ε` dengan S tidak muncul di kanan: sah melalui pengecualian.',
            '`S → ε` with S on no right side: legal through the exception.',
          ],
        ],
      },
      misconceptions: [
        {
          wrong: [
            'Aturan yang memperpanjang string selalu kontekstual.',
            'A rule that lengthens the string is always contextual.',
          ],
          right: [
            '`AB → CDE` memperpanjang string tetapi tidak mempertahankan konteks mana pun; ia non-contracting, bukan kontekstual.',
            '`AB → CDE` lengthens the string but preserves no context; it is noncontracting, not contextual.',
          ],
        },
      ],
      exercise: {
        prompt: [
          'Mengapa sifat panjang tidak turun membuat derivasi `w` paling banyak memiliki jumlah langkah berhingga yang perlu dicari?',
          'Why does the non-decreasing length property bound the derivations of `w` that need to be searched?',
        ],
        solution: [
          'Semua bentuk pada derivasi w panjangnya ≤ |w|, dan hanya ada berhingga bentuk demikian. Derivasi terpendek tidak pernah mengulang bentuk, jadi panjangnya terbatas oleh jumlah bentuk itu.',
          'Every form on a derivation of w has length ≤ |w|, and there are finitely many such forms. A shortest derivation never repeats a form, so its length is bounded by that number.',
        ],
      },
      summary: [
        ['Uji kontekstual ≠ uji non-contracting.', 'Contextual test ≠ noncontracting test.'],
        [
          'Non-contracting ⇒ panjang bentuk tidak pernah turun.',
          'Noncontracting ⇒ form length never decreases.',
        ],
      ],
      refs: ['hu79', 'linz'],
      lab: 'analyzer',
    },
    {
      id: 'abc-grammar',
      title: [
        'Grammar untuk `aⁿbⁿcⁿ` dan validasinya',
        'The grammar for `aⁿbⁿcⁿ` and its validation',
      ],
      question: [
        'Peran apa yang dimainkan setiap aturan dalam grammar aⁿbⁿcⁿ?',
        'What role does each rule play in the aⁿbⁿcⁿ grammar?',
      ],
      intuition: [
        [
          'Grammar ini bekerja dalam tiga tahap yang saling bertumpuk: **membangkitkan** (S menulis a dan menyisihkan B, C), **mengurutkan** (CB → BC memindahkan B ke kiri), dan **menterminalisasi** (aturan kontekstual mengubah B dan C menjadi b dan c dari kiri ke kanan).',
          'This grammar works in three overlapping stages: **generate** (S writes an a and reserves a B and a C), **sort** (CB → BC moves Bs to the left) and **terminalise** (contextual rules turn B and C into b and c from left to right).',
        ],
      ],
      figure: 'abc-roles',
      caption: [
        'Tujuh produksi dikelompokkan menurut peran, dengan hasil uji kontekstual dan non-contracting.',
        'The seven productions grouped by role, with the contextual and noncontracting test results.',
      ],
      formal: [
        [
          '`G = ({S, B, C}, {a, b, c}, P, S)` dengan P = { `S → aSBC`, `S → aBC`, `CB → BC`, `aB → ab`, `bB → bb`, `bC → bc`, `cC → cc` }.',
          '`G = ({S, B, C}, {a, b, c}, P, S)` with P = { `S → aSBC`, `S → aBC`, `CB → BC`, `aB → ab`, `bB → bb`, `bC → bc`, `cC → cc` }.',
        ],
        [
          'Validasi: ketujuh aturan memenuhi |u| ≤ |v| dan setiap LHS memuat nonterminal, jadi G **non-contracting** dan bahasanya context-sensitive. Enam aturan berbentuk kontekstual; `CB → BC` tidak. G tidak memakai ε, sehingga ε ∉ L(G).',
          'Validation: all seven rules satisfy |u| ≤ |v| and every LHS contains a nonterminal, so G is **noncontracting** and its language is context-sensitive. Six rules are in contextual form; `CB → BC` is not. G uses no ε, so ε ∉ L(G).',
        ],
      ],
      misconceptions: [
        {
          wrong: [
            'Karena CB → BC bukan kontekstual, grammar ini bukan CSG.',
            'Since CB → BC is not contextual, this grammar is not a CSG.',
          ],
          right: [
            'Ia CSG dalam definisi non-contracting (dipakai banyak buku). Untuk definisi kontekstual ketat, ganti CB → BC dengan empat aturan W/Z; bahasanya tetap sama.',
            'It is a CSG under the noncontracting definition (used by many texts). For the strict contextual definition, replace CB → BC by the four W/Z rules; the language is unchanged.',
          ],
        },
      ],
      exercise: {
        prompt: [
          'Apa yang terjadi pada bahasa jika aturan `bC → bc` dihapus?',
          'What happens to the language if the rule `bC → bc` is removed?',
        ],
        solution: [
          'C pertama tidak pernah dapat menjadi c (cC → cc memerlukan c di kiri), jadi tidak ada string terminal yang dihasilkan: L(G) = ∅.',
          'The first C can never become c (cC → cc needs a c on its left), so no terminal string is produced: L(G) = ∅.',
        ],
      },
      summary: [
        [
          'Tiga peran: bangkitkan, urutkan, terminalisasi.',
          'Three roles: generate, sort, terminalise.',
        ],
        [
          'Non-contracting penuh; enam dari tujuh aturan kontekstual.',
          'Fully noncontracting; six of seven rules contextual.',
        ],
      ],
      refs: ['hu79', 'linz'],
      lab: 'analyzer',
    },
    {
      id: 'walkthrough',
      title: ['Derivasi `aabbcc` langkah demi langkah', 'Deriving `aabbcc` step by step'],
      question: [
        'Pada setiap langkah: aturan apa, di posisi mana, apa konteksnya, dan mengapa sah?',
        'At every step: which rule, at which position, with what context, and why is it legal?',
      ],
      intuition: [
        [
          'Pemutar di bawah menjalankan engine grammar yang sama dengan laboratorium. Setiap baris dihitung dari aturan dan posisi yang dipilih, bukan dari animasi yang direkam. Perhatikan warna: biru = konteks yang dipertahankan, kuning = simbol yang diganti, hijau = simbol baru.',
          'The player below runs the same grammar engine as the laboratory. Every row is computed from the chosen rule and position, not from a recorded animation. Watch the colours: blue = preserved context, yellow = replaced symbol, green = new symbols.',
        ],
      ],
      figure: 'walkthrough',
      math: [
        String.raw`S \Rightarrow aSBC \Rightarrow aaBCBC \Rightarrow aaBBCC \Rightarrow aabBCC \Rightarrow aabbCC \Rightarrow aabbcC \Rightarrow aabbcc`,
      ],
      example: {
        title: ['Ringkasan ketujuh langkah', 'Summary of the seven steps'],
        steps: [
          [
            '1. `S → aSBC` di posisi 1; tanpa konteks; panjang 1 → 4.',
            '1. `S → aSBC` at position 1; no context; length 1 → 4.',
          ],
          [
            '2. `S → aBC` di posisi 2; tanpa konteks; 4 → 6.',
            '2. `S → aBC` at position 2; no context; 4 → 6.',
          ],
          [
            '3. `CB → BC` di posisi 4; menukar penanda (non-contracting, bukan kontekstual); 6 → 6.',
            '3. `CB → BC` at position 4; swaps markers (noncontracting, not contextual); 6 → 6.',
          ],
          [
            '4. `aB → ab` di posisi 2; konteks kiri a; 6 → 6.',
            '4. `aB → ab` at position 2; left context a; 6 → 6.',
          ],
          [
            '5. `bB → bb` di posisi 3; konteks kiri b; 6 → 6.',
            '5. `bB → bb` at position 3; left context b; 6 → 6.',
          ],
          [
            '6. `bC → bc` di posisi 4; konteks kiri b; 6 → 6.',
            '6. `bC → bc` at position 4; left context b; 6 → 6.',
          ],
          [
            '7. `cC → cc` di posisi 5; konteks kiri c; 6 → 6. Semua terminal: selesai.',
            '7. `cC → cc` at position 5; left context c; 6 → 6. All terminals: done.',
          ],
        ],
      },
      misconceptions: [
        {
          wrong: [
            'Derivasi ini membuktikan grammar menghasilkan tepat aⁿbⁿcⁿ.',
            'This derivation proves that the grammar generates exactly aⁿbⁿcⁿ.',
          ],
          right: [
            'Satu derivasi hanya membuktikan `aabbcc ∈ L(G)`. Bahwa tidak ada string lain yang dihasilkan memerlukan argumen tersendiri (bagian Bukti).',
            'One derivation only proves `aabbcc ∈ L(G)`. That nothing else is generated needs a separate argument (see the Proof section).',
          ],
        },
      ],
      summary: [
        [
          '7 langkah: 2 membangkitkan, 1 mengurutkan, 4 menterminalisasi.',
          '7 steps: 2 generate, 1 sorts, 4 terminalise.',
        ],
        ['Panjang naik 1 → 4 → 6, lalu tetap.', 'Length rises 1 → 4 → 6 and then stays.'],
      ],
      refs: ['hu79', 'linz'],
      lab: 'derive',
    },
    {
      id: 'more-examples',
      title: [
        'Contoh n lain, jalan buntu, dan panjang derivasi',
        'Other values of n, dead ends and derivation length',
      ],
      question: [
        'Bagaimana pola derivasi berubah ketika n bertambah?',
        'How does the derivation pattern change as n grows?',
      ],
      intuition: [
        [
          'Untuk n umum, kita memakai `S → aSBC` sebanyak n − 1 kali dan `S → aBC` sekali, memperoleh `aⁿ(BC)ⁿ`. Penanda perlu diurutkan menjadi `BⁿCⁿ`, lalu diterminalisasi dari kiri.',
          'For general n we use `S → aSBC` n − 1 times and `S → aBC` once, obtaining `aⁿ(BC)ⁿ`. The markers must be sorted into `BⁿCⁿ` and then terminalised from the left.',
        ],
      ],
      formal: [
        [
          'Banyak langkah minimal: n (membangkitkan) + n(n − 1)/2 (setiap pertukaran CB → BC menghapus tepat satu pasangan C-sebelum-B, dan `(BC)ⁿ` mempunyai n(n − 1)/2 pasangan demikian) + 2n (terminalisasi). Total (n² + 5n)/2. Tes otomatis memeriksa nilai ini untuk n = 1, 2, 3 dengan pencarian BFS.',
          'Minimum number of steps: n (generate) + n(n − 1)/2 (each CB → BC swap removes exactly one C-before-B pair, and `(BC)ⁿ` has n(n − 1)/2 such pairs) + 2n (terminalise). Total (n² + 5n)/2. Automated tests confirm this value for n = 1, 2, 3 with breadth-first search.',
        ],
      ],
      math: [
        String.raw`\#\text{steps}(n) \;=\; n + \tfrac{n(n-1)}{2} + 2n \;=\; \tfrac{n^{2}+5n}{2}\qquad (3,\;7,\;12,\;18,\dots)`,
      ],
      figure: 'growth',
      caption: [
        'Panjang bentuk sentensial per langkah untuk n = 3: naik saat S diekspansi, lalu datar selama pengurutan dan terminalisasi.',
        'Sentential-form length per step for n = 3: it rises while S expands, then stays flat during sorting and terminalisation.',
      ],
      example: {
        title: ['n = 1 dan n = 3', 'n = 1 and n = 3'],
        steps: [
          ['n = 1: `S ⇒ aBC ⇒ abC ⇒ abc` (3 langkah).', 'n = 1: `S ⇒ aBC ⇒ abC ⇒ abc` (3 steps).'],
          ['n = 3: `S ⇒ aSBC ⇒ aaSBCBC ⇒ aaaBCBCBC`.', 'n = 3: `S ⇒ aSBC ⇒ aaSBCBC ⇒ aaaBCBCBC`.'],
          [
            'Urutkan dengan tiga pertukaran: `aaaBCBCBC ⇒ aaaBBCCBC ⇒ aaaBBCBCC ⇒ aaaBBBCCC`.',
            'Sort with three swaps: `aaaBCBCBC ⇒ aaaBBCCBC ⇒ aaaBBCBCC ⇒ aaaBBBCCC`.',
          ],
          [
            'Terminalisasi enam kali: `⇒ aaabBBCCC ⇒ aaabbBCCC ⇒ aaabbbCCC ⇒ aaabbbcCC ⇒ aaabbbccC ⇒ aaabbbccc`. Total 3 + 3 + 6 = 12 langkah.',
            'Terminalise six times: `⇒ aaabBBCCC ⇒ aaabbBCCC ⇒ aaabbbCCC ⇒ aaabbbcCC ⇒ aaabbbccC ⇒ aaabbbccc`. Total 3 + 3 + 6 = 12 steps.',
          ],
        ],
      },
      guided: {
        prompt: [
          'Berapa langkah minimal untuk `aaaabbbbcccc`?',
          'What is the minimum number of steps for `aaaabbbbcccc`?',
        ],
        hint: ['Gunakan n = 4 dalam rumus (n² + 5n)/2.', 'Use n = 4 in the formula (n² + 5n)/2.'],
        solution: [
          '(16 + 20)/2 = 18: 4 ekspansi, 6 pertukaran, 8 terminalisasi.',
          '(16 + 20)/2 = 18: 4 expansions, 6 swaps, 8 terminalisations.',
        ],
      },
      exercise: {
        prompt: [
          'Tunjukkan sebuah jalan buntu dari `aaaBCBCBC`.',
          'Show a dead end starting from `aaaBCBCBC`.',
        ],
        solution: [
          '`aB → ab` → `aaabCBCBC`, lalu `bC → bc` → `aaabcBCBC`. Kini `cB` tidak dapat ditulis ulang dan `B` setelah c tidak pernah menjadi b: buntu.',
          '`aB → ab` → `aaabCBCBC`, then `bC → bc` → `aaabcBCBC`. Now `cB` cannot be rewritten and the B after c can never become b: stuck.',
        ],
      },
      summary: [
        ['Pola umum: aⁿ(BC)ⁿ → aⁿBⁿCⁿ → aⁿbⁿcⁿ.', 'General pattern: aⁿ(BC)ⁿ → aⁿBⁿCⁿ → aⁿbⁿcⁿ.'],
        ['Derivasi terpendek: (n² + 5n)/2 langkah.', 'Shortest derivation: (n² + 5n)/2 steps.'],
      ],
      refs: ['linz'],
      lab: 'membership',
    },
    {
      id: 'proof',
      title: ['Membuktikan `L(G) = {aⁿbⁿcⁿ | n ≥ 1}`', 'Proving `L(G) = {aⁿbⁿcⁿ | n ≥ 1}`'],
      question: [
        'Bagaimana memastikan grammar tidak menghasilkan string lain, misalnya aabcbc?',
        'How can we be certain the grammar produces nothing else, such as aabcbc?',
      ],
      intuition: [
        [
          'Bukti kesamaan himpunan selalu dua arah. **Kelengkapan** (⊇): setiap aⁿbⁿcⁿ dapat diturunkan—cukup berikan derivasinya untuk n umum. **Kebenaran** (⊆): setiap string terminal yang diturunkan berbentuk aⁿbⁿcⁿ—di sini kita memerlukan invariant yang berlaku untuk **semua** derivasi, termasuk yang memilih langkah secara aneh.',
          'Set equality is always proved in two directions. **Completeness** (⊇): every aⁿbⁿcⁿ can be derived — give the derivation for general n. **Soundness** (⊆): every derived terminal string has the form aⁿbⁿcⁿ — here we need invariants that hold for **all** derivations, including those that choose steps strangely.',
        ],
      ],
      formal: [
        [
          '**Kelengkapan.** Untuk n ≥ 1: `S ⇒* aⁿ⁻¹S(BC)ⁿ⁻¹ ⇒ aⁿ(BC)ⁿ`. Selama masih ada `CB`, terapkan `CB → BC`; setiap pertukaran mengurangi jumlah pasangan (C sebelum B) tepat satu, jadi berhenti di `aⁿBⁿCⁿ`. Lalu `aB → ab`, (n − 1)× `bB → bb`, `bC → bc`, (n − 1)× `cC → cc` memberi `aⁿbⁿcⁿ`.',
          '**Completeness.** For n ≥ 1: `S ⇒* aⁿ⁻¹S(BC)ⁿ⁻¹ ⇒ aⁿ(BC)ⁿ`. While some `CB` remains, apply `CB → BC`; each swap reduces the number of (C before B) pairs by exactly one, so we reach `aⁿBⁿCⁿ`. Then `aB → ab`, (n − 1)× `bB → bb`, `bC → bc`, (n − 1)× `cC → cc` give `aⁿbⁿcⁿ`.',
        ],
        [
          '**Invariant I₁ (hitungan).** Pada setiap bentuk sentensial, #a = #B + #b = #C + #c. Kedua aturan S menambah tepat satu a, satu B, satu C; aturan lain hanya menukar posisi atau mengganti B dengan b, C dengan c.',
          '**Invariant I₁ (counts).** In every sentential form, #a = #B + #b = #C + #c. Both S-rules add exactly one a, one B and one C; every other rule only swaps positions or replaces B by b, C by c.',
        ],
        [
          '**Invariant I₂ (bentuk).** Setiap bentuk sentensial adalah `aᵏ S u` dengan `u ∈ {B, C}*`, atau `aᵏ bⁱ cʲ u` dengan `u ∈ {B, C}*`. Bukti dengan induksi: aturan S hanya berlaku pada bentuk pertama dan mempertahankannya (atau menghapus S). Selama S ada, simbol setelah aᵏ adalah S, jadi `aB → ab` tidak berlaku dan tidak ada b atau c. Setelah S hilang, b hanya dibuat oleh `aB → ab` atau `bB → bb`, yaitu pada simbol pertama u tepat setelah aᵏbⁱ dengan j = 0; c hanya dibuat oleh `bC → bc` atau `cC → cc`, pada simbol pertama u tepat setelah aᵏbⁱcʲ. `CB → BC` hanya bekerja di dalam u.',
          '**Invariant I₂ (shape).** Every sentential form is `aᵏ S u` with `u ∈ {B, C}*`, or `aᵏ bⁱ cʲ u` with `u ∈ {B, C}*`. Proof by induction: S-rules apply only to the first shape and keep it (or remove S). While S is present the symbol after aᵏ is S, so `aB → ab` cannot fire and no b or c exists. After S is gone, a b is created only by `aB → ab` or `bB → bb`, i.e. at the first symbol of u right after aᵏbⁱ with j = 0; a c is created only by `bC → bc` or `cC → cc`, at the first symbol of u right after aᵏbⁱcʲ. `CB → BC` acts inside u only.',
        ],
        [
          '**Kebenaran.** Sebuah string terminal tidak memuat S dan u = ε, jadi berbentuk aᵏbⁱcʲ. Dengan I₁, i = k dan j = k. Karena S hanya hilang melalui `S → aBC`, k ≥ 1. Jadi setiap w ∈ L(G) berbentuk aⁿbⁿcⁿ dengan n ≥ 1. ∎',
          '**Soundness.** A terminal string contains no S and has u = ε, so it is aᵏbⁱcʲ. By I₁, i = k and j = k. Since S disappears only via `S → aBC`, k ≥ 1. So every w ∈ L(G) is aⁿbⁿcⁿ with n ≥ 1. ∎',
        ],
      ],
      math: [
        String.raw`\#_a = \#_B + \#_b = \#_C + \#_c,\qquad z \in a^{k} S\{B,C\}^{*} \;\cup\; a^{k}b^{i}c^{j}\{B,C\}^{*}`,
      ],
      misconceptions: [
        {
          wrong: [
            'Jika program membuktikan semua string pendek benar, grammar sudah terbukti.',
            'If a program confirms all short strings, the grammar is proved correct.',
          ],
          right: [
            'Uji eksaustif hingga panjang tertentu adalah bukti empiris untuk kasus berhingga. Klaim untuk semua n memerlukan argumen matematis seperti invariant di atas.',
            'Exhaustive testing up to a length is empirical evidence for finitely many cases. A claim for all n requires a mathematical argument such as the invariants above.',
          ],
        },
      ],
      guided: {
        prompt: [
          'Gunakan I₂ untuk menjelaskan mengapa `aabcbc` tidak pernah diturunkan.',
          'Use I₂ to explain why `aabcbc` is never derived.',
        ],
        hint: ['Apakah aabcbc berbentuk aᵏbⁱcʲ?', 'Is aabcbc of the form aᵏbⁱcʲ?'],
        solution: [
          'Tidak: setelah c muncul b lagi. Menurut I₂ setiap bentuk terminal adalah aᵏbⁱcʲ, jadi aabcbc tidak mungkin muncul.',
          'No: a b follows a c. By I₂ every terminal form is aᵏbⁱcʲ, so aabcbc cannot occur.',
        ],
      },
      exercise: {
        prompt: [
          'Bagian mana dari bukti yang gagal jika aturan `CB → BC` diganti `BC → CB`?',
          'Which part of the proof fails if `CB → BC` is replaced by `BC → CB`?',
        ],
        solution: [
          'Kelengkapan gagal: dari aⁿ(BC)ⁿ kita tidak dapat lagi memindahkan B ke kiri C, sehingga untuk n ≥ 2 urutan BⁿCⁿ tidak tercapai. Invariant kebenaran tetap berlaku, sehingga bahasa baru hanya {abc}.',
          'Completeness fails: from aⁿ(BC)ⁿ we can no longer move B left of C, so for n ≥ 2 the order BⁿCⁿ is unreachable. The soundness invariants still hold, so the new language is just {abc}.',
        ],
      },
      summary: [
        [
          'Kesamaan bahasa = kelengkapan + kebenaran.',
          'Language equality = completeness + soundness.',
        ],
        [
          'Invariant hitungan dan bentuk menutup semua derivasi.',
          'Count and shape invariants cover every derivation.',
        ],
        ['Satu contoh derivasi ≠ bukti.', 'One example derivation ≠ proof.'],
      ],
      refs: ['hu79', 'linz', 'sipser'],
      lab: 'membership',
    },
  ],
};
