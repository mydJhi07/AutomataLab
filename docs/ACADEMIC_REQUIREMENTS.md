# Kurikulum dan validasi akademis

## Pertanyaan wajib asli
- CSG: pengertian, perbedaan Regular dan CFG, cara production rule, pengantar LBA.
- Unrestricted: pengertian, perbedaan terhadap tiga grammar lain, cara aturan produksi, automata pengenal dan cara kerjanya.
- Turing Machine: pengertian, pentingnya di IT, cara kerja, perbedaan decidable vs recognizable, Turing Test.
- Complexity: pengertian, cara mengukur, kaitan Formal Language and Automata, P/NP/NP-Hard/NP-Complete.

## Registry topik (64)
Foundation (8): alfabet dan simbol; string dan epsilon; bahasa formal; terminal/nonterminal; grammar dan derivasi; Regular Grammar/FA; CFG/PDA; hierarki Chomsky.
CSG (12): pengantar; definisi formal; aturan kontekstual; non-contracting; perbandingan; derivasi; a^n b^n c^n; LBA; komponen LBA; pengenalan bahasa; aplikasi dan batasan; ringkasan/latihan.
UG (10): pengantar; definisi; production rules; rewriting; contracting/expanding; empat tipe; RE languages; ekuivalensi TM; batas pengenalan; ringkasan/latihan.
TM (16): pengantar; relevansi IT; komponen; 7-tuple; fungsi transisi; tabel/diagram; trace; pengenalan bahasa; decidable; recognizable; decider/recognizer; Halting Problem; universal TM; Turing Test; perbedaan test dan machine; ringkasan/latihan.
CC (18): pengantar; ukuran input; waktu; ruang; best/average/worst; O/Ω/Θ; growth; keputusan/optimasi; kaitan automata; deterministik/nondeterministik; P; NP; NP-Hard; NP-Complete; reduksi polinomial; P vs NP; aplikasi; ringkasan/latihan.

## Standar konten per topik
Tujuan belajar; intuisi; definisi formal dan arti notasi; analogi yang tidak menyesatkan; contoh kerja langkah demi langkah; diagram/eksperimen relevan; miskonsepsi; pertanyaan latihan/pembahasan; rangkuman; referensi dengan bab/halaman/URL yang sudah dicek. Tidak semua bagian perlu dipaksakan untuk topik ringkasan. Konten ID/EN setara. Jangan menggunakan kutipan panjang buku atau mengklaim sumber yang belum dibaca. Buat matriks requirement → lesson IDs → bukti.

## Checklist kebenaran
- Bedakan aturan grammar dan kelas bahasa. Type 0 lhs mengandung nonterminal; rhs boleh epsilon. CSG kontekstual vs non-contracting ekuivalen pada kelas bahasa dengan konvensi epsilon. Untuk pengecualian start→epsilon, start tidak muncul di RHS. Grammar regular konsisten right-linear atau left-linear; jangan menilai seluruh bahasa hanya dari bentuk satu aturan.
- LBA nondeterministik tepat mengenali CSL, ruang O(n); jangan menyatakan semua LBA deterministik ekuivalen tanpa syarat. Jelaskan finite configuration graph dan decidability melalui reachability, bukan anggapan semua cabang berhenti.
- Trace contoh a^n b^n c^n: S→aSBC | aBC, CB→BC, aB→ab, bB→bb, bC→bc, cC→cc; validasi setiap langkah dan panjangnya. n≥1.
- TM model 7-tuple, tetapkan konvensi tape dua arah atau satu arah dan gerak S opsional. Σ⊆Γ, blank bukan simbol input, accept/reject terminal. Decider selalu halt; recognizer accept anggota, nonanggota reject atau tidak halt. Timeout bukan bukti loop. Halting problem undecidable, bukan semua masalah tak terpecahkan.
- Turing Test adalah imitation game, bukan definisi mesin Turing atau pembuktian kecerdasan. Skenario statis bukan eksperimen langsung.
- Complexity berdasarkan encoding dan ukuran input, hitung langkah/ruang dengan model jelas. Big O upper bound, Omega lower bound, Theta tight bound; tidak sinonim worst/best/average. P/NP adalah kelas decision problems. NP = nondeterministic polynomial time / verifikasi sertifikat polinomial. P⊆NP. NP-complete = NP ∩ NP-hard (reduksi polinomial many-one). Untuk membuktikan target NP-hard, reduksi dari masalah NP-hard yang diketahui menuju target. P vs NP terbuka; diagram harus berlabel asumsi. TSP decision NP-complete; optimization NP-hard; greedy tidak dijamin optimal. Subset Sum DP pseudo-polynomial bukan otomatis polynomial terhadap bit encoding.

## Rujukan untuk diverifikasi
Michael Sipser, Introduction to the Theory of Computation; Hopcroft/Motwani/Ullman, Introduction to Automata Theory, Languages, and Computation; Peter Linz, An Introduction to Formal Languages and Automata; MIT OCW 6.045J / 6.046J; Stanford Encyclopedia of Philosophy, Turing Test dan Computational Complexity. Verifikasi edisi, bab, dan URL pada Phase 06; daftar ini bukan bukti bahwa seluruh materi sudah direview.
