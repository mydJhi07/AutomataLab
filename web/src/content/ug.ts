import type { Lesson } from './foundations';
export const ug: Lesson[] = [
  {
    title: ['Pengantar grammar Type 0', 'Introducing Type 0 grammars'],
    question: ['Mengapa grammar Type 0 berguna?', 'Why use Type 0 grammars?'],
    definition: [
      'Aturan yang dapat memperluas dan menyusutkan string mampu merepresentasikan komputasi umum. Bahasa grammar terdiri dari hasil terminal yang mempunyai sedikitnya satu derivasi berhingga dari S.',
      "Expanding and contracting rewrites can represent general computations. A grammar's language contains terminal results reachable by at least one finite derivation from S.",
    ],
    example: [
      'S ⇒ AB ⇒ A ⇒ a menggunakan AB → A untuk menyusutkan bentuk sementara. Panjang target satu tidak membatasi semua bentuk antara menjadi satu.',
      'S ⇒ AB ⇒ A ⇒ a uses AB → A to shorten an intermediate form. A target of length one need not have intermediates of length at most one.',
    ],
    check: [
      'Apakah setiap cabang harus menghasilkan terminal?',
      'Must every branch reach terminals?',
    ],
    answer: [
      'Satu derivasi terminal berhingga cukup untuk membuktikan keanggotaan.',
      'One finite terminal derivation proves membership.',
    ],
  },
  {
    title: ['Definisi matematis', 'Mathematical definition'],
    question: ['Apa domain sisi kiri produksi?', "What is the domain of a production's left side?"],
    definition: [
      'Untuk Γ = V ∪ Σ, bentuk u → v mewajibkan u ∈ Γ*VΓ* dan v ∈ Γ*. Jadi u mengandung setidaknya satu nonterminal. ε boleh berada di sisi kanan.',
      'For Γ = V ∪ Σ, a rule u → v requires u ∈ Γ*VΓ* and v ∈ Γ*. Thus u contains at least one nonterminal. The right side may be ε.',
    ],
    example: [
      'Jika V = {A}, Σ = {a,b}, produksi abA → ε sah. Produksi ab → A melanggar syarat karena ab hanya terminal.',
      'With V = {A} and Σ = {a,b}, abA → ε is legal. The rule ab → A fails because ab contains only terminals.',
    ],
    check: ['Bolehkah ε → A?', 'Is ε → A allowed?'],
    answer: [
      'Tidak. String kosong tidak mengandung nonterminal.',
      'No. The empty string contains no nonterminal.',
    ],
  },
  {
    title: ['Aturan produksi', 'Production rules'],
    question: ['Apa yang menentukan produksi berlaku?', 'What makes a production applicable?'],
    definition: [
      'Sisi kiri harus cocok secara utuh pada posisi berurutan. Uji kecocokan dilakukan terhadap bentuk sentensial saat ini. Aturan yang tersedia dapat berubah sesudah satu substitusi.',
      'The entire left side must match at consecutive positions. Applicability is evaluated on the current sentential form. One substitution may change which rules apply.',
    ],
    example: [
      'Dengan aA → b dan A → a, bentuk aaA bisa menjadi ab melalui aturan pertama atau aaa melalui aturan kedua. Keduanya legal dan berbeda.',
      'With aA → b and A → a, aaA can become ab using the first rule or aaa using the second. Both steps are legal and distinct.',
    ],
    check: [
      'Apakah ketersediaan aturan memaksa pengguna memilihnya?',
      'Must a particular available rule be chosen?',
    ],
    answer: [
      'Tidak. Derivasi dapat memilih salah satu occurrence dan aturan yang cocok.',
      'No. A derivation may choose any matching occurrence and rule.',
    ],
  },
  {
    title: ['Penulisan ulang string', 'String rewriting'],
    question: [
      'Bagaimana menulis ulang tepat satu occurrence?',
      'How do we rewrite exactly one occurrence?',
    ],
    definition: [
      'Untuk bentuk xuy, penerapan u → v menghasilkan xvy. x atau y dapat kosong. Catatan posisi membuat jejak dapat diperiksa ulang meski substring yang sama muncul beberapa kali.',
      'On xuy, applying u → v yields xvy. Either x or y can be empty. Recording the position makes a trace reproducible even when the same substring occurs repeatedly.',
    ],
    example: [
      'Pada AAA dengan AA → b, occurrence pertama menghasilkan bA dan occurrence kedua menghasilkan Ab. Kedua occurrence saling tumpang tindih tetapi masing-masing sah sebagai pilihan tunggal.',
      'On AAA with AA → b, the first occurrence gives bA and the second gives Ab. The occurrences overlap, but either is valid as a single choice.',
    ],
    check: [
      'Apakah satu langkah dapat memakai keduanya sekaligus?',
      'Can one step use both occurrences?',
    ],
    answer: [
      'Tidak pada relasi derivasi satu-langkah yang dipakai di sini.',
      'Not in the one-step derivation relation used here.',
    ],
  },
  {
    title: ['Kontraksi dan ekspansi', 'Contraction and expansion'],
    question: [
      'Kapan penghapusan membawa ke string kosong?',
      'When can deletion produce the empty string?',
    ],
    definition: [
      'Produksi kontraksi memiliki sisi kanan lebih pendek. Penghapusan u → ε hanya menghapus occurrence u. Simbol di sekitarnya tetap ada. Produksi ekspansi dapat menciptakan penanda yang kelak dihapus lagi.',
      'A contracting rule shortens its left side. Deletion u → ε removes only the selected occurrence. Surrounding symbols remain. An expanding rule may introduce markers that are subsequently erased.',
    ],
    example: [
      'S ⇒ aABb ⇒ ab lewat S → aABb lalu AB → ε. Walau produksi kedua menghapus semua penanda, a dan b bertahan sebagai konteks luar.',
      'S ⇒ aABb ⇒ ab uses S → aABb followed by AB → ε. The deletion removes both markers but preserves the outside a and b.',
    ],
    check: [
      'Apakah ε otomatis anggota bahasa karena ada AB → ε?',
      'Does AB → ε automatically place ε in the language?',
    ],
    answer: [
      'Tidak. Harus ada derivasi dari S yang berakhir pada ε.',
      'No. A derivation from S must actually reach ε.',
    ],
  },
  {
    title: ['Perbandingan empat tipe', 'Comparing the four types'],
    question: [
      'Bagaimana membandingkan empat tipe grammar?',
      'How do the four grammar types compare?',
    ],
    definition: [
      'Periksa semua aturan bersama. Bentuk regular membatasi posisi nonterminal kanan atau kiri. CFG membatasi sisi kiri. Bentuk Type 1 non-contracting membatasi panjang dengan pengecualian ε. Type 0 hanya mempertahankan syarat dasar sisi kiri.',
      'Inspect all rules together. Regular form restricts nonterminal position consistently. CFG form restricts the left side. Noncontracting Type 1 restricts length with an ε exception. Type 0 retains the basic left-side requirement.',
    ],
    example: [
      'Aturan AB → A menolak klasifikasi CFG dan non-contracting. Jika grammar juga mempunyai S → AB dan A → a, bahasa yang dihasilkan hanyalah {a}, tetap regular.',
      'AB → A violates both CFG and noncontracting syntax. Adding S → AB and A → a gives a grammar whose entire language is {a}, which is regular.',
    ],
    check: [
      'Dari satu aturan kontraksi dapatkah disimpulkan bahasa tidak decidable?',
      'Does one contracting rule imply an undecidable language?',
    ],
    answer: [
      'Tidak. Bentuk aturan dan sifat bahasa adalah pertanyaan berbeda.',
      'No. Rule shape and language properties answer different questions.',
    ],
  },
  {
    title: ['Bahasa recursively enumerable', 'Recursively enumerable languages'],
    question: ['Mengapa disebut recursively enumerable?', 'Why the name recursively enumerable?'],
    definition: [
      'Enumerator dapat mencetak anggota bahasa satu demi satu. Semua anggota akhirnya muncul; duplikat dan jeda tidak mengubah himpunan hasil. Pada bahasa berhingga enumerator boleh berhenti atau akhirnya tidak mencetak lagi.',
      'An enumerator prints language members over time. Every member eventually appears; duplicates and delays do not alter the output set. For a finite language it may stop or eventually print nothing further.',
    ],
    example: [
      'Untuk membuat recognizer dari enumerator, simpan target w. Jalankan enumerator dan bandingkan tiap keluaran dengan w. Terima begitu cocok. Jika w tidak pernah dicetak, prosedur dapat berjalan terus.',
      'To build a recognizer from an enumerator, retain target w. Run the enumerator and compare each output with w. Accept on a match. If w never appears, the procedure may continue forever.',
    ],
    check: [
      'Apakah menunggu seribu keluaran membuktikan w bukan anggota?',
      'Does waiting for a thousand outputs prove nonmembership?',
    ],
    answer: ['Tidak. Cetakan w dapat muncul setelahnya.', 'No. The enumerator may print w later.'],
  },
  {
    title: ['Kesetaraan dengan mesin Turing', 'Equivalence with Turing machines'],
    question: [
      'Bagaimana mesin meniru derivasi grammar?',
      'How can a machine simulate grammar derivations?',
    ],
    definition: [
      'Enumerasikan bentuk terjangkau per kedalaman. Pada setiap bentuk, periksa semua aturan dan semua posisi. Karena ada berhingga aturan dan posisi, setiap simpul memiliki berhingga anak. Mesin Turing dapat merepresentasikan antrean ini pada pita.',
      'Enumerate reachable forms by increasing depth. For each form examine every production and position. Finitely many rules and positions give each node finitely many children. A Turing machine can encode this queue on tape.',
    ],
    example: [
      'Dengan aturan S → S dan S → a, traversal yang selalu memilih aturan pertama tidak pernah selesai. Traversal adil memeriksa kedua anak pada kedalaman satu dan segera menemukan a.',
      'With S → S and S → a, always taking the first rule never finishes. A fair traversal examines both children at depth one and immediately finds a.',
    ],
    check: ['Mengapa arah sebaliknya juga mungkin?', 'Why is the converse possible?'],
    answer: [
      'Grammar Type 0 dapat mengodekan konfigurasi TM dan meniru setiap transisi dengan penulisan ulang lokal.',
      'A Type 0 grammar can encode TM configurations and simulate individual transitions by local rewrites.',
    ],
  },
  {
    title: ['Pengenalan dan batasnya', 'Recognition and its limits'],
    question: [
      'Mengapa recognizer belum tentu decider?',
      'Why need a recognizer not be a decider?',
    ],
    definition: [
      'Recognizer menerima setiap anggota dalam waktu berhingga. Pada nonanggota ia dapat berhenti menolak atau berjalan terus. Decider menjawab kedua kasus dalam waktu berhingga. Perbedaannya menentukan apakah pencarian dapat dipakai sebagai keputusan total.',
      'A recognizer accepts each member in finite time. On a nonmember it may halt and reject or run forever. A decider answers both cases in finite time. This distinction determines whether search gives a total decision procedure.',
    ],
    example: [
      'Jalankan BFS untuk target b pada grammar S → aS. Bentuk S, aS, aaS, dan seterusnya semuanya berbeda. Pencarian dapat tumbuh tanpa menemukan terminal maupun kehabisan frontier.',
      'Run BFS for b with S → aS. The forms S, aS, aaS and so on are all distinct. Search can grow forever without reaching a terminal string or exhausting its frontier.',
    ],
    check: [
      'Apakah bahasa contoh ini sendiri undecidable?',
      'Is this example language itself undecidable?',
    ],
    answer: [
      'Tidak. Bahasanya kosong dan decidable. Yang gagal berhenti adalah strategi pencarian tersebut.',
      'No. Its language is empty and decidable. The search strategy is what fails to halt.',
    ],
  },
  {
    title: ['Latihan pembuktian', 'Proof exercise'],
    question: [
      'Bagaimana menguji bukti kesetaraan grammar dan recognizer?',
      'How can we check a grammar–recognizer equivalence proof?',
    ],
    definition: [
      'Buktikan dua arah. Soundness meminta setiap keluaran atau penerimaan sesuai dengan konstruksi asal. Completeness meminta setiap anggota bahasa asal akhirnya dapat dihasilkan atau diterima. Jadwal eksplorasi adil sering menjadi bagian penting arah kedua.',
      'Prove two directions. Soundness requires every output or acceptance to be justified by the original construction. Completeness requires every original member eventually to be generated or accepted. Fair exploration is often essential to the second direction.',
    ],
    example: [
      'Pada BFS derivasi, setiap anak dibuat dengan satu aturan sah, jadi terminal yang ditemukan benar-benar terderivasi. Sebaliknya, derivasi target panjang d berada pada kedalaman d dan akhirnya diperiksa karena tiap lapisan berhingga.',
      'In derivation BFS each child uses one legal rule, so every terminal found is derivable. Conversely, a target derivation of length d lies at depth d and is eventually examined because each layer is finite.',
    ],
    check: [
      'Bagian mana gagal bila kedalaman dibatasi 12?',
      'Which direction fails with depth capped at 12?',
    ],
    answer: [
      'Kelengkapan untuk derivasi yang baru muncul setelah kedalaman 12. Target yang memang ditemukan tetap memiliki saksi sah.',
      'Completeness for derivations first appearing beyond depth 12. Found targets still have legal witnesses.',
    ],
  },
];
