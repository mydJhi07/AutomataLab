import type { Chapter } from '../types';

export const understand: Chapter = {
  id: 'understand',
  n: '01',
  verb: ['Pahami', 'Understand'],
  title: ['Memahami Context-Sensitive Grammar', 'Understanding Context-Sensitive Grammar'],
  question: ['Apa itu Context-Sensitive Grammar?', 'What is a Context-Sensitive Grammar?'],
  lead: [
    'Mulai dari alfabet dan string, bangun pengertian grammar dan derivasi, lalu temukan mengapa sebuah aturan kadang harus melihat tetangganya.',
    'Start from alphabets and strings, build up grammars and derivations, then discover why a rule sometimes has to look at its neighbours.',
  ],
  formula: String.raw`\alpha A \beta \;\to\; \alpha \gamma \beta,\qquad \gamma \neq \varepsilon`,
  color: '#f8d541',
  lab: 'analyzer',
  sections: [
    {
      id: 'symbols',
      title: ['Alfabet, string, dan bahasa formal', 'Alphabets, strings and formal languages'],
      question: [
        'Jika sebuah bahasa bisa memiliki anggota tak hingga banyaknya, bagaimana kita menuliskannya secara tepat?',
        'If a language can have infinitely many members, how can we describe it precisely?',
      ],
      intuition: [
        [
          'Teori bahasa formal memperlakukan teks sebagai deretan simbol tanpa makna. Yang penting hanyalah simbol apa yang muncul dan dalam urutan apa. Dengan cara ini, pertanyaan "apakah kalimat ini sah?" menjadi pertanyaan matematis yang dapat diperiksa.',
          'Formal language theory treats text as a sequence of meaningless symbols. All that matters is which symbols occur and in what order. This turns "is this sentence well formed?" into a mathematical question that can be checked.',
        ],
        [
          'Sebuah bahasa hanyalah himpunan string. Himpunan itu boleh kosong, berhingga, atau tak hingga; aturan yang mendefinisikannya selalu berhingga.',
          'A language is simply a set of strings. The set may be empty, finite or infinite, while the rule that defines it is always finite.',
        ],
      ],
      formal: [
        [
          '**Alfabet** `Σ` adalah himpunan simbol yang berhingga dan tidak kosong. **String** atas `Σ` adalah barisan berhingga simbol dari `Σ`; panjangnya ditulis `|w|`. String kosong `ε` mempunyai panjang 0.',
          'An **alphabet** `Σ` is a finite nonempty set of symbols. A **string** over `Σ` is a finite sequence of symbols from `Σ`; its length is written `|w|`. The empty string `ε` has length 0.',
        ],
        [
          '`Σ*` adalah himpunan semua string atas `Σ`, termasuk `ε`; `Σ⁺ = Σ* − {ε}`. Sebuah **bahasa formal** adalah sembarang himpunan bagian `L ⊆ Σ*`.',
          '`Σ*` is the set of all strings over `Σ`, including `ε`; `Σ⁺ = Σ* − {ε}`. A **formal language** is any subset `L ⊆ Σ*`.',
        ],
      ],
      math: [
        String.raw`|uv| = |u| + |v|, \qquad a^n = \underbrace{a\,a\cdots a}_{n},\qquad L_{abc} = \{\, a^n b^n c^n \mid n \ge 1 \,\}`,
      ],
      analogy: [
        'Alfabet seperti kotak huruf Scrabble, string adalah susunan kepingnya, dan bahasa adalah daftar susunan yang diterima kamus permainan.',
        'An alphabet is like a box of Scrabble tiles, a string is a row of tiles, and a language is the list of rows the game dictionary accepts.',
      ],
      figure: 'alphabet',
      caption: [
        'Σ = {a, b, c}. String aabbcc mempunyai enam posisi; ia anggota L_abc, sedangkan abcabc tidak.',
        'Σ = {a, b, c}. The string aabbcc has six positions; it belongs to L_abc, while abcabc does not.',
      ],
      example: {
        title: ['Menguji keanggotaan L_abc', 'Testing membership in L_abc'],
        steps: [
          [
            '`abc`: ambil n = 1, string itu tepat `a¹b¹c¹`. Anggota.',
            '`abc`: take n = 1; the string is exactly `a¹b¹c¹`. Member.',
          ],
          ['`aabbcc`: n = 2 memberi `aabbcc`. Anggota.', '`aabbcc`: n = 2 gives `aabbcc`. Member.'],
          [
            '`aabcc`: hanya satu `b`, padahal ada dua `a`. Tidak ada n yang cocok. Bukan anggota.',
            '`aabcc`: only one `b` but two `a`s. No n fits. Not a member.',
          ],
          [
            '`abcabc`: jumlah simbol seimbang, tetapi urutan blok salah. Bukan anggota.',
            '`abcabc`: the counts balance, but the block order is wrong. Not a member.',
          ],
          [
            '`ε`: syarat n ≥ 1 menyingkirkannya. Bukan anggota.',
            '`ε`: the condition n ≥ 1 excludes it. Not a member.',
          ],
        ],
      },
      misconceptions: [
        {
          wrong: ['`∅` dan `{ε}` adalah bahasa yang sama.', '`∅` and `{ε}` are the same language.'],
          right: [
            '`∅` tidak mempunyai anggota; `{ε}` mempunyai tepat satu anggota, yaitu string sepanjang nol.',
            '`∅` has no members; `{ε}` has exactly one member, the string of length zero.',
          ],
        },
      ],
      guided: {
        prompt: [
          'Berapa banyak string sepanjang 3 atas Σ = {a, b, c}, dan berapa di antaranya anggota L_abc?',
          'How many strings of length 3 exist over Σ = {a, b, c}, and how many belong to L_abc?',
        ],
        hint: [
          'Setiap posisi dipilih bebas dari tiga simbol. Untuk L_abc, panjang 3 memaksa n = 1.',
          'Each position is chosen freely from three symbols. For L_abc, length 3 forces n = 1.',
        ],
        solution: [
          'Ada 3³ = 27 string. Hanya `abc` yang berbentuk `aⁿbⁿcⁿ` dengan n = 1, jadi tepat satu anggota.',
          'There are 3³ = 27 strings. Only `abc` has the form `aⁿbⁿcⁿ` with n = 1, so exactly one is a member.',
        ],
      },
      exercise: {
        prompt: [
          'Tuliskan semua anggota L_abc yang panjangnya paling banyak 9.',
          'List every member of L_abc with length at most 9.',
        ],
        solution: [
          'Panjang anggota selalu 3n. Untuk 3n ≤ 9 diperoleh n = 1, 2, 3: `abc`, `aabbcc`, `aaabbbccc`.',
          'Members have length 3n. With 3n ≤ 9 we get n = 1, 2, 3: `abc`, `aabbcc`, `aaabbbccc`.',
        ],
      },
      summary: [
        [
          'Bahasa formal adalah himpunan string atas alfabet berhingga.',
          'A formal language is a set of strings over a finite alphabet.',
        ],
        [
          'Membership: apakah sebuah string termasuk himpunan itu?',
          'Membership asks whether a string belongs to that set.',
        ],
        [
          'L_abc = {aⁿbⁿcⁿ | n ≥ 1} menjadi contoh utama sepanjang situs.',
          'L_abc = {aⁿbⁿcⁿ | n ≥ 1} is the running example of this site.',
        ],
      ],
      refs: ['sipser', 'hmu'],
    },
    {
      id: 'grammar',
      title: [
        'Terminal, nonterminal, dan struktur grammar',
        'Terminals, nonterminals and grammar structure',
      ],
      question: [
        'Bagaimana sekumpulan aturan berhingga dapat menghasilkan bahasa yang tak hingga?',
        'How can a finite set of rules produce an infinite language?',
      ],
      intuition: [
        [
          'Grammar adalah resep penulisan ulang. Kita mulai dari satu simbol awal, lalu berulang kali mengganti bagian string menurut aturan. Simbol yang masih "menunggu diganti" disebut nonterminal; simbol yang sudah final disebut terminal.',
          'A grammar is a rewriting recipe. We start from a single start symbol and repeatedly replace parts of the string according to rules. Symbols still "waiting to be replaced" are nonterminals; final symbols are terminals.',
        ],
        [
          'Karena sebuah aturan dapat memuat nonterminal yang sama di sisi kanannya (rekursi), aturan berhingga bisa dipakai berulang tanpa batas dan menghasilkan string sepanjang apa pun.',
          'Because a rule can contain the same nonterminal on its right side (recursion), finitely many rules can be reused without limit and produce strings of any length.',
        ],
      ],
      formal: [
        [
          'Sebuah grammar adalah empat-tupel `G = (V, Σ, P, S)`: `V` himpunan berhingga nonterminal, `Σ` himpunan berhingga terminal dengan `V ∩ Σ = ∅`, `P` himpunan berhingga produksi `u → v`, dan `S ∈ V` simbol awal.',
          'A grammar is a 4-tuple `G = (V, Σ, P, S)`: `V` a finite set of nonterminals, `Σ` a finite set of terminals with `V ∩ Σ = ∅`, `P` a finite set of productions `u → v`, and `S ∈ V` the start symbol.',
        ],
        [
          'Untuk grammar umum, sisi kiri `u` harus memuat sedikitnya satu nonterminal: `u ∈ (V ∪ Σ)* V (V ∪ Σ)*` dan `v ∈ (V ∪ Σ)*`. Kelas-kelas grammar dibedakan oleh pembatasan tambahan pada bentuk `u` dan `v`.',
          'For a general grammar the left side `u` must contain at least one nonterminal: `u ∈ (V ∪ Σ)* V (V ∪ Σ)*` and `v ∈ (V ∪ Σ)*`. Grammar classes differ by further restrictions on the shapes of `u` and `v`.',
        ],
      ],
      math: [String.raw`G = (V,\ \Sigma,\ P,\ S),\qquad V\cap\Sigma=\varnothing,\qquad S\in V`],
      figure: 'grammar-parts',
      caption: [
        'Empat komponen grammar untuk L_abc. Konvensi situs ini: huruf kapital untuk nonterminal, huruf kecil untuk terminal.',
        'The four components of the grammar for L_abc. Convention on this site: capitals are nonterminals, lowercase letters are terminals.',
      ],
      analogy: [
        'Seperti formulir dengan kolom kosong: nonterminal adalah kolom yang belum diisi, terminal adalah tulisan yang sudah final, dan aturan produksi adalah petunjuk pengisian.',
        'Like a form with blank fields: nonterminals are the fields still to fill in, terminals are the final writing, and productions are the instructions for filling them.',
      ],
      example: {
        title: ['Membaca G untuk L_abc', 'Reading G for L_abc'],
        steps: [
          [
            '`V = {S, B, C}` — tiga penanda yang akan hilang dari hasil akhir.',
            '`V = {S, B, C}` — three markers that disappear from the final result.',
          ],
          [
            '`Σ = {a, b, c}` — simbol yang boleh muncul dalam string bahasa.',
            '`Σ = {a, b, c}` — symbols allowed in strings of the language.',
          ],
          [
            '`P` berisi tujuh produksi: `S → aSBC`, `S → aBC`, `CB → BC`, `aB → ab`, `bB → bb`, `bC → bc`, `cC → cc`.',
            '`P` contains seven productions: `S → aSBC`, `S → aBC`, `CB → BC`, `aB → ab`, `bB → bb`, `bC → bc`, `cC → cc`.',
          ],
          [
            '`S` adalah simbol awal: setiap derivasi dimulai dari `S`.',
            '`S` is the start symbol: every derivation begins at `S`.',
          ],
        ],
      },
      misconceptions: [
        {
          wrong: [
            'Huruf kapital selalu nonterminal.',
            'Uppercase letters are always nonterminals.',
          ],
          right: [
            'Peran simbol ditentukan oleh deklarasi `V` dan `Σ`. Kapital hanyalah konvensi penamaan.',
            'A symbol’s role is fixed by the declarations of `V` and `Σ`. Capitalisation is only a naming convention.',
          ],
        },
      ],
      guided: {
        prompt: [
          'Grammar G mempunyai aturan `S → aT`, `T → b`. Mengapa `T` harus dimasukkan ke `V`?',
          'A grammar has rules `S → aT`, `T → b`. Why must `T` be declared in `V`?',
        ],
        hint: ['Lihat sisi kiri aturan kedua.', 'Look at the left side of the second rule.'],
        solution: [
          'Sisi kiri setiap aturan harus memuat nonterminal. `T → b` hanya sah jika `T ∈ V`; selain itu `T` muncul di sisi kanan aturan pertama sehingga harus dideklarasikan.',
          'Every left side must contain a nonterminal. `T → b` is legal only if `T ∈ V`; besides, `T` occurs on the right of the first rule, so it must be declared.',
        ],
      },
      exercise: {
        prompt: ['Mengapa disyaratkan `V ∩ Σ = ∅`?', 'Why is `V ∩ Σ = ∅` required?'],
        solution: [
          'Agar kita dapat memutuskan tanpa ambigu apakah sebuah string sudah final (hanya berisi terminal) atau masih dapat ditulis ulang.',
          'So that we can decide unambiguously whether a string is final (terminals only) or can still be rewritten.',
        ],
      },
      summary: [
        ['Grammar = (V, Σ, P, S).', 'A grammar is (V, Σ, P, S).'],
        [
          'Nonterminal dapat ditulis ulang; terminal tidak hilang dengan sendirinya.',
          'Nonterminals can be rewritten; terminals form the output.',
        ],
        [
          'Kelas grammar dibedakan oleh bentuk aturan di P.',
          'Grammar classes differ by the shape of the rules in P.',
        ],
      ],
      refs: ['sipser', 'linz'],
      lab: 'analyzer',
    },
    {
      id: 'derivation',
      title: ['Aturan produksi dan derivasi', 'Production rules and derivations'],
      question: [
        'Apa artinya sebuah string "dihasilkan" oleh grammar?',
        'What does it mean for a grammar to "generate" a string?',
      ],
      intuition: [
        [
          'Satu langkah derivasi memilih satu aturan dan satu tempat di string yang cocok dengan sisi kiri aturan itu, lalu menggantinya dengan sisi kanan. Bagian lain string disalin apa adanya.',
          'One derivation step picks one rule and one place in the string that matches the rule’s left side, then replaces it with the right side. The rest of the string is copied unchanged.',
        ],
        [
          'String terminal `w` dihasilkan oleh G bila ada rangkaian langkah dari `S` yang berakhir tepat di `w`. Bentuk-bentuk di tengah jalan disebut bentuk sentensial.',
          'A terminal string `w` is generated by G when some sequence of steps leads from `S` to exactly `w`. The intermediate strings are called sentential forms.',
        ],
      ],
      formal: [
        [
          'Untuk produksi `u → v` dan string `x, y ∈ (V ∪ Σ)*`, kita menulis `xuy ⇒ xvy` (satu langkah). `⇒*` adalah penutup refleksif-transitif: nol atau lebih langkah.',
          'For a production `u → v` and strings `x, y ∈ (V ∪ Σ)*`, we write `xuy ⇒ xvy` (one step). `⇒*` is the reflexive–transitive closure: zero or more steps.',
        ],
        [
          'Bahasa grammar adalah `L(G) = { w ∈ Σ* | S ⇒* w }`. Setiap string dalam rantai derivasi disebut bentuk sentensial.',
          'The language of the grammar is `L(G) = { w ∈ Σ* | S ⇒* w }`. Every string in a derivation chain is a sentential form.',
        ],
      ],
      math: [
        String.raw`x\,u\,y \;\Rightarrow\; x\,v\,y \quad\text{if } (u\to v)\in P,\qquad L(G)=\{\,w\in\Sigma^{*} \mid S \Rightarrow^{*} w\,\}`,
      ],
      figure: 'derivation-steps',
      caption: [
        'Tiga langkah pertama derivasi aabbcc. Bagian yang diganti diberi warna; prefiks x dan sufiks y disalin.',
        'The first three steps of deriving aabbcc. The replaced part is coloured; the prefix x and suffix y are copied.',
      ],
      example: {
        title: ['Derivasi terpendek abc', 'The shortest derivation of abc'],
        steps: [
          ['`S ⇒ aBC` dengan `S → aBC` (x = y = ε).', '`S ⇒ aBC` using `S → aBC` (x = y = ε).'],
          [
            '`aBC ⇒ abC` dengan `aB → ab` (x = ε, y = C).',
            '`aBC ⇒ abC` using `aB → ab` (x = ε, y = C).',
          ],
          [
            '`abC ⇒ abc` dengan `bC → bc` (x = a, y = ε).',
            '`abC ⇒ abc` using `bC → bc` (x = a, y = ε).',
          ],
          [
            'Tidak ada nonterminal tersisa, jadi `abc ∈ L(G)`.',
            'No nonterminal remains, so `abc ∈ L(G)`.',
          ],
        ],
      },
      misconceptions: [
        {
          wrong: [
            'Satu panah ⇒ boleh mengganti beberapa tempat sekaligus.',
            'A single arrow ⇒ may rewrite several places at once.',
          ],
          right: [
            'Satu langkah = satu penerapan aturan pada satu kemunculan. Dua penggantian memerlukan dua panah.',
            'One step = one rule applied at one occurrence. Two replacements need two arrows.',
          ],
        },
        {
          wrong: [
            'Bentuk sentensial harus berisi terminal saja.',
            'A sentential form must contain only terminals.',
          ],
          right: [
            'Bentuk sentensial boleh memuat nonterminal; hanya string akhir dalam L(G) yang seluruhnya terminal.',
            'Sentential forms may contain nonterminals; only the final strings of L(G) are all-terminal.',
          ],
        },
      ],
      guided: {
        prompt: [
          'Apakah `S ⇒* S` selalu benar, walaupun tidak ada aturan `S → S`?',
          'Is `S ⇒* S` always true, even without a rule `S → S`?',
        ],
        hint: ['Ingat bahwa ⇒* mengizinkan nol langkah.', 'Remember that ⇒* allows zero steps.'],
        solution: [
          'Ya. Derivasi dengan nol langkah membuktikan `S ⇒* S`.',
          'Yes. The zero-step derivation proves `S ⇒* S`.',
        ],
      },
      exercise: {
        prompt: [
          'Dengan G untuk L_abc, apakah `aaBCBC ⇒ aaBBCC` satu langkah yang sah? Sebutkan x, u, v, y.',
          'With G for L_abc, is `aaBCBC ⇒ aaBBCC` a legal single step? Give x, u, v, y.',
        ],
        solution: [
          'Ya: x = `aaB`, u = `CB`, v = `BC`, y = `C`, memakai `CB → BC`.',
          'Yes: x = `aaB`, u = `CB`, v = `BC`, y = `C`, using `CB → BC`.',
        ],
      },
      summary: [
        ['`xuy ⇒ xvy` bila `u → v` ∈ P.', '`xuy ⇒ xvy` whenever `u → v` ∈ P.'],
        [
          '`L(G)` berisi string terminal yang dapat dicapai dari `S`.',
          '`L(G)` contains the terminal strings reachable from `S`.',
        ],
      ],
      refs: ['sipser', 'linz'],
      lab: 'derive',
    },
    {
      id: 'definition',
      title: ['Definisi Context-Sensitive Grammar', 'Defining a context-sensitive grammar'],
      question: [
        'Bagaimana sebuah aturan bisa berkata "ganti B, tetapi hanya jika di kirinya ada a"?',
        'How can a rule say "replace B, but only when an a sits to its left"?',
      ],
      intuition: [
        [
          'Pada grammar context-free, nonterminal diganti tanpa melihat sekelilingnya. Context-sensitive grammar (CSG) mengizinkan aturan yang menyebut tetangga kiri α dan tetangga kanan β. Tetangga itu harus ada agar aturan berlaku, dan mereka tetap ada sesudahnya; hanya satu nonterminal A di tengah yang berubah.',
          'In a context-free grammar a nonterminal is replaced without looking around it. A context-sensitive grammar (CSG) allows rules that mention a left neighbour α and a right neighbour β. The neighbours must be present for the rule to apply, and they remain afterwards; only the single nonterminal A in the middle changes.',
        ],
      ],
      formal: [
        [
          'Sebuah grammar `G = (V, Σ, P, S)` adalah **context-sensitive** bila setiap produksi berbentuk `αAβ → αγβ` dengan `A ∈ V`, `α, β ∈ (V ∪ Σ)*` dan `γ ∈ (V ∪ Σ)⁺`.',
          'A grammar `G = (V, Σ, P, S)` is **context-sensitive** if every production has the form `αAβ → αγβ` with `A ∈ V`, `α, β ∈ (V ∪ Σ)*` and `γ ∈ (V ∪ Σ)⁺`.',
        ],
        [
          '`A` adalah nonterminal yang ditulis ulang; `α` dan `β` adalah **konteks** kiri dan kanan, keduanya boleh kosong; `γ` adalah pengganti yang **tidak kosong**. Konteks muncul identik di kedua sisi, sehingga dipertahankan oleh langkah derivasi.',
          '`A` is the nonterminal being rewritten; `α` and `β` are the left and right **contexts**, either of which may be empty; `γ` is the **nonempty** replacement. The contexts appear identically on both sides, so the step preserves them.',
        ],
        [
          'Satu pengecualian diizinkan agar bahasa dapat memuat `ε`: produksi `S → ε` boleh ada asalkan `S` tidak muncul di sisi kanan produksi mana pun.',
          'One exception allows the language to contain `ε`: the production `S → ε` is permitted provided `S` appears on no right-hand side.',
        ],
      ],
      math: [
        String.raw`\alpha\,A\,\beta \;\to\; \alpha\,\gamma\,\beta,\qquad A\in V,\;\; \alpha,\beta\in(V\cup\Sigma)^{*},\;\; \gamma\in(V\cup\Sigma)^{+}`,
      ],
      figure: 'context-window',
      caption: [
        'aB → ab dibaca sebagai α = a, A = B, β = ε, γ = b. Konteks a terkunci, hanya B yang berubah.',
        'aB → ab reads as α = a, A = B, β = ε, γ = b. The context a is locked; only B changes.',
      ],
      analogy: [
        'Seperti aturan ejaan: huruf tertentu dibaca berbeda bergantung pada huruf di sebelahnya. Huruf tetangganya tetap tertulis; hanya bunyinya yang berubah.',
        'Like a spelling rule: a letter is pronounced differently depending on the letter beside it. The neighbouring letter stays written; only the sound of the target changes.',
      ],
      example: {
        title: ['Membongkar tiga aturan', 'Taking three rules apart'],
        steps: [
          [
            '`aB → ab`: α = `a`, A = `B`, β = ε, γ = `b`.',
            '`aB → ab`: α = `a`, A = `B`, β = ε, γ = `b`.',
          ],
          [
            '`bC → bc`: α = `b`, A = `C`, β = ε, γ = `c`.',
            '`bC → bc`: α = `b`, A = `C`, β = ε, γ = `c`.',
          ],
          [
            '`S → aSBC`: α = β = ε, A = `S`, γ = `aSBC`. Aturan context-free yang ε-bebas juga merupakan kasus khusus bentuk kontekstual.',
            '`S → aSBC`: α = β = ε, A = `S`, γ = `aSBC`. An ε-free context-free rule is a special case of the contextual form.',
          ],
          [
            '`aBc → aCc` (bukan dari G): α = `a`, A = `B`, β = `c`, γ = `C` — konteks dua sisi.',
            '`aBc → aCc` (not from G): α = `a`, A = `B`, β = `c`, γ = `C` — context on both sides.',
          ],
        ],
      },
      misconceptions: [
        {
          wrong: ['Konteks α dan β wajib tidak kosong.', 'The contexts α and β must be nonempty.'],
          right: [
            'Keduanya boleh kosong. Bila α = β = ε, aturan menjadi `A → γ`, yaitu aturan context-free tanpa ε.',
            'Either may be empty. With α = β = ε the rule becomes `A → γ`, an ε-free context-free rule.',
          ],
        },
        {
          wrong: ['Konteks ikut dihapus atau diganti.', 'The context is consumed or replaced.'],
          right: [
            'Konteks muncul identik di kedua sisi; ia hanya syarat penerapan.',
            'The context appears identically on both sides; it is only a condition for applying the rule.',
          ],
        },
      ],
      guided: {
        prompt: ['Apakah `aB → a` berbentuk αAβ → αγβ?', 'Does `aB → a` have the form αAβ → αγβ?'],
        hint: [
          'Coba α = a, A = B. Berapa panjang γ?',
          'Try α = a, A = B. What is the length of γ?',
        ],
        solution: [
          'Tidak. Dengan α = `a`, A = `B`, β = ε diperoleh γ = ε, padahal γ harus tidak kosong. Aturan ini juga memperpendek string.',
          'No. With α = `a`, A = `B`, β = ε we get γ = ε, but γ must be nonempty. The rule also shortens the string.',
        ],
      },
      exercise: {
        prompt: [
          'Tentukan α, A, β, γ untuk `XAY → XbcY` dengan X, A, Y ∈ V.',
          'Find α, A, β, γ for `XAY → XbcY` with X, A, Y ∈ V.',
        ],
        solution: [
          'α = `X`, A = `A`, β = `Y`, γ = `bc`. Panjang naik dari 3 menjadi 4.',
          'α = `X`, A = `A`, β = `Y`, γ = `bc`. The length grows from 3 to 4.',
        ],
      },
      summary: [
        ['Bentuk CSG: `αAβ → αγβ`, γ tidak kosong.', 'CSG form: `αAβ → αγβ`, γ nonempty.'],
        [
          'α dan β adalah konteks yang dipertahankan; boleh kosong.',
          'α and β are preserved contexts; they may be empty.',
        ],
        [
          '`S → ε` hanya boleh bila S tidak muncul di sisi kanan.',
          '`S → ε` only when S never occurs on a right side.',
        ],
        [
          'CSG disebut juga grammar Type 1 dalam hierarki Chomsky.',
          'CSGs are also called Type 1 grammars in the Chomsky hierarchy.',
        ],
      ],
      refs: ['hu79', 'linz', 'chomsky59'],
      lab: 'analyzer',
    },
    {
      id: 'why-context',
      title: ['Mengapa konteks diperlukan', 'Why context is needed'],
      question: [
        'Jika aturan context-free sudah dapat membuat aⁿbⁿ, mengapa aⁿbⁿcⁿ memerlukan sesuatu yang lebih?',
        'If context-free rules can already make aⁿbⁿ, why does aⁿbⁿcⁿ need something more?',
      ],
      intuition: [
        [
          'Grammar `S → aSb | ab` bekerja seperti tanda kurung: setiap `a` di luar dipasangkan dengan `b` di luar. Untuk tiga blok, setiap langkah perlu menambah satu `a`, satu `b` dan satu `c` di tiga tempat yang berjauhan. Satu nonterminal yang diganti tanpa melihat sekitar tidak dapat mengoordinasikan tiga posisi sekaligus.',
          'The grammar `S → aSb | ab` works like brackets: every outer `a` is paired with an outer `b`. For three blocks, each step must add one `a`, one `b` and one `c` at three distant places. A single nonterminal replaced without looking around cannot coordinate three positions at once.',
        ],
        [
          'CSG mengatasinya dengan penanda. `S → aSBC` menulis `a` sekarang dan "berhutang" satu `B` dan satu `C`. Aturan `CB → BC` mengurutkan penanda. Aturan kontekstual `aB → ab`, `bB → bb`, `bC → bc`, `cC → cc` hanya mengizinkan penanda berubah menjadi terminal bila tetangga kirinya sudah benar. Konteks bertindak sebagai komunikasi lokal antar-simbol.',
          'A CSG solves this with markers. `S → aSBC` writes an `a` now and "owes" one `B` and one `C`. The rule `CB → BC` sorts the markers. The contextual rules `aB → ab`, `bB → bb`, `bC → bc`, `cC → cc` let a marker turn into a terminal only when its left neighbour is already correct. Context acts as local communication between symbols.',
        ],
      ],
      figure: 'context-need',
      caption: [
        'Kiri: CFG memasangkan dua blok seperti tanda kurung. Kanan: tiga blok memerlukan penanda yang diurutkan dan diterminalisasi menurut tetangga.',
        'Left: a CFG pairs two blocks like brackets. Right: three blocks need markers that are sorted and terminalised according to their neighbours.',
      ],
      analogy: [
        'Bayangkan antrean tiket tiga loket. Tanpa konteks, petugas tidak tahu antrean mana yang sudah dilayani. Dengan konteks, seseorang hanya boleh maju bila orang di depannya sudah benar—urutan pun terjaga.',
        'Picture a three-counter ticket queue. Without context the clerk cannot tell which line has been served. With context a person may advance only when the person in front is already correct, so the order is preserved.',
      ],
      example: {
        title: ['Mengapa B tidak boleh langsung menjadi b', 'Why B may not simply become b'],
        steps: [
          [
            'Misalkan kita memakai aturan context-free `B → b` dan `C → c` alih-alih aturan kontekstual.',
            'Suppose we used context-free rules `B → b` and `C → c` instead of the contextual rules.',
          ],
          [
            'Dari `aaBCBC` kita bisa langsung memperoleh `aabcbc`, string dengan jumlah seimbang tetapi urutan salah.',
            'From `aaBCBC` we could immediately reach `aabcbc`, a string with balanced counts but the wrong order.',
          ],
          [
            'Dengan `aB → ab` dan `bB → bb`, `B` hanya berubah bila kirinya `a` atau `b`; `C` hanya berubah bila kirinya `b` atau `c`. Akibatnya `c` tidak dapat muncul sebelum semua `B` diterminalisasi.',
            'With `aB → ab` and `bB → bb`, `B` changes only after an `a` or `b`; `C` changes only after a `b` or `c`. Consequently a `c` cannot appear before every `B` has been terminalised.',
          ],
        ],
      },
      misconceptions: [
        {
          wrong: [
            'Konteks membuat grammar memilih aturan yang benar secara otomatis.',
            'Context makes the grammar choose the right rule automatically.',
          ],
          right: [
            'Derivasi tetap nondeterministik: kita bisa memilih langkah yang berujung buntu. Konteks hanya menjamin bahwa derivasi yang berhasil menghasilkan string yang benar.',
            'Derivation remains nondeterministic: we may choose steps that end in a dead end. Context only guarantees that successful derivations yield correct strings.',
          ],
        },
      ],
      guided: {
        prompt: [
          'Bentuk sentensial `aabcBC` tidak dapat diteruskan. Mengapa?',
          'The sentential form `aabcBC` cannot continue. Why?',
        ],
        hint: [
          'Daftar pasangan bertetangga: aa, ab, bc, cB, BC. Aturan mana yang sisi kirinya cocok?',
          'List the neighbouring pairs: aa, ab, bc, cB, BC. Which rule has a matching left side?',
        ],
        solution: [
          'Tidak ada aturan dengan sisi kiri `cB` atau `BC`, dan `B` tidak didahului `a`/`b`. Derivasi buntu karena `c` dibuat terlalu dini.',
          'No rule has left side `cB` or `BC`, and the `B` is not preceded by `a`/`b`. The derivation is stuck because a `c` was made too early.',
        ],
      },
      exercise: {
        prompt: [
          'Tunjukkan derivasi `aabcBC` dari S sehingga terlihat bagaimana kebuntuan terjadi.',
          'Show a derivation of `aabcBC` from S to see how the dead end arises.',
        ],
        solution: [
          '`S ⇒ aSBC ⇒ aaBCBC ⇒ aabCBC` (aB → ab) `⇒ aabcBC` (bC → bc). Langkah terakhir sah, tetapi menutup kemungkinan menyelesaikan derivasi.',
          '`S ⇒ aSBC ⇒ aaBCBC ⇒ aabCBC` (aB → ab) `⇒ aabcBC` (bC → bc). The last step is legal but rules out finishing the derivation.',
        ],
      },
      summary: [
        [
          'CFG mengganti nonterminal tanpa melihat tetangga.',
          'A CFG rewrites a nonterminal without looking at its neighbours.',
        ],
        [
          'CSG memakai konteks sebagai komunikasi lokal untuk mengoordinasikan beberapa blok.',
          'A CSG uses context as local communication to coordinate several blocks.',
        ],
        [
          'Derivasi CSG bisa buntu; yang menentukan bahasa hanyalah derivasi yang sampai ke string terminal.',
          'CSG derivations can get stuck; only derivations reaching a terminal string determine the language.',
        ],
      ],
      refs: ['sipser', 'linz'],
      lab: 'derive',
    },
    {
      id: 'noncontracting',
      title: [
        'Grammar non-contracting dan pengecualian `ε`',
        'Noncontracting grammars and the `ε` exception',
      ],
      question: [
        'Apakah setiap aturan yang tidak memperpendek string termasuk bentuk kontekstual?',
        'Is every rule that never shortens the string in contextual form?',
      ],
      intuition: [
        [
          'Banyak buku mendefinisikan CSG lebih longgar: setiap aturan `u → v` cukup tidak memperpendek string. Bentuk ini disebut non-contracting (atau monotonic). Definisinya lebih mudah diperiksa, tetapi aturannya tidak selalu berbentuk αAβ → αγβ.',
          'Many books define CSGs more loosely: each rule `u → v` merely must not shorten the string. This form is called noncontracting (or monotonic). It is easier to check, but its rules need not have the shape αAβ → αγβ.',
        ],
        [
          'Contoh utamanya adalah `CB → BC`. Panjangnya tetap 2, jadi non-contracting. Namun ia menukar dua simbol: tidak ada pilihan α, A, β yang membuat kedua sisi sama di luar satu nonterminal. Ini bukan satu aturan kontekstual eksplisit.',
          'The key example is `CB → BC`. Its length stays 2, so it is noncontracting. But it swaps two symbols: no choice of α, A, β makes both sides agree outside a single nonterminal. It is not one explicit contextual rule.',
        ],
      ],
      formal: [
        [
          'Grammar **non-contracting**: setiap produksi `u → v` memenuhi `|u| ≤ |v|` dan `u` memuat sedikitnya satu nonterminal, dengan pengecualian `S → ε` yang sama (S tidak muncul di sisi kanan).',
          '**Noncontracting** grammar: every production `u → v` satisfies `|u| ≤ |v|` and `u` contains at least one nonterminal, with the same exception `S → ε` (S never on a right side).',
        ],
        [
          'Setiap aturan kontekstual non-contracting karena |αAβ| ≤ |αγβ| ketika |γ| ≥ 1. Sebaliknya, untuk setiap grammar non-contracting terdapat grammar kontekstual yang menghasilkan bahasa yang sama. Kesetaraan ini berlaku pada tingkat **kelas bahasa**, bukan aturan demi aturan.',
          'Every contextual rule is noncontracting, because |αAβ| ≤ |αγβ| when |γ| ≥ 1. Conversely, for every noncontracting grammar there is a contextual grammar generating the same language. The equivalence holds at the level of **language classes**, not rule by rule.',
        ],
      ],
      math: [
        String.raw`u\to v,\quad |u|\le|v|,\quad u\in(V\cup\Sigma)^{*}V(V\cup\Sigma)^{*}`,
        String.raw`\mathcal{L}(\text{contextual}) \;=\; \mathcal{L}(\text{noncontracting}) \;=\; \mathrm{CSL}`,
      ],
      figure: 'noncontracting',
      caption: [
        'CB → BC (panjang tetap) disimulasikan oleh empat aturan kontekstual dengan nonterminal baru W dan Z.',
        'CB → BC (length-preserving) simulated by four contextual rules using new nonterminals W and Z.',
      ],
      example: {
        title: [
          'Menyimulasikan CB → BC dengan aturan kontekstual',
          'Simulating CB → BC with contextual rules',
        ],
        steps: [
          ['`CB → CZ`: α = C, A = B, γ = Z.', '`CB → CZ`: α = C, A = B, γ = Z.'],
          ['`CZ → WZ`: A = C, β = Z, γ = W.', '`CZ → WZ`: A = C, β = Z, γ = W.'],
          ['`WZ → WC`: α = W, A = Z, γ = C.', '`WZ → WC`: α = W, A = Z, γ = C.'],
          ['`WC → BC`: A = W, β = C, γ = B.', '`WC → BC`: A = W, β = C, γ = B.'],
          [
            'Rantainya: `CB ⇒ CZ ⇒ WZ ⇒ WC ⇒ BC`. Setiap langkah hanya mengubah satu nonterminal, dan W, Z tidak muncul di tempat lain.',
            'The chain: `CB ⇒ CZ ⇒ WZ ⇒ WC ⇒ BC`. Each step changes one nonterminal, and W, Z occur nowhere else.',
          ],
        ],
      },
      misconceptions: [
        {
          wrong: [
            'Setiap aturan non-contracting sudah berbentuk kontekstual.',
            'Every noncontracting rule is already in contextual form.',
          ],
          right: [
            '`CB → BC` adalah contoh tandingan. Yang setara adalah kelas bahasanya.',
            '`CB → BC` is a counterexample. What coincide are the language classes.',
          ],
        },
        {
          wrong: [
            'Pengecualian ε mengizinkan sembarang nonterminal menghilang.',
            'The ε exception lets any nonterminal vanish.',
          ],
          right: [
            'Hanya `S → ε`, dan hanya bila S tidak pernah muncul di sisi kanan. Jadi ε hanya dapat dihasilkan oleh derivasi satu langkah dari S.',
            'Only `S → ε`, and only if S never appears on a right side. So ε can only arise from a one-step derivation from S.',
          ],
        },
      ],
      guided: {
        prompt: [
          'Grammar mempunyai `S → aS | ε`. Apakah pengecualian ε terpenuhi?',
          'A grammar has `S → aS | ε`. Is the ε exception satisfied?',
        ],
        hint: [
          'Periksa apakah S muncul di sisi kanan.',
          'Check whether S appears on a right side.',
        ],
        solution: [
          'Tidak. S muncul di `aS`, sehingga `S → ε` dapat menghapus S di tengah derivasi dan memperpendek bentuk. Grammar ini context-free/regular, tetapi tidak non-contracting. Grammar setara: `S₀ → S | ε`, `S → aS | a`.',
          'No. S appears in `aS`, so `S → ε` could delete S mid-derivation and shorten the form. The grammar is context-free/regular but not noncontracting. An equivalent one: `S₀ → S | ε`, `S → aS | a`.',
        ],
      },
      exercise: {
        prompt: [
          'Klasifikasikan: (a) `AB → BA`, (b) `aAb → aab`, (c) `ABC → AB`.',
          'Classify: (a) `AB → BA`, (b) `aAb → aab`, (c) `ABC → AB`.',
        ],
        solution: [
          '(a) non-contracting, bukan kontekstual; (b) kontekstual (α = a, A, β = b, γ = a) dan non-contracting; (c) memperpendek, bukan Type 1.',
          '(a) noncontracting, not contextual; (b) contextual (α = a, A, β = b, γ = a) and noncontracting; (c) contracting, not Type 1.',
        ],
      },
      advanced: {
        title: ['Mengapa kedua definisi setara', 'Why the two definitions are equivalent'],
        body: [
          [
            'Arah mudah: aturan kontekstual selalu non-contracting. Arah sulit: setiap aturan non-contracting `X₁⋯Xₘ → Y₁⋯Yₙ` (m ≤ n) dapat diganti oleh rangkaian aturan kontekstual yang menulis ulang simbol satu per satu memakai nonterminal baru yang hanya dipakai aturan itu, persis seperti simulasi CB → BC. Terlebih dahulu terminal di sisi kiri diganti penanda nonterminal (Xₐ → a), sehingga setiap simbol kiri dapat ditulis ulang. Konstruksi lengkapnya dikenal sebagai normal form Kuroda.',
            'The easy direction: contextual rules are always noncontracting. The hard direction: every noncontracting rule `X₁⋯Xₘ → Y₁⋯Yₙ` (m ≤ n) can be replaced by a chain of contextual rules that rewrite one symbol at a time using fresh nonterminals reserved for that rule, exactly as in the CB → BC simulation. Terminals on left sides are first replaced by nonterminal stand-ins (Xₐ → a) so that every left-side symbol can be rewritten. The full construction is known as Kuroda normal form.',
          ],
        ],
      },
      summary: [
        ['Non-contracting: `|u| ≤ |v|`.', 'Noncontracting: `|u| ≤ |v|`.'],
        [
          'Kontekstual ⊂ non-contracting pada tingkat aturan; sama pada tingkat kelas bahasa.',
          'Contextual ⊂ noncontracting at the rule level; equal at the language-class level.',
        ],
        [
          '`S → ε` hanya bila S tidak muncul di sisi kanan.',
          '`S → ε` only when S is absent from every right side.',
        ],
      ],
      refs: ['hu79', 'linz', 'kuroda64'],
      lab: 'analyzer',
    },
    {
      id: 'properties',
      title: [
        'Karakteristik, aplikasi, dan keterbatasan',
        'Characteristics, applications and limitations',
      ],
      question: [
        'Apa yang bisa dan tidak bisa kita lakukan dengan bahasa context-sensitive?',
        'What can and cannot be done with context-sensitive languages?',
      ],
      intuition: [
        [
          'Karena tidak ada langkah yang memperpendek string, setiap bentuk sentensial pada derivasi `w` paling panjang |w|. Jumlah bentuk sepanjang itu berhingga, jadi kita selalu dapat memeriksa semuanya: membership CSL **dapat diputuskan**. Harganya mahal; secara umum masalah ini PSPACE-complete, sehingga tidak dikenal algoritma efisien untuk semua CSG.',
          'Since no step shortens the string, every sentential form in a derivation of `w` has length at most |w|. There are finitely many such forms, so we can always examine them all: CSL membership is **decidable**. The price is high; in general the problem is PSPACE-complete, so no efficient algorithm is known for all CSGs.',
        ],
        [
          'Kelas CSL tertutup terhadap gabungan, irisan, konkatenasi, Kleene star dan komplemen (komplemen melalui teorema Immerman–Szelepcsényi). Namun pertanyaan seperti "apakah L(G) kosong?" tidak dapat diputuskan untuk CSG.',
          'The class of CSLs is closed under union, intersection, concatenation, Kleene star and complement (complement via the Immerman–Szelepcsényi theorem). Yet questions such as "is L(G) empty?" are undecidable for CSGs.',
        ],
      ],
      formal: [
        [
          'Contoh bahasa context-sensitive yang bukan context-free: `{aⁿbⁿcⁿ | n ≥ 1}`, `{ww | w ∈ {a,b}⁺}`, `{a^(n²) | n ≥ 1}`, `{a^(2ⁿ) | n ≥ 0}`.',
          'Examples of context-sensitive languages that are not context-free: `{aⁿbⁿcⁿ | n ≥ 1}`, `{ww | w ∈ {a,b}⁺}`, `{a^(n²) | n ≥ 1}`, `{a^(2ⁿ) | n ≥ 0}`.',
        ],
      ],
      example: {
        title: ['Aplikasi yang proporsional', 'Applications in proportion'],
        steps: [
          [
            '**Linguistik**: ketergantungan silang (cross-serial) pada bahasa Jerman Swiss memberi bukti bahwa bahasa alami tidak context-free (Shieber, 1985). Formalisme yang dipakai biasanya "mildly context-sensitive", bukan CSG umum.',
            '**Linguistics**: cross-serial dependencies in Swiss German give evidence that natural language is not context-free (Shieber, 1985). The formalisms used are usually "mildly context-sensitive", not general CSGs.',
          ],
          [
            '**Bahasa pemrograman**: aturan "variabel harus dideklarasikan sebelum dipakai" bersifat context-sensitive. Kompilator menanganinya dengan parser context-free ditambah tabel simbol, bukan dengan CSG penuh.',
            '**Programming languages**: "a variable must be declared before use" is context-sensitive. Compilers handle it with a context-free parser plus a symbol table, not a full CSG.',
          ],
          [
            '**Teori komputasi**: CSL tepat sama dengan kelas NSPACE(n), ruang linear nondeterministik.',
            '**Theory of computation**: the CSLs coincide exactly with NSPACE(n), nondeterministic linear space.',
          ],
        ],
      },
      misconceptions: [
        {
          wrong: [
            'Karena membership dapat diputuskan, CSG praktis untuk parsing.',
            'Since membership is decidable, CSGs are practical for parsing.',
          ],
          right: [
            'Dapat diputuskan tidak berarti efisien. Kasus umum PSPACE-complete; praktik memakai kelas yang lebih terbatas.',
            'Decidable does not mean efficient. The general case is PSPACE-complete; practice uses more restricted classes.',
          ],
        },
        {
          wrong: ['Setiap bahasa yang decidable adalah CSL.', 'Every decidable language is a CSL.'],
          right: [
            'CSL ⊊ bahasa decidable. Ada bahasa yang decidable tetapi memerlukan lebih dari ruang linear.',
            'CSL ⊊ decidable languages. Some decidable languages need more than linear space.',
          ],
        },
      ],
      exercise: {
        prompt: [
          'Mengapa batas "panjang bentuk ≤ |w|" menjamin pencarian derivasi berhenti?',
          'Why does the bound "form length ≤ |w|" guarantee that a derivation search halts?',
        ],
        solution: [
          'Atas alfabet `V ∪ Σ` berukuran k hanya ada berhingga string sepanjang ≤ |w| (paling banyak k⁰ + … + k^|w|). Pencarian yang tidak mengunjungi bentuk dua kali pasti habis.',
          'Over the alphabet `V ∪ Σ` of size k there are finitely many strings of length ≤ |w| (at most k⁰ + … + k^|w|). A search that never revisits a form must run out.',
        ],
      },
      summary: [
        [
          'Membership CSL decidable, tetapi PSPACE-complete secara umum.',
          'CSL membership is decidable but PSPACE-complete in general.',
        ],
        [
          'Kekosongan L(G) untuk CSG tidak decidable.',
          'Emptiness of L(G) for CSGs is undecidable.',
        ],
        [
          'Aplikasi nyata memakai gagasan context-sensitivity, jarang CSG penuh.',
          'Real applications use context-sensitivity ideas, rarely full CSGs.',
        ],
      ],
      refs: ['sipser', 'immerman88', 'szelepcsenyi88', 'shieber85'],
      lab: 'membership',
    },
  ],
};
