import type { Lesson } from './foundations';
export const csg: Lesson[] = [
  {
    title: ['Pengantar CSG', 'Introduction to CSG'],
    question: [
      'Mengapa tiga blok sama panjang memerlukan koordinasi?',
      'Why do three equal blocks require coordination?',
    ],
    definition: [
      'Dalam bahasa L = {aⁿbⁿcⁿ : n ≥ 1}, urutan blok dan kesamaan tiga hitungan wajib terpenuhi. Grammar context-sensitive dapat menyimpan kewajiban melalui nonterminal yang diurutkan dan diubah menjadi terminal dalam tahapan berbeda.',
      'In L = {aⁿbⁿcⁿ : n ≥ 1}, both block order and equality of three counts matter. A context-sensitive grammar can record obligations using nonterminals that are reordered and terminalized in separate stages.',
    ],
    example: [
      'Pada aaBBCC, dua a sudah final. Dua B dan dua C mencatat dua b dan dua c yang harus dibuat. Mengubah penanda paling kiri dahulu menghindari terminalisasi di tengah kelompok yang belum tertata.',
      'In aaBBCC the two a symbols are final. Two B and two C markers record the required b and c symbols. Rewriting the leftmost eligible marker avoids terminalizing a block before it is ordered.',
    ],
    check: ['Apakah abccba termasuk L?', 'Does abccba belong to L?'],
    answer: [
      'Tidak. Frekuensi saja sesuai, tetapi urutan blok salah.',
      'No. Frequencies match but block order fails.',
    ],
  },
  {
    title: ['Definisi formal CSG', 'Formal definition of CSG'],
    question: [
      'Bagaimana menyatakan konteks yang wajib dipertahankan?',
      'How is preserved context specified?',
    ],
    definition: [
      'Untuk nonterminal A, konteks α dan β adalah string terminal atau nonterminal, termasuk string kosong. Aturan kontekstual berbentuk αAβ → αγβ dengan γ tidak kosong. Kedua konteks disalin persis; hanya bagian yang diwakili A berubah.',
      'For a nonterminal A, contexts α and β are strings of terminals or nonterminals and may be empty. A contextual rule has form αAβ → αγβ with nonempty γ. Both contexts are copied exactly, while the portion represented by A changes.',
    ],
    example: [
      'Dalam aBb → aXYb, ambil α=a, β=b dan γ=XY. Panjang naik dari tiga ke empat. Dari xaBby diperoleh xaXYby karena x dan y berada di luar occurrence yang diganti.',
      'For aBb → aXYb take α=a, β=b and γ=XY. Length grows from three to four. The form xaBby becomes xaXYby because x and y lie outside the selected occurrence.',
    ],
    check: [
      'Dapatkah γ kosong dalam aturan biasa?',
      'May γ be empty in an ordinary contextual rule?',
    ],
    answer: [
      'Tidak. Konvensi terpisah mengizinkan S → ε bila S tidak muncul di sisi kanan produksi.',
      "No. A separate convention permits S → ε when S never occurs on a production's right side.",
    ],
  },
  {
    title: ['Aturan berkonteks', 'Context-dependent rules'],
    question: [
      'Apa akibatnya jika hanya salah satu tetangga cocok?',
      'What if just one neighbor matches?',
    ],
    definition: [
      'Aturan hanya dapat dipakai jika seluruh sisi kiri cocok sebagai substring berurutan. Kesamaan simbol di tempat yang berjauhan tidak memenuhi syarat. Jika ada beberapa kecocokan, satu langkah derivasi memilih tepat satu.',
      'A rule applies only when its entire left side matches one contiguous substring. Matching symbols at distant positions do not suffice. With multiple matches, a single derivation step selects exactly one occurrence.',
    ],
    example: [
      'Ambil aB → ab. Pada BaB, B pertama tidak memiliki a di kiri. B terakhir memenuhi syarat, sehingga BaB ⇒ Bab. Tidak ada langkah langsung ke bab memakai satu penerapan aturan tersebut.',
      'Take aB → ab on BaB. The first B has no a to its left. The last B qualifies, giving BaB ⇒ Bab. A single application cannot yield bab.',
    ],
    check: ['Di mana aB cocok dalam aBaB?', 'Where does aB match in aBaB?'],
    answer: [
      'Mulai posisi 1 dan 3. Mengganti di posisi 3 menghasilkan aBab.',
      'At positions 1 and 3. Rewriting the occurrence starting at 3 gives aBab.',
    ],
  },
  {
    title: ['Grammar non-contracting', 'Noncontracting grammars'],
    question: [
      'Apakah setiap aturan yang menjaga panjang menulis ulang satu nonterminal saja?',
      'Does every length-preserving rule rewrite just one nonterminal?',
    ],
    definition: [
      'Bentuk non-contracting memakai u → v dengan sedikitnya satu nonterminal di u dan panjang v sekurangnya panjang u. Kelas bahasanya sama dengan kelas grammar kontekstual dengan konvensi ε yang setara. Pernyataan ini menyangkut kelas bahasa, bukan kesamaan sintaks setiap aturan.',
      'Noncontracting rules u → v require a nonterminal in u and a right side at least as long as u. Their languages coincide with those of contextual grammars under matching ε conventions. This is a language-class equivalence, not a syntactic identity rule by rule.',
    ],
    example: [
      'CB → BC memindahkan dua penanda dengan panjang tetap dua. Aturan ini sah dalam bentuk non-contracting. Sebaliknya AB → A menyusut dari dua menjadi satu dan gagal pada uji panjang.',
      'CB → BC swaps markers while preserving length two and is noncontracting. In contrast, AB → A shrinks from two symbols to one and fails the length test.',
    ],
    check: [
      'Bila semua aturan biasa non-contracting, dapatkah panjang 8 turun ke 5?',
      'Can length eight fall to five using only ordinary noncontracting rules?',
    ],
    answer: [
      'Tidak. Setiap langkah mempertahankan atau menambah panjang.',
      'No. Every step preserves or increases length.',
    ],
  },
  {
    title: ['Perbandingan grammar', 'Comparing grammar families'],
    question: [
      'Apa yang sebenarnya diuji oleh klasifikasi sintaks?',
      'What does syntactic classification actually test?',
    ],
    definition: [
      'Bentuk regular membatasi posisi nonterminal di sisi kanan secara konsisten. CFG meminta satu nonterminal di kiri. Bentuk non-contracting mengizinkan sisi kiri majemuk dan melarang penyusutan biasa. Untuk menggolongkan grammar, uji seluruh produksi bersama-sama.',
      'Regular form consistently restricts the position of right-side nonterminals. A CFG requires a single left-side nonterminal. Noncontracting form allows compound left sides while prohibiting ordinary shrinkage. Classification examines all productions together.',
    ],
    example: [
      'S → aSb dan S → ab membentuk CFG untuk {aⁿbⁿ : n ≥ 1}. Aturan pertama memiliki nonterminal di antara dua terminal, sehingga gagal uji regular linear. Setiap langkah pada grammar ini juga non-contracting.',
      'S → aSb and S → ab form a CFG for {aⁿbⁿ : n ≥ 1}. The first right side sandwiches a nonterminal between terminals, failing the linear regular form. Every production here also preserves or increases length.',
    ],
    check: [
      'Apakah grammar untuk bahasa regular harus ditulis dalam bentuk regular?',
      'Must a grammar for a regular language have regular form?',
    ],
    answer: [
      'Tidak. Grammar lebih umum juga dapat menghasilkan bahasa yang sama.',
      'No. More general grammatical forms may generate the same language.',
    ],
  },
  {
    title: ['Derivasi string', 'Deriving a string'],
    question: [
      'Bagaimana memeriksa derivasi aabbcc tanpa menebak?',
      'How can we check the derivation of aabbcc?',
    ],
    definition: [
      'Gunakan S → aSBC atau aBC, CB → BC, aB → ab, bB → bb, bC → bc, dan cC → cc. Pisahkan ekspansi jumlah penanda, penataan kelompok, dan produksi terminal. Pada setiap langkah hanya occurrence yang cocok berubah.',
      'Use S → aSBC or aBC, CB → BC, aB → ab, bB → bb, bC → bc and cC → cc. Separate marker generation, grouping and terminal production. Each step changes one matching occurrence.',
    ],
    example: [
      'S ⇒ aSBC ⇒ aaBCBC ⇒ aaBBCC ⇒ aabBCC ⇒ aabbCC ⇒ aabbcC ⇒ aabbcc. Langkah ketiga menukar CB, sedangkan dua langkah terakhir memerlukan tetangga b kemudian c.',
      'S ⇒ aSBC ⇒ aaBCBC ⇒ aaBBCC ⇒ aabBCC ⇒ aabbCC ⇒ aabbcC ⇒ aabbcc. The third step swaps CB. The final two require a preceding b and then a preceding c.',
    ],
    check: ['Mengapa aaBBCC ⇒ aabbCC bukan satu langkah?', 'Why is aaBBCC ⇒ aabbCC not one step?'],
    answer: [
      'Dua B menjadi b. Dalam daftar aturan ini keduanya diterminalisasi secara terpisah.',
      'Two B markers become b. These productions terminalize the markers separately.',
    ],
  },
  {
    title: ['Bahasa tiga blok', 'The three-block language'],
    question: [
      'Bagaimana memastikan setiap blok benar-benar seimbang?',
      'How can all three block sizes be kept equal?',
    ],
    definition: [
      'Setiap ekspansi S yang menambah satu a juga menyisihkan satu B dan satu C. Setelah S hilang, permutasi penanda tidak mengubah hitungan. Terminalisasi mengganti masing-masing B atau C dengan tepat satu terminal yang sesuai.',
      'Each expansion that emits an a also reserves one B and one C. Once S disappears, permuting markers preserves their counts. Terminalization replaces each marker with exactly one corresponding terminal.',
    ],
    example: [
      'Sesudah dua ekspansi rekursif dan satu ekspansi dasar, bentuknya aaaBCBCBC. Dengan menerapkan CB → BC berulang, hasilnya aaaBBBCCC. Enam terminalisasi berturut-turut menghasilkan aaabbbccc.',
      'After two recursive expansions and one base expansion the form is aaaBCBCBC. Repeated swaps CB → BC produce aaaBBBCCC. Six terminalization steps then yield aaabbbccc.',
    ],
    check: ['Apakah ε dihasilkan oleh grammar ini?', 'Does this grammar generate ε?'],
    answer: [
      'Tidak. Langkah dasar menghasilkan satu a, satu B dan satu C. Nilai terkecil n adalah 1.',
      'No. The base step generates one a, one B and one C. The smallest n is 1.',
    ],
  },
  {
    title: ['Linear bounded automaton', 'Linear bounded automata'],
    question: [
      'Apa arti ruang linear untuk sebuah mesin pita?',
      'What does linear space mean for a tape machine?',
    ],
    definition: [
      'LBA membatasi jumlah sel kerja oleh fungsi linear panjang input. Pada konvensi penanda ujung, head tetap di wilayah yang diapit dua batas. Alfabet kerja dapat memuat penanda baru sehingga informasi disimpan dengan menulis ulang sel yang sudah ada.',
      'An LBA bounds its work cells by a linear function of input length. With end markers, the head stays within a delimited region. Its work alphabet may include markers, allowing information to be stored by reusing existing cells.',
    ],
    example: [
      'Pada input aabbcc, pita demo memiliki enam sel data serta dua penanda batas. Ketika sebuah a diganti X, jumlah sel tidak berubah. Memindai kembali dari ujung kanan menambah waktu tetapi tidak menambah ruang.',
      'On aabbcc the demo has six data cells and two boundary markers. Replacing an a by X does not change that count. Scanning back from the right end costs time without requiring more space.',
    ],
    check: ['Apakah waktu juga pasti linear?', 'Must runtime also be linear?'],
    answer: [
      'Tidak. Banyak lintasan bolak-balik dapat memakai sel yang sama berulang kali.',
      'No. Repeated sweeps can revisit the same cells many times.',
    ],
  },
  {
    title: ['Komponen dan mekanisme LBA', 'LBA components and operation'],
    question: [
      'Bagaimana membedakan bagian yang telah dipasangkan?',
      'How does the machine remember matched symbols?',
    ],
    definition: [
      'Kontrol hingga menyimpan fase: periksa urutan blok, pilih a, cari b, cari c, lalu kembali. Pita menyimpan kemajuan melalui X, Y dan Z. Head menunjukkan satu-satunya sel yang sedang dibaca. Tabel transisi menentukan tulisan, state tujuan, dan arah gerak.',
      'Finite control tracks the phase: check block order, choose an a, find a b, find a c, then return. Tape markers X, Y and Z store progress. The head identifies the cell being read. The transition table specifies the write, next state and direction.',
    ],
    example: [
      'Pada aba, fase b telah dimulai saat b dibaca. Menemukan a lagi melanggar urutan dan menuju reject. Pemeriksaan awal ini mencegah algoritma menerima permutasi salah yang kebetulan mempunyai jumlah simbol seimbang.',
      'On aba the b phase begins upon reading b. A later a violates the order and leads to rejection. This initial pass prevents a wrongly ordered permutation with balanced counts from being accepted.',
    ],
    check: ['Apa beda state findB dan simbol Y?', 'How do state findB and symbol Y differ?'],
    answer: [
      'findB adalah tugas kontrol saat ini. Y adalah catatan pada sebuah sel bahwa b itu sudah dipakai.',
      'findB represents the current control task. Y records in a cell that its b has been matched.',
    ],
  },
  {
    title: ['Pengenalan dengan LBA', 'LBA recognition'],
    question: [
      'Kapan pengenal tiga blok boleh menerima?',
      'When may the three-block recognizer accept?',
    ],
    definition: [
      'Setelah pemeriksaan urutan, satu putaran harus menemukan a, b, c yang belum ditandai. Bila pencarian pasangan gagal, mesin menolak. Saat semua a telah ditandai, pemindaian akhir memeriksa bahwa seluruh b dan c juga sudah ditandai.',
      'After the order check, each round must find an unmarked a, b and c. Failure to find a partner rejects the input. Once no a remains, a final sweep checks that all b and c symbols have also been marked.',
    ],
    example: [
      'Pada aabcc, putaran pertama menghasilkan XaYZc. Pada putaran kedua a tersisa berubah menjadi X, tetapi pencarian b menemukan bagian c tanpa menemukan b baru. Mesin menolak meski jumlah a dan c sama.',
      'On aabcc the first round gives XaYZc. In the second round the remaining a becomes X, but the search for b reaches the c block without finding another b. The machine rejects despite equal a and c counts.',
    ],
    check: ['Apa hasil untuk abcc?', 'What happens on abcc?'],
    answer: [
      'Sesudah satu putaran masih ada c yang tidak ditandai. Pemeriksaan akhir menolak.',
      'After one round an unmarked c remains. The final sweep rejects.',
    ],
  },
  {
    title: ['Aplikasi dan batasan CSG', 'Applications and limitations of CSG'],
    question: [
      'Mengapa ada decider untuk setiap bahasa context-sensitive?',
      'Why does every context-sensitive language have a decider?',
    ],
    definition: [
      'Untuk input tetap, sebuah LBA memiliki berhingga konfigurasi. Jika head memiliki m pilihan posisi, ada q state dan g simbol pita, batas kasar konfigurasi adalah q·m·gᵐ. Penerimaan nondeterministik adalah keterjangkauan konfigurasi accept.',
      'For fixed input an LBA has finitely many configurations. With m head positions, q states and g tape symbols, a coarse bound is q·m·gᵐ. Nondeterministic acceptance becomes reachability of an accepting configuration.',
    ],
    example: [
      'Bayangkan cabang pertama kembali ke konfigurasi awal dan cabang kedua menuju accept. Penelusuran graf dengan visited mengabaikan kunjungan berulang dan tetap memeriksa cabang kedua. Menjalankan cabang pertama saja akan gagal menjawab.',
      'Suppose one branch returns to the initial configuration while a second leads to acceptance. A graph search with a visited set skips repeated visits and still examines the second branch. Following the first branch alone would miss the answer.',
    ],
    check: [
      'Apakah penelusuran ini membuktikan semua NLBA setara DLBA dalam ruang linear?',
      'Does this search establish NLBA–DLBA equivalence in linear space?',
    ],
    answer: [
      'Tidak. Memori untuk menyimpan graf atau visited dapat melebihi batas ruang linear.',
      'No. Storing the graph or visited set may exceed linear space.',
    ],
  },
  {
    title: ['Latihan integrasi CSG', 'CSG synthesis exercise'],
    question: [
      'Bagaimana menyusun argumen kebenaran untuk LBA demo?',
      'How can we prove the demo LBA correct?',
    ],
    definition: [
      'Pisahkan bahasa input, invariant putaran, penerimaan, dan terminasi. Sebelum putaran k+1 yang selesai, tepat k simbol dari masing-masing blok telah ditandai. Setiap putaran sukses mengurangi jumlah a yang belum dipasangkan sebanyak satu.',
      'Separate input format, a round invariant, acceptance and termination. Before round k+1, after k completed rounds, exactly k symbols in each block have been marked. Each successful round reduces the number of unmatched a symbols by one.',
    ],
    example: [
      'Pada aaabbbccc, setelah dua putaran bentuk sel data adalah XXaYYbZZc. Putaran ketiga menghasilkan XXXYYYZZZ. Pemindaian akhir menemukan hanya penanda, sehingga menerima. Setiap pemindaian terbatas oleh batas pita.',
      'On aaabbbccc, after two rounds the data cells read XXaYYbZZc. The third produces XXXYYYZZZ. A final scan sees only markers and accepts. Each sweep is bounded by the tape delimiters.',
    ],
    check: [
      'Bagaimana membuktikan penolakan jika blok c lebih panjang?',
      'How do we prove rejection when the c block is too long?',
    ],
    answer: [
      'Sesudah a habis, sedikitnya satu c asli tertinggal dan melanggar syarat pemindaian akhir.',
      'When the a block is exhausted at least one original c remains, violating the final scan condition.',
    ],
  },
];
