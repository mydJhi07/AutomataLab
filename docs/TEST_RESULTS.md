# Hasil pengujian — transformasi CSG

Dijalankan 4 Desember 2026 di Windows 11, Node v26.13.1, npm 11.20.0, Microsoft Edge 158.0.4370.45 (Playwright channel `msedge`), dari direktori `web/` pada branch `refactor/csg-only` (perubahan belum di-commit). Semua hasil di bawah berasal dari perintah yang benar-benar dijalankan pada build terakhir.

| ID | Status | Perintah | Bukti |
|---|---|---|---|
| T-01 | PASS | `npm run verify` (dijalankan ulang setelah format terakhir) | ESLint 0 masalah; Prettier bersih; `node --test` 6/6; Vitest 2 file, 51/51 (25 engine + 26 aplikasi); `tsc --noEmit` bersih; exit 0 |
| T-02 | PASS | `npm run build` | Exit 0. Chunk utama 388,35 kB (126,43 kB gzip); KaTeX dimuat malas (≈ 77 kB gzip); lab, bab, figur dan latihan di-split |
| T-03 | PASS | `npm run test:browser` | 25/25 pemeriksaan pada 4 skrip (home, reader, labs, practice) di preview subpath `/AutomataLab/`; exit 0 |
| T-04 | PASS | (bagian T-03) | Tanpa horizontal overflow pada 20 rute × 7 lebar (320, 390, 430, 768, 1024, 1440, 1920) |
| T-05 | PASS | `npm run test:quality` | axe WCAG 2.0/2.1/2.2 A–AA: 0 pelanggaran pada 16 rute × 2 tema (32 pemindaian), 390 × 844 |
| T-06 | PASS (target) | `npm run test:quality` | Lighthouse 13.7.0 pada beranda, mobile, throttling simulasi, 3 run: performance 96 / 94 / 96 (median 96; run sebelumnya pada hari yang sama 92 / 97 / 94); accessibility 100; best practices 100; SEO 100. Rincian run terakhir: `PERFORMANCE.json` (2026-12-04T13:45:30Z) |
| T-07 | PASS | `npm audit` | 0 kerentanan |
| T-08 | PASS | `sha256sum references/AutomataLab_Concept01_Refined.html` | `4d5576d1…f447` sesuai manifest; file referensi tidak berubah |
| T-09 | PASS | `ls web/dist` | Hanya `index.html`, `assets/`, `art/`; tidak ada `prototype.html` |
| T-10 | PASS | `node scripts/visual.mjs` | Geometri hero/ilustrasi vs referensi pada 7 lebar (lihat VISUAL_VALIDATION.md) |
| T-11 | NOT_RUN | — | Pembaca layar nyata (NVDA/VoiceOver), perangkat fisik iOS/Android |
| T-12 | NOT_RUN | — | CI GitHub Actions dan URL GitHub Pages publik (butuh push/deploy yang belum disetujui) |
| T-13 | MANUAL_PENDING | — | Pemutaran video dan tautan portofolio: URL belum diberikan pemilik; empty state sudah diuji |

## Isi tes browser
- **home.browser.mjs**: overflow; hero, statistik terhitung, kartu bab, teaser derivasi; navigasi; redirect `#/learn/csg/6 → #/learn/derive/walkthrough`; pemberitahuan modul pensiun; empty state video; pencarian dengan keyboard; persistensi tema dan bahasa; kunci localStorage lain tidak tersentuh; tanpa error halaman/konsol.
- **reader.browser.mjs**: migrasi progres v1 → v2 tanpa menghapus kunci lama; 27 bagian dengan TOC, figur, KaTeX dan tanpa markup mentah; scroll ke bagian; tandai dipahami dan bookmark tersimpan; DerivationPlayer 1/7 → 7/7; mode Inggris; skip link; mode presentasi (masuk, panah, Escape, fokus kembali).
- **labs.browser.mjs**: analyzer (kontekstual/non-contracting/ε/error), Derivation Studio (highlight, undo, target, jalan buntu), LBA (step, undo, accept, alasan reject, ε, input invalid, batas langkah, run), Membership (ACCEPT, REJECT, UNKNOWN, error input).
- **practice.browser.mjs**: 12 soal per bab dan pembuktian; skor asesmen akhir dan ulangi; mencocokkan; urutan derivasi; rubrik dan solusi.

## Perubahan tes yang bukan perbaikan bug
Beberapa tes disesuaikan karena membaca UI secara keliru, bukan untuk menutupi bug: pemeriksaan teks dibuat case-insensitive (label di-uppercase oleh CSS), penantian elemen yang dimuat malas, selector yang lebih spesifik (legenda vs ubin, dua teks "Basis:"), dan reload sebelum uji skip link. Bug nyata yang ditemukan tes (tombol bergetar saat hover, label pencarian berubah, kontras) diperbaiki pada kode.
