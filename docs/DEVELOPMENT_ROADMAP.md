# Roadmap dengan gate

| Phase | Deliverable | Gate |
|---|---|---|
| 01 | Spesifikasi | Disetujui konsep |
| 02 | Prototipe | HTML interaktif |
| 03 | Finalisasi desain | Refined disetujui pengguna |
| 04 | Fondasi repo, dependency, konfigurasi, CI, docs | install + lockfile + verify + build + preview smoke |
| 05 | Migrasi UI React per rute | Parity visual/fungsi, screenshot, no iframe final, 27 rute baseline diperiksa |
| 06 | Konten akademik | 64 topik lengkap, matriks pertanyaan, sumber dicek, audit teori |
| 07 | Engines grammar dan automata | Analyzer, derivation, LBA, TM, halting unit & integration |
| 08 | Lab lain dan kuis | 10 lab total, 80 soal dengan pembahasan, tes kasus batas |
| 09 | Fitur pendukung | Search, video tunggal, portfolio, bilingual, tema, progres, bookmark, presentation |
| 10 | Audit | Akademik, kode, keamanan, accessibility, regression report |
| 11 | Testing & optimization | E2E, responsive, performance, GitHub subpath preview, gate release |
| 12 | GitHub Pages | Owner menyetujui repo/push/deploy, URL live, smoke produksi |

## Urutan migrasi Phase 05
Shell, tokens, header/footer → home & hero → learn overview + 5 routes → lab overview + 10 routes → videos → practice + 4 module routes → map/resources/about → search/theme/presentation/progress parity. Commit kecil hanya setelah user menyetujui commit. Gunakan baseline screenshot dan browser test setiap batch. Jika mempertahankan demo engine sementara, beri label cakupan; ganti pada Phase 07/08.

## Gate rule
Jangan lanjut otomatis jika FAIL/PARTIAL/NOT_RUN pada kriteria wajib; laporkan bukti dan blocker. User dapat mengizinkan pengecualian eksplisit, catat di DECISIONS. UI final tidak berarti materi/engine selesai.
