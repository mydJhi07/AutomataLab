import type { Lesson } from './foundations';
export const cc: Lesson[] = [
  {
    title: ['Pengantar kompleksitas', 'Introduction to complexity'],
    question: [
      'Apa yang diukur setelah algoritma diketahui berhenti?',
      'What can we measure after knowing an algorithm halts?',
    ],
    definition: [
      'Kompleksitas menanyakan sumber daya sebagai fungsi ukuran input. Tentukan model biaya, encoding, algoritma, dan apakah pengukuran untuk satu input atau seluruh input dengan panjang tertentu.',
      'Complexity measures resources as a function of input size. Specify the cost model, encoding, algorithm and whether the measurement concerns one input or all inputs of a given size.',
    ],
    example: [
      'Dua prosedur menguji duplikat. Membandingkan semua pasangan memerlukan hingga n(n−1)/2 perbandingan. Mengurutkan lalu memindai memberi pendekatan lain dengan biaya pengurutan tersendiri.',
      'Two procedures detect duplicates. Checking every pair takes up to n(n−1)/2 comparisons. Sorting first and scanning is another approach with its own sorting cost.',
    ],
    check: [
      'Apakah waktu satu run menjelaskan semua ukuran input?',
      'Does timing one run describe all input sizes?',
    ],
    answer: [
      'Tidak. Satu titik pengukuran tidak menentukan pola pertumbuhan maupun kasus terburuk.',
      'No. One measurement establishes neither a growth law nor a worst case.',
    ],
  },
  {
    title: ['Ukuran input', 'Input size'],
    question: ['Bagaimana encoding mengubah ukuran input?', 'How does encoding affect input size?'],
    definition: [
      'Untuk bilangan bulat positif N dalam biner tanpa nol awal, panjang n = ⌊log₂ N⌋ + 1. Dalam unary, encoding bilangan itu memerlukan N simbol. Klaim polinomial harus menyebut representasi yang dipakai.',
      'For a positive integer N in binary without leading zeros, n = ⌊log₂ N⌋ + 1. Unary encoding requires N symbols. Polynomial bounds depend on the chosen representation.',
    ],
    example: [
      'Nilai 32 ditulis 100000 dalam biner, panjang enam. Prosedur yang mengulang 32 kali menempuh waktu linear terhadap nilai 32 tetapi jumlah pengulangan dapat eksponensial terhadap panjang biner.',
      'The binary representation of 32 is 100000, of length six. A loop repeated 32 times is linear in the numeric value, yet its count can be exponential in the bit length.',
    ],
    check: ['Berapa panjang biner 2ᵏ?', 'What is the binary length of 2ᵏ?'],
    answer: ['Satu bit 1 diikuti k bit nol, jadi k+1.', 'A one followed by k zeroes, hence k+1.'],
  },
  {
    title: ['Kompleksitas waktu', 'Time complexity'],
    question: ['Bagaimana menghitung waktu algoritma?', 'How do we count algorithmic time?'],
    definition: [
      'Pilih operasi dasar berbiaya satu. Untuk worst case, T(n) adalah maksimum langkah pada input panjang n. Perhitungan ini dapat memberi jumlah tepat atau batas asimtotik, bergantung tingkat detail model.',
      'Choose unit-cost operations. For worst case, T(n) is the greatest step count among inputs of length n. The calculation can yield an exact count or an asymptotic bound depending on the cost model.',
    ],
    example: [
      'Pada pseudocode for x in A: if x == t: return true, hitung hanya perbandingan x dengan t. Target pada posisi keempat memerlukan empat perbandingan. Target yang tidak ada memerlukan n.',
      'In for x in A: if x == t: return true, count only comparisons of x with t. A target in the fourth position takes four comparisons. An absent target takes n.',
    ],
    check: [
      'Apakah biaya cabang return tercakup dalam hitungan ini?',
      'Does this count include the cost of returning?',
    ],
    answer: [
      'Tidak menurut model yang dipilih. Ubah model jika instruksi lain ingin dihitung.',
      'Not under this model. Change the model to count other instructions.',
    ],
  },
  {
    title: ['Kompleksitas ruang', 'Space complexity'],
    question: [
      'Kapan ruang tambahan dapat digunakan kembali?',
      'When can auxiliary space be reused?',
    ],
    definition: [
      'Kompleksitas ruang menghitung memori maksimum yang digunakan pada satu waktu. Bedakan input read-only, output, dan ruang kerja. Dalam model word, satu indeks dapat memuat Θ(log n) bit.',
      'Space complexity counts peak simultaneous storage. Distinguish read-only input, output and work memory. In a word model, one index may occupy Θ(log n) bits.',
    ],
    example: [
      'Menghitung jumlah bilangan dengan satu akumulator memakai jumlah word tetap jika model menjamin hasil muat. Menyimpan seluruh jumlah prefiks membutuhkan n entri sekaligus. Ukuran bit setiap entri juga perlu dibatasi.',
      'Summing numbers uses a fixed number of words if the model guarantees the sum fits. Keeping every prefix sum uses n entries simultaneously. Bit widths of entries must also be bounded.',
    ],
    check: [
      'Apakah n alokasi berurutan selalu memakai ruang puncak Θ(n)?',
      'Do n sequential allocations always imply Θ(n) peak space?',
    ],
    answer: [
      'Tidak jika blok lama dibebaskan dan ukurannya dibatasi.',
      'No, provided old blocks are released and their sizes are bounded.',
    ],
  },
  {
    title: ['Best, average, dan worst case', 'Best, average, and worst cases'],
    question: [
      'Apa peran distribusi pada average case?',
      'Why does average case need a distribution?',
    ],
    definition: [
      'Best dan worst case adalah minimum dan maksimum biaya atas input berukuran sama. Average case adalah nilai harapan terhadap distribusi input yang disebutkan. Acak pada input berbeda dari acak internal algoritma.',
      "Best and worst cases are minimum and maximum costs over equal-sized inputs. Average case is expectation under a stated input distribution. Random inputs differ from an algorithm's internal randomness.",
    ],
    example: [
      'Linear search dengan target selalu ada dan merata pada n posisi memiliki harapan (1+2+…+n)/n=(n+1)/2 perbandingan. Jika target selalu pertama, distribusi itu memberi rata-rata satu.',
      'Linear search with an always-present target uniformly distributed across n positions takes (1+2+…+n)/n=(n+1)/2 comparisons in expectation. A distribution always placing it first gives mean one.',
    ],
    check: [
      'Bolehkah menyebut rata-rata tanpa asumsi distribusi?',
      'Can this average be claimed without a distribution?',
    ],
    answer: [
      'Tidak. Probabilitas kasus menentukan bobot setiap biaya.',
      'No. Case probabilities determine the weight of each cost.',
    ],
  },
  {
    title: ['Big O, Omega, dan Theta', 'Big O, Omega, and Theta'],
    question: ['Bagaimana membuktikan batas asimtotik?', 'How can we prove an asymptotic bound?'],
    definition: [
      'f ∈ O(g) bila ada c>0 dan n₀ sehingga f(n)≤c·g(n) untuk semua n≥n₀. Untuk Ω, arah ketaksamaan dibalik. Θ memerlukan kedua batas. Notasi ini dapat diterapkan pada fungsi best, average, atau worst case.',
      'f ∈ O(g) if some c>0 and n₀ give f(n)≤c·g(n) for every n≥n₀. Ω reverses the inequality. Θ requires both bounds. These notations may describe best, average or worst-case functions.',
    ],
    example: [
      'Untuk f(n)=3n²+7n+4 dan n≥1, f(n)≥3n² dan f(n)≤14n². Dua konstanta itu membuktikan f ∈ Θ(n²). Batas atas O(n³) juga benar namun lebih longgar.',
      'For f(n)=3n²+7n+4 and n≥1, f(n)≥3n² and f(n)≤14n². These constants establish Θ(n²). The upper bound O(n³) is also valid but less tight.',
    ],
    check: ['Apakah Ω berarti kasus terbaik?', 'Does Ω mean best case?'],
    answer: [
      'Tidak. Ω memberi batas bawah pada fungsi biaya yang sedang dianalisis.',
      'No. Ω is a lower bound on whichever cost function is being analyzed.',
    ],
  },
  {
    title: ['Perbandingan laju pertumbuhan', 'Comparing growth rates'],
    question: ['Bagaimana membaca grafik pertumbuhan?', 'How should a growth chart be read?'],
    definition: [
      'Bandingkan nilai fungsi representatif pada n yang sama. Sumbu linear menunjukkan selisih absolut; transformasi log memampatkan skala besar. Nilai representatif tidak menentukan jumlah operasi tepat setiap algoritma dengan kelas Big O yang sama.',
      'Compare representative functions at equal n. Linear axes show absolute differences, whereas logarithmic transforms compress large scales. A representative value does not fix the exact cost of every algorithm in its Big O class.',
    ],
    example: [
      'Pada n=10, n²=100, n³=1000, 2ⁿ=1024, n!=3628800. Selisih antara kubik dan eksponensial kecil di titik ini, tetapi pada n=20 hasilnya 8000 dan 1048576.',
      'At n=10, n²=100, n³=1000, 2ⁿ=1024 and n!=3628800. Cubic and exponential values are close there, but at n=20 they are 8000 and 1048576.',
    ],
    check: [
      'Apakah satu perpotongan mengubah urutan asimtotik?',
      'Does one crossover determine asymptotic order?',
    ],
    answer: [
      'Tidak. Definisi membahas perilaku untuk semua n yang cukup besar.',
      'No. Asymptotics concerns all sufficiently large n.',
    ],
  },
  {
    title: ['Keputusan dan optimasi', 'Decision and optimization'],
    question: [
      'Bagaimana mengubah optimasi menjadi keputusan?',
      'How can an optimization task yield a decision problem?',
    ],
    definition: [
      'Optimasi meminta nilai terbaik atau solusinya. Versi keputusan menerima ambang K dan menanyakan keberadaan solusi yang mencapai ambang. Nyatakan encoding bobot agar verifikasi biaya memiliki definisi tepat.',
      'Optimization asks for a best value or solution. A decision version takes a threshold K and asks whether any solution meets it. Specify weight encodings so that checking costs is well defined.',
    ],
    example: [
      'Pada TSP berbobot bilangan bulat, tur dengan biaya 18 memberi jawaban ya untuk ambang 20. Tur tersebut saja tidak menjawab ambang 15 karena tur lain mungkin lebih murah.',
      'For integer-weight TSP a tour of cost 18 certifies yes at threshold 20. That tour alone does not settle threshold 15 because another tour may be cheaper.',
    ],
    check: [
      'Apa yang dibuktikan oleh tur greedy dengan biaya 22 saat K=20?',
      'What does a greedy tour of cost 22 prove when K=20?',
    ],
    answer: [
      'Hanya bahwa tur itu gagal memenuhi ambang. Jawaban instance masih terbuka.',
      'Only that this tour misses the threshold. The instance may still be a yes instance.',
    ],
  },
  {
    title: ['Bahasa formal dan kompleksitas', 'Formal languages and complexity'],
    question: [
      'Mengapa masalah keputusan disebut bahasa?',
      'Why can a decision problem be a language?',
    ],
    definition: [
      'Tetapkan encoding instance sebagai string. Bahasa berisi encoding yang jawabannya ya. Mesin pemutus terkait menerima encoding ya dan menolak yang lain, sehingga batas waktu dan ruang dapat didefinisikan terhadap panjang string.',
      'Fix a string encoding of instances. The language contains exactly the yes encodings. A deciding machine accepts yes encodings and rejects the others, allowing time and space bounds in string length.',
    ],
    example: [
      'Untuk keterjangkauan, encoding memuat graf G serta s dan t. String anggota bila ada jalur s ke t. BFS memeriksa tetangga dan menandai simpul terkunjungi hingga t ditemukan atau antrean habis.',
      'For reachability the encoding records a graph G and vertices s,t. A string belongs if a path leads from s to t. BFS checks neighbors and marks visited vertices until t appears or the queue empties.',
    ],
    check: [
      'Mengapa hanya jumlah simpul belum tentu cukup sebagai ukuran?',
      'Why might vertex count alone be insufficient?',
    ],
    answer: [
      'Encoding juga memuat sisi, label dan informasi lain sehingga memengaruhi biaya membaca input.',
      'The encoding also contains edges, labels and other data that affect the cost of reading input.',
    ],
  },
  {
    title: ['Komputasi nondeterministik', 'Nondeterministic computation'],
    question: ['Apa arti cabang nondeterministik?', 'What does a nondeterministic branch mean?'],
    definition: [
      'Mesin nondeterministik dapat mempunyai beberapa langkah lanjutan. Penerimaan bersifat eksistensial. Dalam NP, panjang setiap cabang dibatasi polinomial dalam panjang input. Ini model matematis, bukan janji prosesor paralel gratis.',
      'A nondeterministic machine may have multiple successors. Acceptance is existential. For NP every branch has polynomial length in the input size. This mathematical model does not supply free physical parallel processors.',
    ],
    example: [
      'Pada graf dengan n simpul, tebak n warna dari palet tiga warna dan periksa semua sisi. Sebuah cabang yang memilih pewarnaan sah cukup untuk menerima. Menyimulasikan semua cabang secara deterministik bisa mahal.',
      'For a graph on n vertices, guess n labels from three colors and check every edge. One branch choosing a valid coloring suffices for acceptance. Deterministically enumerating every branch may be expensive.',
    ],
    check: [
      'Apakah banyaknya cabang harus polinomial?',
      'Must the number of branches be polynomial?',
    ],
    answer: [
      'Tidak. Batas waktu cabang dan jumlah cabang adalah ukuran berbeda.',
      'No. Branch length and branch count are different measures.',
    ],
  },
  {
    title: ['Kelas P', 'Class P'],
    question: ['Apa yang menjadikan bahasa anggota P?', 'What puts a language in P?'],
    definition: [
      'Ada algoritma deterministik yang memutuskan membership pada setiap input dalam waktu O(nᵏ) untuk konstanta k. Algoritma harus benar untuk semua instance dan berhenti juga pada jawaban tidak.',
      'A deterministic algorithm decides membership on every input in O(nᵏ) time for some fixed k. It must be correct on all instances and terminate on no instances as well.',
    ],
    example: [
      'Keterjangkauan graf dengan adjacency list dapat diputuskan BFS dalam O(V+E) operasi dasar. Karena daftar simpul dan sisi merupakan bagian encoding eksplisit, jumlah operasi polinomial terhadap panjang input.',
      'Graph reachability with adjacency lists is decided by BFS in O(V+E) basic operations. The explicit encoding contains those vertices and edges, making this polynomial in input length.',
    ],
    check: ['Apakah n¹⁰ praktis untuk semua n?', 'Is n¹⁰ practical for every n?'],
    answer: [
      'Tidak. P merupakan klasifikasi asimtotik; konstanta, eksponen dan ukuran nyata tetap berpengaruh.',
      'No. P is asymptotic; constants, exponent and actual sizes still matter.',
    ],
  },
  {
    title: ['Kelas NP', 'Class NP'],
    question: ['Apa yang harus dijamin oleh verifier NP?', 'What must an NP verifier guarantee?'],
    definition: [
      'Untuk x anggota, ada sertifikat y sepanjang paling banyak p(n) yang membuat verifier polinomial menerima. Untuk x nonanggota, tidak ada sertifikat yang membuatnya menerima. P ⊆ NP karena decider polinomial dapat mengabaikan sertifikat.',
      'For a member x some certificate y of length at most p(n) makes a polynomial verifier accept. For a nonmember no certificate may make it accept. P ⊆ NP because a polynomial decider may ignore its certificate.',
    ],
    example: [
      'Pada Subset Sum, sertifikat berupa bit mask satu bit per angka. Jumlahkan angka terpilih dengan aritmetika bit lalu bandingkan target. Duplikat tetap dibedakan melalui posisi bit.',
      'For Subset Sum, a certificate is one mask bit per number. Add the selected integers using bit arithmetic and compare with the target. Duplicate values remain distinct through bit positions.',
    ],
    check: ['Apakah verifier harus menemukan mask tersebut?', 'Must the verifier find that mask?'],
    answer: [
      'Tidak. Verifier menerima mask sebagai masukan tambahan.',
      'No. The verifier is given the mask as additional input.',
    ],
  },
  {
    title: ['NP-hard', 'NP-hard'],
    question: ['Apa yang membuat suatu masalah NP-hard?', 'What makes a problem NP-hard?'],
    definition: [
      'Untuk setiap bahasa A dalam NP, ada reduksi many-one waktu polinomial dari A ke target B. Kesulitan target diukur oleh kemampuan solver B membantu menyelesaikan semua A, bukan oleh sifat satu implementasi brute force.',
      'For every language A in NP there is a polynomial-time many-one reduction from A to the target B. Hardness measures how a B solver helps solve all such A, rather than the cost of one brute-force implementation.',
    ],
    example: [
      'Jika SAT ≤p B, maka setiap A ∈ NP direduksi dahulu ke SAT, lalu ke B. Komposisi ini polinomial. Untuk menyebut B NP-complete masih diperlukan bukti B ∈ NP.',
      'If SAT ≤p B, each A ∈ NP reduces first to SAT and then to B. The composition is polynomial. Calling B NP-complete additionally requires B ∈ NP.',
    ],
    check: ['Apakah NP-hard harus berada dalam NP?', 'Must NP-hard problems belong to NP?'],
    answer: [
      'Tidak. Definisi hardness hanya menyatakan keberadaan reduksi menuju target.',
      'No. Hardness alone requires reductions into the target.',
    ],
  },
  {
    title: ['NP-complete', 'NP-complete'],
    question: ['Bagaimana membuktikan NP-completeness?', 'How is NP-completeness proved?'],
    definition: [
      'Buktikan target keputusan berada di NP melalui verifier, lalu buktikan NP-hard melalui reduksi dari masalah NP-hard yang diketahui. Kedua bagian logis berdiri sendiri.',
      'Show the decision target belongs to NP by a verifier, then show NP-hardness by reducing from a known hard problem. These are logically separate obligations.',
    ],
    example: [
      'Untuk TSP keputusan, verifikasi permutasi kota dan jumlah bobot tur. Untuk arah hardness dari Hamiltonian Cycle, beri bobot 1 pada sisi asli dan 2 pada pasangan lain dalam graf lengkap. Ambang n tercapai persis bila ada siklus Hamilton asli.',
      'For decision TSP verify the city permutation and tour sum. For hardness from Hamiltonian Cycle, give original edges weight 1 and other pairs in the complete graph weight 2. Threshold n is attained exactly when an original Hamiltonian cycle exists.',
    ],
    check: [
      'Mengapa “persis bila” wajib dibuktikan?',
      'Why prove both directions of the equivalence?',
    ],
    answer: [
      'Transformasi harus memetakan instance ya ke ya dan tidak ke tidak.',
      'The transformation must map yes instances to yes and no instances to no.',
    ],
  },
  {
    title: ['Reduksi waktu polinomial', 'Polynomial-time reductions'],
    question: [
      'Apa yang dikerjakan reduksi waktu polinomial?',
      'What does a polynomial-time reduction do?',
    ],
    definition: [
      'A ≤p B berarti ada fungsi total f yang dapat dihitung dalam waktu polinomial dengan x ∈ A jika dan hanya jika f(x) ∈ B. Ia menerjemahkan instance dan mempertahankan jawaban. Waktu menulis keluaran juga masuk anggaran.',
      'A ≤p B means a total polynomial-time computable function f satisfies x ∈ A iff f(x) ∈ B. It translates instances while preserving answers. Writing its output counts toward its cost.',
    ],
    example: [
      'Jika f perlu O(n²) dan panjang keluarannya O(n²), lalu solver B memakai O(m³) pada panjang m, gabungan biayanya O(n²)+O(n⁶)=O(n⁶).',
      'If f takes O(n²), produces length O(n²), and the B solver takes O(m³) on length m, the combined bound is O(n²)+O(n⁶)=O(n⁶).',
    ],
    check: [
      'Dari B ≤p A dan B sulit, apa yang disimpulkan tentang A?',
      'Given B ≤p A and hard B, what follows about A?',
    ],
    answer: [
      'Dengan komposisi reduksi yang sesuai, A sekurangnya sesulit B.',
      'By composing suitable reductions, A is at least as hard as B.',
    ],
  },
  {
    title: ['Masalah P vs NP', 'The P versus NP problem'],
    question: ['Apa yang masih terbuka pada P dan NP?', 'What remains open about P and NP?'],
    definition: [
      'Sudah diketahui P ⊆ NP. Pertanyaan terbukanya apakah setiap bahasa yang memiliki verifier polinomial juga mempunyai decider deterministik polinomial. Clay Mathematics Institute mencantumkan P vs NP sebagai masalah belum terpecahkan.',
      'P ⊆ NP is known. The open question is whether every language with a polynomial verifier has a deterministic polynomial decider. The Clay Mathematics Institute lists P versus NP as unsolved.',
    ],
    example: [
      'Jika SAT memiliki algoritma polinomial, setiap A ∈ NP dapat direduksi ke SAT lalu diputuskan dalam waktu polinomial. Bersama inklusi yang sudah diketahui, ini memberi P=NP.',
      'If SAT has a polynomial algorithm, any A ∈ NP could be reduced to SAT and decided in polynomial time. Together with the known inclusion this would give P=NP.',
    ],
    check: [
      'Apakah NP-complete membuktikan waktu eksponensial diperlukan?',
      'Does NP-complete imply proven exponential time requirements?',
    ],
    answer: [
      'Tidak. Bahkan pembuktian P ≠ NP sendiri hanya menyingkirkan waktu polinomial, bukan semua waktu subeksponensial.',
      'No. Even a proof of P ≠ NP would rule out polynomial time, not all subexponential bounds.',
    ],
  },
  {
    title: ['Aplikasi praktis', 'Practical applications'],
    question: [
      'Bagaimana teori membantu memilih algoritma praktis?',
      'How does theory inform practical algorithm choices?',
    ],
    definition: [
      'Ukuran instance, kebutuhan optimalitas, batas waktu dan struktur data memengaruhi pilihan metode. Exact search memberi bukti optimum saat ruang pencarian selesai; heuristik memberi kandidat yang perlu dievaluasi biayanya.',
      'Instance size, optimality requirements, time budget and structure guide method choice. Exact search certifies optimality when the search completes; a heuristic returns a candidate whose cost can be checked.',
    ],
    example: [
      'Pada rute delapan kota, tetapkan satu kota awal sehingga ada 7! urutan untuk diperiksa sebelum memanfaatkan simetri. Greedy cukup memilih tetangga terdekat di setiap langkah. Ukur biaya kedua tur bersama jumlah evaluasi jarak.',
      'With eight cities fix the starting city, leaving 7! orders before symmetry reductions. Greedy chooses a nearest neighbor at each step. Compare both tour costs and distance evaluations.',
    ],
    check: [
      'Jika greedy menyamai optimum sekali, apakah selalu optimal?',
      'If greedy matches the optimum once, is it always optimal?',
    ],
    answer: [
      'Tidak. Kesamaan itu hanya bukti bagi instance yang dibandingkan.',
      'No. The equality is evidence only for that instance.',
    ],
  },
  {
    title: ['Latihan analisis kompleksitas', 'Complexity analysis exercise'],
    question: [
      'Bagaimana menyusun argumen complexity yang dapat diuji?',
      'How can a complexity argument be audited?',
    ],
    definition: [
      'Nyatakan masalah keputusan, encoding input, sertifikat, dan biaya verifier. Pisahkan batas algoritma tertentu dari batas seluruh masalah. Periksa pula arah reduksi dan asumsi yang digunakan saat menggambar relasi kelas.',
      "State the decision problem, encoding, certificate and verifier cost. Separate a particular algorithm's bound from a problem-wide lower bound. Check reduction direction and assumptions in class diagrams.",
    ],
    example: [
      'Untuk Subset Sum nonnegatif, DP dengan tabel O(nT) berguna ketika target T kecil. Dalam biner T=2ᵏ memiliki k+1 bit. Biaya linear dalam T bisa eksponensial dalam k, sehingga metode ini pseudo-polinomial.',
      'For nonnegative Subset Sum, O(nT) dynamic programming is useful for a small target T. In binary T=2ᵏ has k+1 bits. Linear dependence on T can be exponential in k, hence the bound is pseudopolynomial.',
    ],
    check: ['Apakah DP tersebut membuktikan P=NP?', 'Does that DP prove P=NP?'],
    answer: [
      'Tidak. Kompleksitasnya tidak dijamin polinomial terhadap panjang encoding biner.',
      'No. Its cost is not guaranteed polynomial in the binary encoding length.',
    ],
  },
];
