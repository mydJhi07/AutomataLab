# Kontrak 10 laboratorium

Semua engine murni TypeScript, independen dari UI. Pisahkan parser, validator, state snapshot, step, runner dan presentasi. Untuk tiap lab: preset valid, input valid/invalid, reset, state konsisten, hasil dengan alasan. Batas langkah/ukuran dinyatakan sebelum run; cap bukan reject atau bukti undecidable. Gunakan worker atau chunking untuk beban berat, cancel dan reset harus menghentikan run terdahulu.

| ID | Lab | Requirement inti | Bukti minimum |
|---|---|---|---|
| analyzer | Grammar Analyzer | Parse aturan, simbol dan ε; klasifikasi bentuk keseluruhan grammar, jelaskan alasan dan pengecualian | right-linear, left-linear, mixed, CFG, CSG, Type 0, invalid lhs, epsilon |
| derive | Grammar Derivation | Pilih rule dan posisi occurrence, ganti hanya substring yang cocok, undo, trace | derivasi aabbcc, dua occurrence, no match, contraction Type 0 |
| lba | LBA Simulator | Guided a^n b^n c^n dengan langkah nyata, batas tape, kemudian sandbox sesuai model yang jelas; jangan klaim satu run nondeterministik menentukan penolakan global | abc/aabbcc accept, aabcc/abcb reject, empty reject, batas pita, step cap unknown |
| tm | Turing Machine | Editor transisi, parser, sparse tape, head/state, step/run/pause/reset/undo, diagram dan log | 111→000, input kosong, palindrome, gerak L/R, konflik transisi, accept/reject, step limit |
| halting | Halting Demonstrator | Preset halt dan loop yang terbukti dari aturan; trace loop, label timeout unknown | halt, repeated configuration, limit tanpa bukti loop |
| turingtest | Turing Test | Percakapan skenario berlabel sumber, tebak, penjelasan keterbatasan | pilihan, feedback, reset; tidak mengaku live AI |
| complexity | Complexity Visualizer | Fungsi 1, log2 n, n, n log n, n², 2^n, n!; skala linear/log yang dilabeli; batas nilai | n=1/2/10, formula benar, tidak overflow chart |
| tsp | Traveling Salesman | Titik dan jarak yang ditentukan, brute force untuk n kecil, greedy nearest-neighbor, rute kembali ke awal, biaya/operasi | kasus 3/4 node, tie, cap, greedy counterexample |
| subset | Subset Sum | Input bilangan bulat, target, cari subset dengan indeks, verifikasi sertifikat; batas n | duplikat, 0, negatif jika diizinkan, kosong, no solution vs limit |
| color | Graph Coloring | Graph sederhana, pilih warna, validasi edge, tantangan k-coloring dan pencarian terbatas jika disediakan | segitiga 2/3 warna, isolated vertex, self-loop invalid, konflik |

## TM dan LBA state
Pilih model sebelum implementasi. Contoh state: tape sparse Map<number,symbol>, head integer, current state, step count, status, history. Status: ready, running, paused, accepted, rejected, step_limit, invalid, cancelled; stuck hanya jika semantik model mendefinisikannya. Aturan `(state,read) -> (nextState,write,move)`. Konflik deterministik tidak boleh ditimpa diam-diam. Terminal accept/reject tidak dieksekusi lagi. Undo mengembalikan perubahan sel, posisi, state, status, counter. LBA menolak gerakan terlarang sesuai definisi, tidak mengalokasikan sel di luar bound. Jika sandbox nondeterministik memakai BFS konfigurasi terbatas, bedakan frontier habis dari resource limit.

## UI
Mode guided/sandbox sesuai relevansi, bukan wajib custom machine untuk Turing Test. Penjelasan per langkah, tape/state diagram/table sinkron, kecepatan, keyboard/focus, error yang jelas, counter. Tidak ada tombol mati tanpa alasan.
