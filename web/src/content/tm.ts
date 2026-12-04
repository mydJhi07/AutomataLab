import type { Lesson } from './foundations';
export const tm: Lesson[] = [
  {
    title: ['Mesin Turing', 'The Turing machine'],
    question: [
      'Apa operasi paling kecil yang dilakukan mesin Turing?',
      "What is a Turing machine's smallest operation?",
    ],
    definition: [
      'Mesin mengamati satu simbol pada head dan state kontrol. Aturan memilih satu simbol tulis, state tujuan dan gerak. Pengulangan operasi lokal ini membentuk algoritma atas string.',
      'The head observes one symbol and the control holds one state. A rule chooses a write symbol, next state and motion. Repeating these local operations implements an algorithm on strings.',
    ],
    example: [
      'Pada sel berisi 1, aturan (q,1) → (p,0,R) menulis 0, bergerak satu sel kanan, dan memasuki p. Sel lain tetap.',
      'On a 1, (q,1) → (p,0,R) writes 0, moves right once and enters p. All other cells remain unchanged.',
    ],
    check: [
      'Apakah mesin membaca seluruh input sekaligus?',
      'Does it read the whole input at once?',
    ],
    answer: [
      'Satu transisi membaca hanya sel yang ditunjuk head.',
      'One transition reads only the cell under the head.',
    ],
  },
  {
    title: ['Arti model bagi ilmu komputer', 'Why the model matters'],
    question: [
      'Mengapa model sederhana mewakili algoritma umum?',
      'Why can a simple machine model general algorithms?',
    ],
    definition: [
      'Tesis Church–Turing menghubungkan komputasi efektif dengan komputasi oleh mesin Turing. Tesis ini berbeda dari teorema kesetaraan formal dua model yang keduanya telah didefinisikan secara matematis.',
      'The Church–Turing thesis connects effective computation with Turing computation. It differs from a formal equivalence theorem between two mathematically defined models.',
    ],
    example: [
      'Untuk meniru dua pita, pita tunggal dapat menyimpan dua deret simbol dengan tanda posisi head. Pemindaian bolak-balik meniru satu langkah asli. Hasilnya sama walau biayanya berubah.',
      'To simulate two tapes, a single tape can encode two symbol sequences and mark each head. Sweeps simulate one original step. The result is preserved although the cost changes.',
    ],
    check: [
      'Apakah kesetaraan komputabilitas menjamin kecepatan sama?',
      'Does computability equivalence guarantee equal speed?',
    ],
    answer: [
      'Tidak. Menyelesaikan fungsi yang sama dan memakai sumber daya yang sama adalah klaim berbeda.',
      'No. Computing the same function and using the same resources are distinct claims.',
    ],
  },
  {
    title: ['Pita, head, state, dan alfabet', 'Tape, head, state, and alphabets'],
    question: [
      'Apa yang perlu disimpan untuk melanjutkan simulasi?',
      'What must be saved to resume a simulation?',
    ],
    definition: [
      'Konfigurasi memuat isi pita, posisi head, dan state. Pita awal berisi input dan blank di lokasi lain. Alfabet kerja dapat memuat penanda selain simbol input.',
      'A configuration consists of tape contents, head position and state. The initial tape holds the input and blanks elsewhere. The work alphabet may also contain markers absent from the input alphabet.',
    ],
    example: [
      'Untuk input 10 dengan head pada 0, memindahkan head ke 1 membuat simbol yang dibaca berubah dari 1 ke 0 meski isi pita tetap.',
      'For input 10 with the head at position 0, moving to position 1 changes the scanned symbol from 1 to 0 even when the tape is unchanged.',
    ],
    check: ['Mengapa state saja tidak cukup?', 'Why is the state alone insufficient?'],
    answer: [
      'Dua konfigurasi dengan state sama dapat membaca simbol berbeda dan memilih transisi berbeda.',
      'Configurations sharing a state may scan different symbols and take different transitions.',
    ],
  },
  {
    title: ['Definisi tujuh komponen', 'The seven-tuple'],
    question: [
      'Bagaimana membaca tujuh komponen formal?',
      'How do the seven formal components fit together?',
    ],
    definition: [
      'M = (Q, Σ, Γ, δ, q₀, qaccept, qreject). Q adalah himpunan state berhingga, Σ alfabet input, Γ alfabet pita yang memuat Σ dan blank, δ fungsi transisi. Tiga state terakhir berperan sebagai awal dan dua terminal berbeda.',
      'M = (Q, Σ, Γ, δ, q₀, qaccept, qreject). Q is a finite state set, Σ the input alphabet, Γ a tape alphabet containing Σ and blank, and δ the transition function. The final three components designate the initial and distinct halting states.',
    ],
    example: [
      'Pada mesin pembalik bit, Σ = {0,1}, Γ = {0,1,□}. Blank dapat dibaca setelah bit terakhir. Jika blank hilang dari Γ, definisi transisi akhir tidak konsisten.',
      'For bit replacement, Σ = {0,1} and Γ = {0,1,□}. Blank can be scanned after the last bit. Removing blank from Γ would make the final transition inconsistent.',
    ],
    check: ['Apakah qaccept perlu aturan keluar?', 'Does qaccept need outgoing rules?'],
    answer: [
      'Tidak. Pada konvensi ini memasuki qaccept menghentikan run.',
      'No. Under this convention entering qaccept halts the run.',
    ],
  },
  {
    title: ['Fungsi transisi', 'The transition function'],
    question: [
      'Apa arti δ sebagai fungsi parsial?',
      'What does a partial transition function mean?',
    ],
    definition: [
      'Untuk tiap pasangan state nonterminal dan simbol baca, δ memberi paling banyak satu hasil deterministik. Simulator melabeli pasangan tanpa aturan sebagai undefined transition. Gerakan S membiarkan head tetap di tempat.',
      'For each nonhalting state and scanned symbol, δ specifies at most one deterministic outcome. The simulator labels missing rules as undefined transitions. A stay move S leaves the head in place.',
    ],
    example: [
      'Jika hanya δ(q,1) terdefinisi dan head membaca 0, tidak ada langkah legal. Menambahkan aturan untuk 0 memperluas domain. Menambah hasil kedua untuk 1 menimbulkan konflik.',
      'If only δ(q,1) is defined and the head reads 0, no legal step exists. Adding a rule for 0 extends the domain. A second outcome for 1 creates a conflict.',
    ],
    check: [
      'Apa efek menulis simbol lama dengan gerak S?',
      'What happens when rewriting the same symbol and staying?',
    ],
    answer: [
      'Pita dan head tetap; state masih dapat berubah.',
      'Tape and head stay unchanged; the state can still change.',
    ],
  },
  {
    title: ['Tabel dan diagram state', 'Tables and state diagrams'],
    question: [
      'Bagaimana menerjemahkan tabel menjadi panah?',
      'How does a table row become a diagram edge?',
    ],
    definition: [
      'Baris (q,a,p,b,D) menghubungkan q ke p, berlabel baca a, tulis b, gerak D. Beberapa label dapat menghubungkan pasangan state sama. Determinisme diuji pada pasangan sumber dan simbol baca.',
      'A row (q,a,p,b,D) connects q to p with a label for reading a, writing b and moving D. Several labels may connect the same two states. Determinism depends on the source state and scanned symbol.',
    ],
    example: [
      'q0 1 q0 0 R adalah loop pada q0 yang mengubah 1 menjadi 0. q0 □ accept □ S meninggalkan q0 dan berhenti. Loop pada gambar tidak berarti semua input berjalan selamanya.',
      'The row q0 1 q0 0 R is a self-loop changing 1 to 0. The row q0 □ accept □ S leaves q0 and halts. A diagram self-loop does not imply every input runs forever.',
    ],
    check: [
      'Mengapa loop pertama berakhir untuk input 111?',
      'Why does the first loop end on 111?',
    ],
    answer: [
      'Head selalu bergerak kanan sehingga akhirnya membaca blank.',
      'The head always moves right and eventually scans blank.',
    ],
  },
  {
    title: ['Eksekusi bertahap', 'Step-by-step execution'],
    question: [
      'Apa isi jejak eksekusi yang dapat diperiksa?',
      'What makes an execution trace checkable?',
    ],
    definition: [
      'Catat konfigurasi awal dan setiap transisi. Pada satu baris periksa simbol lama, penggantinya, posisi head baru, dan state baru. Langkah terminal tetap dihitung bila aturan itu dieksekusi.',
      'Record the initial configuration and every transition. For each row check the old symbol, replacement, new head and new state. Executing a transition into a terminal state counts as a step.',
    ],
    example: [
      'Pada 11, aturan ubah-1-ke-0 memberi 01 dengan head 1, lalu 00 dengan head 2. Transisi blank ke accept menjadi langkah ketiga. Undo memulihkan konfigurasi sebelum langkah itu.',
      'On 11 the replacement rule gives 01 with head 1, then 00 with head 2. The blank-to-accept transition is step three. Undo restores the configuration before that step.',
    ],
    check: [
      'Apakah jumlah bit yang berubah selalu sama dengan jumlah langkah?',
      'Does the number of changed bits always equal the step count?',
    ],
    answer: [
      'Tidak. Pemeriksaan blank juga memerlukan satu transisi.',
      'No. Handling the blank also takes a transition.',
    ],
  },
  {
    title: ['Pengenalan bahasa', 'Language recognition'],
    question: [
      'Bagaimana run tunggal memberi bukti keanggotaan?',
      'How does one run witness membership?',
    ],
    definition: [
      'Bahasa L(M) adalah semua string w yang membuat M menerima. Hasil transduksi di pita dapat diperiksa terpisah dari status penerimaan. Kesimpulan keanggotaan mengikuti state akhir, bukan tampilan pita saja.',
      'L(M) contains exactly the strings w that M accepts. Tape output as a transduction can be inspected separately from acceptance. Membership follows the accepting state, not tape appearance alone.',
    ],
    example: [
      'Dua mesin dapat sama-sama meninggalkan pita 000. Jika yang pertama memasuki accept dan yang kedua reject, input yang sama hanya menjadi anggota bahasa mesin pertama.',
      "Two machines may both leave 000 on tape. If the first enters accept and the second reject, the input belongs only to the first machine's language.",
    ],
    check: [
      'Apakah semua yang tidak diterima pasti berhenti menolak?',
      'Does every nonaccepted run halt and reject?',
    ],
    answer: [
      'Tidak. Pada recognizer umum, run nonanggota juga dapat tak berakhir.',
      'No. For a general recognizer a nonmember run may diverge.',
    ],
  },
  {
    title: ['Bahasa decidable', 'Decidable languages'],
    question: [
      'Apa yang diperlukan untuk membuktikan decidability?',
      'What is required to establish decidability?',
    ],
    definition: [
      'Berikan algoritma yang selalu berhenti pada setiap input dan menjawab membership dengan benar. Bukti memerlukan kebenaran hasil serta terminasi pada anggota dan nonanggota.',
      'Provide an algorithm that always halts on every input and correctly decides membership. The proof needs both correctness and termination on members and nonmembers.',
    ],
    example: [
      'Untuk bahasa semua string biner dengan jumlah 1 genap, simpan paritas dalam dua state. Pindai kanan sekali, balik state hanya pada 1, lalu putuskan saat blank. Semua input berhingga habis diperiksa.',
      'To decide even parity, store parity in two states. Scan right once, toggle only on 1 and decide on blank. Every finite input is exhausted.',
    ],
    check: [
      'Mengapa menukar dua terminal memberi decider komplemen?',
      'Why does swapping terminal outcomes decide the complement?',
    ],
    answer: [
      'Semua run semula berhenti dan setiap jawaban dibalik.',
      'Every original run halts and each answer is reversed.',
    ],
  },
  {
    title: ['Bahasa recognizable', 'Recognizable languages'],
    question: [
      'Apa arti jaminan satu sisi recognizer?',
      "What is a recognizer's one-sided guarantee?",
    ],
    definition: [
      'Semua anggota harus diterima dalam waktu berhingga. Nonanggota tidak boleh diterima, tetapi dapat ditolak atau dijalankan tanpa akhir. Keberadaan satu recognizer tidak langsung memberi prosedur keputusan.',
      'Every member must be accepted in finite time. Nonmembers must never be accepted, but may be rejected or run forever. The existence of a recognizer alone does not yield a decision procedure.',
    ],
    example: [
      'Untuk mencari bukti derivasi, enumerasikan derivasi menurut panjang. Anggota mempunyai saksi berhingga. Untuk nonanggota, emisi calon saksi dapat terus berlangsung tanpa menghasilkan kecocokan.',
      'To search for a derivation witness, enumerate derivations by length. A member has a finite witness. On nonmembers the candidate stream may continue without a match.',
    ],
    check: [
      'Apakah semua bahasa decidable recognizable?',
      'Is every decidable language recognizable?',
    ],
    answer: [
      'Ya. Decider itu sendiri memenuhi syarat recognizer.',
      'Yes. Its decider already meets the recognizer conditions.',
    ],
  },
  {
    title: ['Decider dan recognizer', 'Deciders and recognizers'],
    question: [
      'Bagaimana dua recognizer bisa menjadi satu decider?',
      'How can two recognizers yield a decider?',
    ],
    definition: [
      'Jika L dan komplemennya masing-masing recognizable, jadwalkan satu langkah kedua mesin secara bergantian. Tepat satu bahasa memuat input. Recognizer bahasa tersebut akhirnya menerima dan memberi jawaban total.',
      'If L and its complement are both recognizable, interleave one step from each machine. Exactly one language contains the input. Its recognizer eventually accepts, yielding a total decision.',
    ],
    example: [
      'Misalkan recognizer L berjalan terus pada w, sedangkan recognizer komplemen menerima setelah 17 langkahnya sendiri. Penjadwalan bergantian tetap mencapai langkah ke-17 dan memutuskan untuk menolak w.',
      'Suppose the recognizer for L diverges on w but the complement recognizer accepts on its seventeenth step. Alternating simulation still reaches that step and rejects w.',
    ],
    check: [
      'Mengapa tidak menunggu mesin pertama selesai sebelum memulai kedua?',
      'Why not finish the first simulation before starting the second?',
    ],
    answer: [
      'Mesin pertama mungkin tidak berhenti pada nonanggota.',
      'The first machine may diverge on a nonmember.',
    ],
  },
  {
    title: ['Halting Problem', 'The halting problem'],
    question: [
      'Mengapa detektor penghentian universal mustahil?',
      'Why is universal halting detection impossible?',
    ],
    definition: [
      'Andaikan H selalu benar memutuskan apakah M berhenti pada w. Bangun D yang pada input deskripsi x memanggil H(x,x), lalu berulang jika H memprediksi berhenti dan berhenti jika H memprediksi berulang.',
      'Suppose H correctly decides whether M halts on w. Construct D that on description x calls H(x,x), then loops when H predicts halting and halts when H predicts looping.',
    ],
    example: [
      'Berikan deskripsi D kepada D. Jika H meramal berhenti, D berulang; jika meramal berulang, D berhenti. Kedua prediksi bertentangan dengan konstruksi. Maka H total seperti itu tidak ada.',
      'Feed D its own description. A halting prediction causes divergence, while a divergence prediction causes halting. Both contradict the construction, so no such total H exists.',
    ],
    check: [
      'Apakah ini melarang pembuktian loop untuk mesin tertentu?',
      'Does this forbid proving loops for particular machines?',
    ],
    answer: [
      'Tidak. Konfigurasi deterministik lengkap yang sama berulang adalah satu bukti khusus yang sah.',
      'No. Recurrence of an identical complete deterministic configuration is one sound special case.',
    ],
  },
  {
    title: ['Mesin Turing universal', 'Universal Turing machines'],
    question: ['Bagaimana program menjadi data?', 'How does a program become data?'],
    definition: [
      'Universal TM menerima encoding pasangan ⟨M,w⟩. Ia menyimpan konfigurasi mesin simulasi dan mendekode aturan M untuk setiap langkah. Encoding perlu dapat diparse secara efektif dan membedakan batas simbol serta state.',
      "A universal TM receives an encoding ⟨M,w⟩. It stores a simulated configuration and decodes M's rule for each step. The encoding must be effectively parseable, including symbol and state boundaries.",
    ],
    example: [
      'Pada M pembalik bit dan w=10, mesin universal mencari aturan untuk (q0,1), memperbarui sel simulasi, lalu mencari aturan bagi 0. Ketika M masuk accept, simulasi mereproduksi hasilnya.',
      'For bit-flipping M and w=10, the universal machine finds the rule for (q0,1), updates its simulated cell and next looks up the rule for 0. When M enters accept, the simulation reproduces that outcome.',
    ],
    check: [
      'Apakah universalitas menjamin simulasi selalu berhenti?',
      'Does universality guarantee the simulation halts?',
    ],
    answer: [
      'Tidak. Simulasi setia dapat berjalan terus ketika mesin simulasi berjalan terus.',
      'No. Faithful simulation may continue forever when the simulated machine does.',
    ],
  },
  {
    title: ['Turing Test', 'The Turing Test'],
    question: ['Apa yang diamati dalam imitation game?', 'What is observed in the imitation game?'],
    definition: [
      'Penilai menggunakan pertukaran pesan untuk menarik kesimpulan tentang peserta yang tersembunyi. Pengaturan ini menilai perilaku yang tampak dalam interaksi tertentu. Bahasa, konteks, durasi dan strategi penilai memengaruhi hasil.',
      'A judge uses exchanged messages to infer something about hidden participants. This setup measures observable behavior in a particular interaction. Language, context, duration and questioning strategy affect the outcome.',
    ],
    example: [
      'Dua balasan dengan nada berbeda dapat sama-sama dibuat manusia atau mesin. Memilih balasan yang lebih santai menunjukkan strategi penilaian, tetapi satu tebakan tidak menunjukkan kemampuan umum atau kesadaran peserta.',
      'Two differently toned replies could each be produced by a human or a machine. Choosing the more casual reply reveals a judging strategy, but one guess does not establish general ability or consciousness.',
    ],
    check: [
      'Apakah skenario statis di lab merupakan pengujian langsung?',
      "Is the lab's static scenario a live test?",
    ],
    answer: [
      'Tidak. Kedua respons ditulis sebelumnya untuk menjelaskan batas inferensi dari percakapan.',
      'No. Both responses were prepared to illustrate limits on inference from conversation.',
    ],
  },
  {
    title: ['Turing Test dan mesin Turing', 'The Turing Test and Turing machines'],
    question: ['Bagaimana membedakan machine dan test?', 'How do the machine and test differ?'],
    definition: [
      'Mesin Turing adalah model formal komputasi, dengan fungsi transisi dan bahasa yang diterima. Turing Test adalah usulan pengamatan perilaku melalui interaksi. Kriteria bukti untuk kedua objek ini berbeda.',
      'A Turing machine is a formal model with a transition function and an accepted language. The Turing Test is a proposal for observing behavior through interaction. The two involve different forms of evidence.',
    ],
    example: [
      'Menelusuri δ pada 101 dapat membuktikan M menerima 101. Menilai jawaban percakapan A lebih manusiawi daripada B adalah penilaian perilaku bergantung konteks dan tidak membuktikan suatu bahasa decidable.',
      'Tracing δ on 101 can prove that M accepts 101. Judging reply A more humanlike than B is a context-dependent behavioral judgment and does not prove a language decidable.',
    ],
    check: [
      'Dapatkah tabel transisi langsung mengukur kesadaran?',
      'Can a transition table directly measure consciousness?',
    ],
    answer: [
      'Tabel tersebut mendefinisikan perubahan konfigurasi. Tidak ada ukuran kesadaran dalam definisi itu.',
      'The table defines configuration updates. No consciousness measure is part of that definition.',
    ],
  },
  {
    title: ['Latihan interpretasi jejak', 'Execution trace exercise'],
    question: [
      'Bagaimana mengaudit simpulan dari satu simulasi?',
      'How do we audit a conclusion drawn from one simulation?',
    ],
    definition: [
      'Pisahkan spesifikasi mesin, input, jejak, dan alasan penghentian pengamatan. Accept dan reject merupakan terminal formal. Batas langkah, tombol stop dan konfigurasi invalid adalah alasan lain yang perlu label berbeda.',
      'Distinguish machine specification, input, trace and reason observation stopped. Accept and reject are formal outcomes. Step limits, manual stops and invalid configurations require separate labels.',
    ],
    example: [
      'Bandingkan loop yang menetap pada satu blank dengan mesin yang bergerak kanan pada blank selamanya. Mesin pertama segera mengulang konfigurasi; pada mesin kedua posisi head terus bertambah. Detektor pengulangan hanya menyimpulkan kasus pertama.',
      'Compare a stationary blank loop with a machine moving right on blanks forever. The first immediately repeats a configuration; the second continually changes head position. A repetition detector concludes only the first case.',
    ],
    check: [
      'Bagaimana membuktikan kasus kedua sendiri?',
      'How can we prove the second case independently?',
    ],
    answer: [
      'Dengan induksi, setelah k langkah state tetap dan head berada pada k, selalu ada aturan lanjut dan tidak ada transisi terminal.',
      'By induction after k steps the state is unchanged and the head is at k, with an applicable rule and no terminal transition.',
    ],
  },
];
