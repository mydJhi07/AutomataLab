import type { Chapter } from '../types';

export const recognize: Chapter = {
  id: 'recognize',
  n: '04',
  verb: ['Kenali', 'Recognise'],
  title: ['Linear Bounded Automata', 'Linear Bounded Automata'],
  question: [
    'Apa itu Linear Bounded Automaton dan bagaimana cara kerjanya?',
    'What is a Linear Bounded Automaton and how does it work?',
  ],
  lead: [
    'Grammar membangkitkan string; mesin mengenali string. Kenali pita berbatas, head, state dan fungsi transisi, lalu ikuti LBA yang memutuskan aⁿbⁿcⁿ dengan menandai simbol.',
    'Grammars generate strings; machines recognise them. Meet the bounded tape, head, states and transition function, then follow an LBA that decides aⁿbⁿcⁿ by marking symbols.',
  ],
  formula: String.raw`M = (Q,\Sigma,\Gamma,\delta,q_0,\vdash,\dashv,q_{\mathrm{acc}},q_{\mathrm{rej}})`,
  color: '#d2bde9',
  lab: 'lba',
  sections: [
    {
      id: 'what-is-lba',
      title: [
        'LBA dan hubungannya dengan mesin Turing',
        'LBAs and their relation to Turing machines',
      ],
      question: [
        'Jika mesin Turing boleh memakai pita tanpa batas, apa yang tersisa bila pita dibatasi pada input saja?',
        'If a Turing machine may use an unbounded tape, what remains when the tape is restricted to the input?',
      ],
      intuition: [
        [
          '**Pengantar singkat mesin Turing.** Mesin Turing (TM) memiliki kontrol berhingga (state), pita sel tak hingga, dan head baca-tulis yang bergerak satu sel ke kiri atau kanan. Setiap langkah: baca simbol di bawah head, tulis simbol, pindah, ganti state.',
          '**A brief introduction to Turing machines.** A Turing machine (TM) has finite control (states), an infinite tape of cells and a read/write head moving one cell left or right. Each step: read the symbol under the head, write a symbol, move, change state.',
        ],
        [
          'Linear bounded automaton (LBA) adalah TM dengan satu batasan: head tidak boleh meninggalkan bagian pita yang memuat input. Mesin tetap boleh menulis ulang sel-sel itu sesering apa pun. Ruang kerjanya tumbuh **linear** terhadap panjang input—cukup untuk menandai dan membandingkan, tidak cukup untuk menyalin input ke ruang tambahan yang besar.',
          'A linear bounded automaton (LBA) is a TM with one restriction: the head may not leave the part of the tape holding the input. It may still rewrite those cells as often as it likes. Its working space grows **linearly** with the input length — enough to mark and compare, not enough to copy the input into large extra space.',
        ],
      ],
      formal: [
        [
          'Sebuah LBA adalah mesin Turing (umumnya nondeterministik) yang inputnya diapit dua penanda ujung `⊢` dan `⊣`. Penanda tidak dapat ditimpa, head tidak dapat bergerak ke kiri dari `⊢` atau ke kanan dari `⊣`.',
          'An LBA is a (generally nondeterministic) Turing machine whose input is enclosed by two end markers `⊢` and `⊣`. The markers cannot be overwritten, and the head cannot move left of `⊢` or right of `⊣`.',
        ],
      ],
      figure: 'lba-anatomy',
      caption: [
        'Pita LBA untuk input aabbcc: enam sel data di antara ⊢ dan ⊣. Head membaca satu sel; kontrol menyimpan state.',
        'An LBA tape for input aabbcc: six data cells between ⊢ and ⊣. The head reads one cell; the control holds the state.',
      ],
      analogy: [
        'Bayangkan mengerjakan soal hanya di baris kertas tempat soal tertulis. Anda boleh mencoret dan memberi tanda sebanyak mungkin, tetapi tidak boleh mengambil kertas baru.',
        'Imagine solving a problem only on the line of paper where it is written. You may cross out and annotate as much as you like, but you may not take a fresh sheet.',
      ],
      misconceptions: [
        {
          wrong: ['LBA tidak boleh menulis di pita.', 'An LBA cannot write on the tape.'],
          right: [
            'LBA boleh menulis ulang setiap sel di antara penanda; yang dibatasi hanyalah jumlah sel.',
            'An LBA may rewrite every cell between the markers; only the number of cells is limited.',
          ],
        },
        {
          wrong: ['Waktu LBA juga linear.', 'An LBA also runs in linear time.'],
          right: [
            'Yang linear adalah ruang. Mesin dapat menyapu pita bolak-balik berkali-kali; demo aⁿbⁿcⁿ memerlukan waktu kuadratik.',
            'Only space is linear. The machine can sweep back and forth many times; the aⁿbⁿcⁿ demo takes quadratic time.',
          ],
        },
      ],
      exercise: {
        prompt: [
          'Mengapa LBA lebih kuat daripada PDA walaupun memorinya terbatas?',
          'Why is an LBA more powerful than a PDA even though its memory is bounded?',
        ],
        solution: [
          'Memori PDA tak terbatas tetapi hanya dapat diakses di puncak stack. LBA dapat membaca dan menulis setiap sel pitanya dalam urutan apa pun, sehingga dapat membandingkan beberapa blok berulang kali.',
          'A PDA’s memory is unbounded but accessible only at the stack top. An LBA can read and write any of its tape cells in any order, so it can compare several blocks repeatedly.',
        ],
      },
      summary: [
        [
          'LBA = TM yang head-nya terkurung di antara ⊢ dan ⊣.',
          'LBA = a TM whose head is confined between ⊢ and ⊣.',
        ],
        ['Ruang linear, waktu boleh lebih besar.', 'Linear space; time may be larger.'],
      ],
      refs: ['sipser', 'myhill60', 'kuroda64'],
      lab: 'lba',
    },
    {
      id: 'components',
      title: ['Komponen formal LBA', 'Formal components of an LBA'],
      question: [
        'Informasi apa yang harus ditetapkan agar sebuah LBA terdefinisi lengkap?',
        'What information must be fixed for an LBA to be fully defined?',
      ],
      intuition: [
        [
          'Seperti grammar didefinisikan oleh empat komponen, LBA didefinisikan oleh daftar komponen: himpunan state, dua alfabet, fungsi transisi, state awal, penanda, dan state akhir.',
          'Just as a grammar is defined by four components, an LBA is defined by a list: a set of states, two alphabets, a transition function, a start state, markers and halting states.',
        ],
      ],
      formal: [
        [
          '`Q` himpunan state berhingga; `Σ` **alfabet input**; `Γ ⊇ Σ ∪ {⊢, ⊣}` **alfabet pita** (boleh memuat penanda kerja seperti X, Y, Z); `q₀ ∈ Q` state awal; `q_acc`, `q_rej` state menerima dan menolak.',
          '`Q` a finite set of states; `Σ` the **input alphabet**; `Γ ⊇ Σ ∪ {⊢, ⊣}` the **tape alphabet** (may contain work markers such as X, Y, Z); `q₀ ∈ Q` the start state; `q_acc`, `q_rej` the accepting and rejecting states.',
        ],
        [
          '**Fungsi transisi** `δ : Q × Γ → 𝒫(Q × Γ × {L, R, S})` untuk LBA nondeterministik, atau `δ : Q × Γ → Q × Γ × {L, R, S}` untuk LBA deterministik. `δ(q, a) = (p, b, R)` dibaca: di state q membaca a, tulis b, gerak ke kanan, masuk state p.',
          'The **transition function** `δ : Q × Γ → 𝒫(Q × Γ × {L, R, S})` for a nondeterministic LBA, or `δ : Q × Γ → Q × Γ × {L, R, S}` for a deterministic one. `δ(q, a) = (p, b, R)` reads: in state q reading a, write b, move right, enter state p.',
        ],
        [
          'Batasan penanda: jika `δ(q, ⊢) ∋ (p, b, d)` maka b = ⊢ dan d ≠ L; jika `δ(q, ⊣) ∋ (p, b, d)` maka b = ⊣ dan d ≠ R. Engine situs ini menolak program yang melanggarnya.',
          'Marker constraint: if `δ(q, ⊢) ∋ (p, b, d)` then b = ⊢ and d ≠ L; if `δ(q, ⊣) ∋ (p, b, d)` then b = ⊣ and d ≠ R. This site’s engine refuses programs that violate it.',
        ],
      ],
      math: [
        String.raw`\delta(q,a)=(p,b,d),\qquad d\in\{\mathrm{L},\mathrm{R},\mathrm{S}\},\qquad \Sigma\subseteq\Gamma`,
      ],
      example: {
        title: ['Komponen LBA demo `aⁿbⁿcⁿ`', 'Components of the `aⁿbⁿcⁿ` demo LBA'],
        steps: [
          [
            '`Q` = {q0, as, bs, cs, back, pick, findB, findC, finish, accept, reject}.',
            '`Q` = {q0, as, bs, cs, back, pick, findB, findC, finish, accept, reject}.',
          ],
          [
            '`Σ` = {a, b, c}; `Γ` = {a, b, c, X, Y, Z, ⊢, ⊣} (□ dideklarasikan tetapi tidak pernah muncul).',
            '`Σ` = {a, b, c}; `Γ` = {a, b, c, X, Y, Z, ⊢, ⊣} (□ is declared but never appears).',
          ],
          [
            'Contoh transisi: `δ(pick, a) = (findB, X, R)` — tandai a pertama yang belum dipasangkan.',
            'Sample transition: `δ(pick, a) = (findB, X, R)` — mark the first unmatched a.',
          ],
          [
            'Mesin ini **deterministik**: setiap pasangan (state, simbol) mempunyai tepat satu transisi; pasangan yang tidak disebut menuju reject.',
            'This machine is **deterministic**: each (state, symbol) pair has exactly one transition; unlisted pairs go to reject.',
          ],
        ],
      },
      misconceptions: [
        {
          wrong: [
            'State dan simbol pita adalah hal yang sama.',
            'States and tape symbols are the same thing.',
          ],
          right: [
            'State (misalnya findB) adalah "tugas" kontrol saat ini; simbol (misalnya Y) adalah catatan yang tertulis di sebuah sel.',
            'A state (e.g. findB) is the control’s current "task"; a symbol (e.g. Y) is a note written in one cell.',
          ],
        },
      ],
      exercise: {
        prompt: [
          'Mengapa X, Y, Z harus berada di Γ tetapi tidak di Σ?',
          'Why must X, Y, Z be in Γ but not in Σ?',
        ],
        solution: [
          'Mesin perlu menulisnya sebagai catatan kerja, tetapi pengguna tidak boleh memasukkannya sebagai input; jika boleh, input seperti `XYZ` dapat mengacaukan logika penandaan.',
          'The machine must write them as work notes, but users must not supply them as input; otherwise inputs such as `XYZ` could confuse the marking logic.',
        ],
      },
      summary: [
        ['Σ ⊆ Γ; penanda kerja hanya di Γ.', 'Σ ⊆ Γ; work markers live only in Γ.'],
        [
          'δ menentukan tulis, gerak dan state berikutnya.',
          'δ determines the write, the move and the next state.',
        ],
      ],
      refs: ['sipser', 'hu79'],
      lab: 'lba',
    },
    {
      id: 'bounds',
      title: ['Batas pita dan batas memori linear', 'Tape boundaries and the linear memory bound'],
      question: [
        'Mengapa "tepat n sel" dan "c·n sel" dianggap model yang sama?',
        'Why are "exactly n cells" and "c·n cells" considered the same model?',
      ],
      intuition: [
        [
          'Definisi umum mengizinkan ruang `c·n` untuk konstanta c. Namun c sel dapat dikemas menjadi satu sel dengan alfabet pita yang lebih besar (setiap simbol baru mewakili c simbol lama). Jadi, tanpa kehilangan daya, kita boleh memakai tepat n sel input.',
          'General definitions allow `c·n` space for a constant c. But c cells can be packed into one cell using a larger tape alphabet (each new symbol stands for c old symbols). So, without losing power, we may use exactly the n input cells.',
        ],
        [
          '**Konvensi simulator ini:** pita berisi tepat n sel kerja ditambah dua sel penanda, total n + 2. Ini pilihan implementasi yang lazim, bukan satu-satunya definisi; buku lain (misalnya Sipser) tidak memakai penanda dan mencegah head jatuh dari ujung kiri.',
          '**This simulator’s convention:** the tape has exactly n work cells plus two marker cells, n + 2 in total. It is a common implementation choice, not the only definition; other texts (e.g. Sipser) omit markers and stop the head from falling off the left end.',
        ],
      ],
      figure: 'bounds',
      caption: [
        'Pengemasan: tiga sel di kiri menjadi satu sel bersimbol tuple di kanan. Ruang c·n berkurang menjadi n.',
        'Packing: three cells on the left become one tuple-symbol cell on the right. Space c·n shrinks to n.',
      ],
      misconceptions: [
        {
          wrong: [
            'Jika head mencoba keluar batas, LBA otomatis menolak.',
            'If the head tries to cross a boundary the LBA automatically rejects.',
          ],
          right: [
            'Dalam definisi berpenanda, transisi semacam itu tidak diizinkan sama sekali. Engine situs ini menolak program yang memuatnya sebelum dijalankan dan, sebagai pengaman, melaporkan "Boundary violation" bila terjadi.',
            'In the marker definition such a transition is simply not allowed. This site’s engine refuses programs containing one before running and, as a safeguard, reports "Boundary violation" if it ever occurs.',
          ],
        },
      ],
      exercise: {
        prompt: [
          'Input aabbcc menempati berapa sel pada simulator, dan berapa yang dapat ditulis ulang?',
          'How many cells does input aabbcc occupy in the simulator, and how many can be rewritten?',
        ],
        solution: [
          '8 sel (⊢ + 6 + ⊣); hanya 6 sel data yang dapat ditulis ulang.',
          '8 cells (⊢ + 6 + ⊣); only the 6 data cells can be rewritten.',
        ],
      },
      summary: [
        [
          'Ruang c·n ≡ n melalui alfabet yang diperbesar.',
          'c·n space ≡ n via an enlarged alphabet.',
        ],
        [
          'Simulator: n sel kerja + 2 penanda (konvensi implementasi).',
          'Simulator: n work cells + 2 markers (an implementation convention).',
        ],
      ],
      refs: ['sipser', 'hu79'],
      lab: 'lba',
    },
    {
      id: 'configurations',
      title: ['Konfigurasi, penerimaan, dan penolakan', 'Configurations, acceptance and rejection'],
      question: [
        'Bagaimana menuliskan "keadaan lengkap" mesin pada satu saat, dan kapan mesin selesai?',
        'How do we write the machine’s "complete situation" at one moment, and when does it finish?',
      ],
      intuition: [
        [
          'Sebuah konfigurasi merekam tiga hal: isi pita, posisi head, dan state. Satu langkah mengubah satu konfigurasi menjadi berikutnya. Karena pita terbatas, jumlah konfigurasi untuk input tertentu berhingga—fakta yang membuat masalah keanggotaan LBA dapat diputuskan.',
          'A configuration records three things: tape contents, head position and state. One step turns a configuration into the next. Because the tape is bounded, the number of configurations for a given input is finite — the fact that makes LBA membership decidable.',
        ],
      ],
      formal: [
        [
          'Konfigurasi ditulis `u q v`: pita berisi uv dan head membaca simbol pertama v. Relasi langkah `C ⊢_M C′`. M **menerima** w bila ada rangkaian dari konfigurasi awal `q₀ ⊢w⊣` ke konfigurasi ber-state `q_acc`; **menolak** bila mencapai `q_rej`; jalur yang tidak pernah berhenti disebut **loop**.',
          'A configuration is written `u q v`: the tape holds uv and the head reads the first symbol of v. The step relation is `C ⊢_M C′`. M **accepts** w if some sequence leads from the start configuration `q₀ ⊢w⊣` to a configuration in state `q_acc`; it **rejects** on reaching `q_rej`; a run that never halts **loops**.',
        ],
        [
          'Untuk input sepanjang n, banyak konfigurasi paling banyak `|Q| · (n + 2) · |Γ|ⁿ`. Mesin deterministik yang berjalan lebih dari jumlah itu pasti mengulang konfigurasi, sehingga loop; jadi kita dapat memutuskan penerimaannya.',
          'For input of length n there are at most `|Q| · (n + 2) · |Γ|ⁿ` configurations. A deterministic machine running longer than that must repeat a configuration and therefore loops; hence its acceptance is decidable.',
        ],
      ],
      math: [String.raw`\#\mathrm{configurations} \;\le\; |Q|\cdot(n+2)\cdot|\Gamma|^{\,n}`],
      figure: 'configuration',
      caption: [
        'Konfigurasi ⊢ X X Y findB b Z c ⊣ (putaran kedua pada aabbcc) dalam notasi u q v dan sebagai pita.',
        'The configuration ⊢ X X Y findB b Z c ⊣ (second round on aabbcc) in u q v notation and as a tape.',
      ],
      example: {
        title: [
          'Tiga konfigurasi berurutan pada aabbcc',
          'Three consecutive configurations on aabbcc',
        ],
        steps: [
          [
            '`⊢ pick a a b b c c ⊣` → δ(pick, a) = (findB, X, R).',
            '`⊢ pick a a b b c c ⊣` → δ(pick, a) = (findB, X, R).',
          ],
          [
            '`⊢ X findB a b b c c ⊣` → δ(findB, a) = (findB, a, R).',
            '`⊢ X findB a b b c c ⊣` → δ(findB, a) = (findB, a, R).',
          ],
          [
            '`⊢ X a findB b b c c ⊣` → δ(findB, b) = (findC, Y, R).',
            '`⊢ X a findB b b c c ⊣` → δ(findB, b) = (findC, Y, R).',
          ],
        ],
      },
      misconceptions: [
        {
          wrong: [
            'Batas langkah simulator yang tercapai berarti input ditolak.',
            'Hitting the simulator’s step limit means the input is rejected.',
          ],
          right: [
            'Batas langkah hanya menghentikan pengamatan. Statusnya "Execution limit reached", bukan reject.',
            'A step limit only stops observation. The status is "Execution limit reached", not reject.',
          ],
        },
      ],
      exercise: {
        prompt: [
          'Hitung batas atas konfigurasi demo untuk n = 2 (|Q| = 11, |Γ| = 9 termasuk □).',
          'Compute the demo’s configuration bound for n = 2 (|Q| = 11, |Γ| = 9 including □).',
        ],
        solution: ['11 · 4 · 9² = 3564 konfigurasi.', '11 · 4 · 9² = 3564 configurations.'],
      },
      summary: [
        ['Konfigurasi = (pita, head, state).', 'Configuration = (tape, head, state).'],
        [
          'Konfigurasi berhingga ⇒ penerimaan LBA decidable.',
          'Finitely many configurations ⇒ LBA acceptance is decidable.',
        ],
      ],
      refs: ['sipser'],
      lab: 'lba',
    },
    {
      id: 'algorithm',
      title: [
        'Mengenali `aⁿbⁿcⁿ`: algoritma penandaan',
        'Recognising `aⁿbⁿcⁿ`: the marking algorithm',
      ],
      question: [
        'Bagaimana sebuah mesin dengan pita terbatas memastikan tiga blok sama panjang?',
        'How can a machine with a bounded tape make sure three blocks are equally long?',
      ],
      intuition: [
        [
          '**Fase 1 — periksa urutan:** sapu dari kiri; harus ada satu atau lebih a, lalu b, lalu c, lalu ⊣. Ini menolak input seperti `abcabc` atau `ε` sebelum penghitungan dimulai.',
          '**Phase 1 — check the order:** sweep from the left; there must be one or more as, then bs, then cs, then ⊣. This rejects inputs such as `abcabc` or `ε` before counting starts.',
        ],
        [
          '**Fase 2 — tandai per putaran:** kembali ke ⊢, lewati X, ubah a pertama menjadi X; cari b pertama yang belum ditandai dan ubah menjadi Y; cari c pertama dan ubah menjadi Z; kembali ke ⊢. Ulangi.',
          '**Phase 2 — mark one round at a time:** return to ⊢, skip Xs, turn the first a into X; find the first unmarked b and turn it into Y; find the first unmarked c and turn it into Z; return to ⊢. Repeat.',
        ],
        [
          '**Fase 3 — periksa sisa:** ketika setelah X berikutnya adalah Y (tidak ada a tersisa), sapu ke kanan; hanya Y dan Z yang boleh muncul sebelum ⊣. Jika semua benar, terima.',
          '**Phase 3 — check leftovers:** when the next cell after the Xs is a Y (no a left), sweep right; only Ys and Zs may occur before ⊣. If so, accept.',
        ],
      ],
      figure: 'lba-run',
      caption: [
        'Simulator mini ini memakai engine yang sama dengan laboratorium. Ubah input untuk melihat jalur penolakan.',
        'This mini simulator uses the same engine as the laboratory. Change the input to see a rejecting run.',
      ],
      example: {
        title: [
          'Jejak ringkas aabbcc dan dua penolakan',
          'Condensed trace of aabbcc and two rejections',
        ],
        steps: [
          ['Urutan: `aabbcc` lolos a⁺b⁺c⁺.', 'Order: `aabbcc` passes a⁺b⁺c⁺.'],
          [
            'Putaran 1: `⊢XaYbZc⊣`. Putaran 2: `⊢XXYYZZ⊣`.',
            'Round 1: `⊢XaYbZc⊣`. Round 2: `⊢XXYYZZ⊣`.',
          ],
          [
            'pick melihat Y → finish memindai YYZZ → ⊣ → **accept**.',
            'pick sees Y → finish scans YYZZ → ⊣ → **accept**.',
          ],
          [
            '`aabcc`: putaran 1 → `⊢XaYZc⊣`; putaran 2: X baru, findB menemui Z sebelum b → **reject** (b kurang).',
            '`aabcc`: round 1 → `⊢XaYZc⊣`; round 2: a new X, findB meets Z before any b → **reject** (too few bs).',
          ],
          [
            '`abcc`: putaran 1 → `⊢XYZc⊣`; pick melihat Y → finish menemui c → **reject** (c berlebih).',
            '`abcc`: round 1 → `⊢XYZc⊣`; pick sees Y → finish meets c → **reject** (too many cs).',
          ],
        ],
      },
      misconceptions: [
        {
          wrong: [
            'Cukup menghitung frekuensi a, b dan c.',
            'Counting the frequencies of a, b and c is enough.',
          ],
          right: [
            '`abcabc` dan `cba` mempunyai frekuensi seimbang tetapi bukan anggota. Fase 1 diperlukan.',
            '`abcabc` and `cba` have balanced frequencies but are not members. Phase 1 is needed.',
          ],
        },
      ],
      guided: {
        prompt: ['Prediksi hasil LBA pada `aabbbcc`.', 'Predict the LBA’s result on `aabbbcc`.'],
        hint: [
          'Urutan lolos. Setelah dua putaran, apa yang dilihat finish?',
          'The order check passes. After two rounds, what does finish see?',
        ],
        solution: [
          'Setelah dua putaran: `⊢XXYYbZZ⊣`. pick melihat Y → finish memindai Y, Y lalu bertemu b yang belum ditandai → reject.',
          'After two rounds: `⊢XXYYbZZ⊣`. pick sees Y → finish scans Y, Y then meets an unmarked b → reject.',
        ],
      },
      advanced: {
        title: ['Argumen kebenaran mesin', 'Correctness argument for the machine'],
        body: [
          [
            '**Invariant:** setelah k putaran sukses, pita berbentuk $\\vdash X^k a^p Y^k b^q Z^k c^r \\dashv$ dengan k + p, k + q, k + r adalah panjang blok semula. Setiap putaran mengurangi p, q, r tepat satu, jadi mesin berhenti setelah paling banyak n putaran. Mesin menerima tepat ketika p = 0 terjadi bersamaan dengan q = r = 0, yaitu ketika ketiga blok sama panjang. Uji eksaustif terhadap 29.524 string sepanjang ≤ 9 mendukung argumen ini, tetapi bukan penggantinya.',
            '**Invariant:** after k successful rounds the tape is $\\vdash X^k a^p Y^k b^q Z^k c^r \\dashv$ where k + p, k + q, k + r are the original block lengths. Each round lowers p, q and r by exactly one, so the machine halts after at most n rounds. It accepts exactly when p = 0 coincides with q = r = 0, i.e. when the three blocks are equally long. Exhaustive testing of 29,524 strings of length ≤ 9 supports this argument but does not replace it.',
          ],
        ],
      },
      summary: [
        [
          'Periksa urutan, tandai X/Y/Z per putaran, periksa sisa.',
          'Check order, mark X/Y/Z per round, check leftovers.',
        ],
        ['Ruang: hanya sel input. Waktu: O(n²).', 'Space: only the input cells. Time: O(n²).'],
      ],
      refs: ['sipser', 'linz'],
      lab: 'lba',
    },
    {
      id: 'determinism',
      title: ['LBA deterministik dan nondeterministik', 'Deterministic and nondeterministic LBAs'],
      question: [
        'Apakah menebak (nondeterminisme) menambah kekuatan LBA?',
        'Does guessing (nondeterminism) add power to an LBA?',
      ],
      intuition: [
        [
          'LBA nondeterministik (NLBA) dapat memiliki beberapa transisi untuk satu pasangan (state, simbol) dan menerima jika **ada** satu jalur yang menerima. LBA deterministik (DLBA) hanya mempunyai satu pilihan. Untuk TM tanpa batas, keduanya setara. Untuk LBA, pertanyaan ini masih terbuka.',
          'A nondeterministic LBA (NLBA) may have several transitions for one (state, symbol) pair and accepts if **some** run accepts. A deterministic LBA (DLBA) has a single choice. For unbounded TMs the two are equivalent. For LBAs the question is still open.',
        ],
      ],
      formal: [
        [
          'NLBA mengenali tepat CSL (Kuroda, 1964); DLBA mengenali kelas DCSL ⊆ CSL. Apakah DCSL = CSL — atau, setara, DSPACE(n) = NSPACE(n) — adalah **masalah LBA pertama** dan **belum terpecahkan**.',
          'NLBAs recognise exactly the CSLs (Kuroda, 1964); DLBAs recognise the class DCSL ⊆ CSL. Whether DCSL = CSL — equivalently, whether DSPACE(n) = NSPACE(n) — is the **first LBA problem** and remains **unsolved**.',
        ],
        [
          '**Masalah LBA kedua** — apakah CSL tertutup terhadap komplemen — dijawab "ya" secara independen oleh Immerman (1988) dan Szelepcsényi (1988).',
          'The **second LBA problem** — whether CSLs are closed under complement — was answered "yes" independently by Immerman (1988) and Szelepcsényi (1988).',
        ],
      ],
      math: [
        String.raw`\mathrm{DCSL} = \mathrm{DSPACE}(n)\;\subseteq\;\mathrm{NSPACE}(n) = \mathrm{CSL},\qquad \mathrm{DCSL}\overset{?}{=}\mathrm{CSL}`,
      ],
      misconceptions: [
        {
          wrong: [
            'DLBA dan NLBA sudah terbukti setara, seperti DFA dan NFA.',
            'DLBAs and NLBAs are proven equivalent, like DFAs and NFAs.',
          ],
          right: [
            'Kesetaraan itu tidak diketahui. Yang diketahui: DCSL ⊆ CSL, dan simulasi deterministik NLBA memerlukan ruang O(n²) menurut teorema Savitch.',
            'The equivalence is unknown. What is known: DCSL ⊆ CSL, and a deterministic simulation of an NLBA needs O(n²) space by Savitch’s theorem.',
          ],
        },
        {
          wrong: [
            'Karena demo aⁿbⁿcⁿ deterministik, semua CSL dapat dikenali LBA deterministik.',
            'Since the aⁿbⁿcⁿ demo is deterministic, every CSL is recognised by a deterministic LBA.',
          ],
          right: [
            'aⁿbⁿcⁿ kebetulan berada di DCSL. Satu contoh tidak menjawab pertanyaan untuk seluruh kelas.',
            'aⁿbⁿcⁿ happens to lie in DCSL. One example does not settle the question for the whole class.',
          ],
        },
      ],
      exercise: {
        prompt: [
          'Mengapa menjalankan satu jalur NLBA yang menolak tidak membuktikan input ditolak?',
          'Why does one rejecting run of an NLBA not prove the input is rejected?',
        ],
        solution: [
          'NLBA menerima jika **ada** jalur yang menerima. Penolakan global memerlukan pemeriksaan semua jalur (misalnya keterjangkauan graf konfigurasi).',
          'An NLBA accepts if **some** run accepts. Global rejection requires examining all runs (e.g. reachability in the configuration graph).',
        ],
      },
      summary: [
        ['NLBA ↔ CSL; DLBA ↔ DCSL.', 'NLBA ↔ CSL; DLBA ↔ DCSL.'],
        ['DCSL = CSL? masih terbuka.', 'DCSL = CSL? still open.'],
        [
          'CSL tertutup terhadap komplemen (Immerman–Szelepcsényi).',
          'CSLs are closed under complement (Immerman–Szelepcsényi).',
        ],
      ],
      refs: ['kuroda64', 'landweber63', 'immerman88', 'szelepcsenyi88'],
    },
    {
      id: 'csg-lba',
      title: ['Hubungan CSG dan LBA', 'How CSGs and LBAs correspond'],
      question: [
        'Mengapa grammar non-contracting dan LBA nondeterministik mendefinisikan kelas bahasa yang sama?',
        'Why do noncontracting grammars and nondeterministic LBAs define the same class of languages?',
      ],
      intuition: [
        [
          '**Grammar → LBA.** Tulis w di pita. NLBA menebak langkah derivasi secara **mundur**: cari substring yang cocok dengan sisi kanan suatu aturan dan ganti dengan sisi kirinya. Karena aturan non-contracting, bentuk sentensial tidak pernah lebih panjang dari w, jadi semuanya muat di pita. Terima bila pita tinggal `S`.',
          '**Grammar → LBA.** Write w on the tape. The NLBA guesses derivation steps **backwards**: find a substring matching some rule’s right side and replace it with the left side. Because the rules are noncontracting, sentential forms are never longer than w, so they all fit on the tape. Accept when only `S` remains.',
        ],
        [
          '**LBA → grammar.** Grammar menghasilkan string yang setiap simbolnya membawa "jejak ganda": simbol input asli dan isi sel pita (plus state bila head berada di sana). Aturan grammar meniru transisi mesin pada jejak kedua tanpa mengubah panjang. Bila mesin mencapai `q_acc`, aturan menghapus jejak kedua satu sel demi satu sel, menyisakan w.',
          '**LBA → grammar.** The grammar produces strings whose symbols carry a "double track": the original input symbol and the tape-cell contents (plus the state where the head is). Grammar rules mimic machine transitions on the second track without changing length. When the machine reaches `q_acc`, rules erase the second track cell by cell, leaving w.',
        ],
      ],
      formal: [
        [
          '**Teorema (Kuroda 1964).** Sebuah bahasa L ⊆ Σ* adalah context-sensitive (dengan konvensi ε) jika dan hanya jika L dikenali oleh sebuah LBA nondeterministik. Sebelumnya, Landweber (1963) membuktikan satu arah untuk mesin deterministik: setiap bahasa yang diterima LBA deterministik adalah context-sensitive.',
          '**Theorem (Kuroda 1964).** A language L ⊆ Σ* is context-sensitive (with the ε convention) if and only if L is recognised by a nondeterministic LBA. Earlier, Landweber (1963) proved one direction for deterministic machines: every language accepted by a deterministic LBA is context-sensitive.',
        ],
      ],
      figure: 'csg-lba',
      caption: [
        'Dua arah konstruksi. Garis putus menandai bagian yang hanya diuraikan pada tingkat sketsa.',
        'Both directions of the construction. Dashed lines mark parts given only at sketch level.',
      ],
      misconceptions: [
        {
          wrong: [
            'Simulator LBA situs ini dapat mengenali semua bahasa context-sensitive.',
            'This site’s LBA simulator can recognise every context-sensitive language.',
          ],
          right: [
            'Simulator menjalankan satu program LBA deterministik untuk aⁿbⁿcⁿ. Untuk grammar lain, gunakan Membership Explorer yang mencari derivasi secara terbatas.',
            'The simulator runs one deterministic LBA program for aⁿbⁿcⁿ. For other grammars, use the Membership Explorer, which performs a bounded derivation search.',
          ],
        },
      ],
      exercise: {
        prompt: [
          'Bagian mana dari konstruksi grammar → LBA yang memerlukan sifat non-contracting?',
          'Which part of the grammar → LBA construction needs the noncontracting property?',
        ],
        solution: [
          'Penggantian mundur RHS → LHS tidak pernah memperpanjang isi pita karena |LHS| ≤ |RHS|. Tanpa sifat itu, bentuk sentensial di tengah derivasi bisa lebih panjang dari w dan tidak muat.',
          'Backward replacement RHS → LHS never lengthens the tape contents because |LHS| ≤ |RHS|. Without that property, intermediate forms could be longer than w and would not fit.',
        ],
      },
      summary: [
        [
          'CSL = bahasa NLBA (dengan konvensi ε).',
          'CSL = languages of NLBAs (with the ε convention).',
        ],
        [
          'Grammar → LBA: derivasi mundur di pita sepanjang w.',
          'Grammar → LBA: reverse derivation on a tape of length |w|.',
        ],
        [
          'LBA → grammar: jejak ganda dan aturan peniru transisi.',
          'LBA → grammar: a double track and transition-mimicking rules.',
        ],
      ],
      refs: ['kuroda64', 'landweber63', 'hu79', 'linz'],
      lab: 'membership',
    },
  ],
};
