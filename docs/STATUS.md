# Status awal Phase 04

Phase 01–03: desain Refined disetujui pengguna. Phase 04: paket fondasi disiapkan, gate belum dinyatakan PASS. Phase 05–12 belum dikerjakan.

| Check | Status | Evidence |
|---|---|---|
| Reference copied and SHA-256 | PASS | node --test scripts/foundation.test.mjs (6/6) |
| Foundation contract | PASS | node --test scripts/foundation.test.mjs (6/6) |
| Dependency install + lockfile | FAIL (environment) | npm install attempted; registry.npmjs.org DNS EAI_AGAIN; lockfile absent |
| Typecheck / production build | NOT_RUN | Dependency installation blocked |
| Browser smoke | NOT_RUN | Perlu Vite running |
| YouTube and portfolio real URLs | NOT_RUN | Owner belum memberikan |
| GitHub deployment | NOT_RUN | Fase 12, persetujuan owner |

## Bukti pemeriksaan paket
- Node v22.16.0, npm 10.9.2.
- Enam tes built-in Node lulus, sync-reference menghasilkan salinan byte-identik (cmp lulus).
- Sintaks script HTML asli (`node --check`), parsing JSON dan YAML lulus; validasi workflow semantik belum dijalankan di GitHub.
- `npm install --ignore-scripts --no-audit --no-fund --fetch-retries=0 --fetch-timeout=5000` gagal EAI_AGAIN (DNS registry). Coba npm install normal di komputer pengguna. Tidak ada lockfile.
- Phase 04 PARTIALLY_VERIFIED: build/typecheck/browser belum dijalankan. Tidak ada deployment.
## Audit lokal 3 Desember 2026 — Phase 00 master

Node v26.13.1, npm 11.20.0. Lockfile dan node_modules tersedia. npm ls --depth=0 PASS. npm run verify PASS (6/6 tes kontrak dan tsc --noEmit). SHA-256 HTML sesuai manifest dan salinan public. Direktori kerja tanpa metadata Git. Hasil instalasi gagal di atas adalah riwayat lingkungan sebelumnya.

Phase 01 master mencakup fondasi Phase 04 roadmap lama. Selanjutnya verifikasi build dan smoke rute fondasi serta prototipe. Phase 02 dimulai dengan screenshot referensi lalu migrasi komponen per rute. Risiko rilis P1: React masih shell Foundation/Scope, katalog berisi target, engine dan worker belum tersedia. Build saat ini menyalin prototipe dan workflow deploy menolaknya. Pertahankan proteksi tersebut. Audit akademis, E2E, Lighthouse dan perbandingan visual NOT_RUN. URL pemilik tetap kosong.

## Checkpoint migrasi React
Phase 01 master PASS lokal sebelum migrasi: dev server dan production preview berjalan. Edge headless merender Foundation, Scope di /AutomataLab/, dan hero prototipe. Build produksi lulus dan semua entry assets memberi HTTP 200 di subpath.
Phase 02 PARTIAL: beranda kini React, ilustrasi asli di web/public/art, token dan CSS di src/styles/editorial.css, demo mesin di src/engines/bit-demo.ts. Menu lain masih mengarah ke prototipe. Tujuh screenshot home acuan ada di docs/visual-baseline. npm run verify lulus 6/6 dan TypeScript. Trace 1111 menjadi 0000, empat langkah tulis diikuti transisi blank ke accept, lulus uji Node. Build setelah migrasi berhasil. Berikutnya validasi tampilan beranda per viewport, migrasikan Learn dan route lain, lalu uji navigasi/refresh.

## 3 Desember 2026 — migrasi delapan halaman utama
Phase 02 master PARTIAL. Delapan halaman tingkat atas sekarang React. Learn menyediakan lima ringkasan tersimpan lokal dan silabus, Practice 12 soal dari prototipe, Map 19 konsep, Resources glosarium dan tiga rujukan terverifikasi, Video serta About menggunakan konfigurasi terpusat. Dua detail lab (analyzer, derive) mempunyai engine TypeScript. Delapan detail lab lainnya masih membuka prototipe. Klasifikasi analyzer menggunakan definisi linear yang mengizinkan unit dan epsilon. Konfigurasi URL pemilik kosong.
PASS npm run verify (6 tes fondasi dan TypeScript); node --test web/scripts/grammar-links.test.mjs (5 tes); npm run build (44 modul, JS 72,55 kB gzip). PASS node web/scripts/reader.browser.mjs pada production preview /AutomataLab/: 15 rute x 7 viewport tanpa overflow halaman; progres, refresh, bab berikut, glosarium, peta, video kosong, derivasi/undo, kuis 3/3 dan pageerror diperiksa. Ini belum merupakan visual diff, audit WCAG, atau pengukuran Lighthouse.
Pekerjaan berikutnya: migrasikan detail TM/LBA dan enam lab lain dengan pengujian engine, periksa parity visual, lengkapi 64 submateri dan bank 80 latihan bilingual, integrasikan tes regresi ke CI, lalu lakukan pemeriksaan rilis. Jangan publikasikan artefak yang masih membawa prototipe.

## Checkpoint 4 Desember 2026

Status release PARTIAL. Build dan pengujian lokal menggunakan Vite 7.3.8. Lockfile diperbarui setelah npm audit menemukan advisory pada 7.0.4; audit ulang bersih. Implementasi aktual mencakup sepuluh rute laboratorium React, 64 submateri bilingual dan 80 soal dengan asesmen akhir. Lihat TEST_RESULTS.md, FEATURE_STATUS.md dan ISSUE_REGISTER.md untuk batas verifikasi. Proyek memiliki perubahan lokal tanpa metadata Git. Publikasi NOT_RUN.

UI TM mempunyai penelusuran diagram state, preset palindrom dan penjumlahan unary. Tampilan presentasi berlaku di Learn, Laboratory, Practice dan Map. Runner browser membuat preview subpath sementara dan menutupnya sesudah pengujian. Workflow CI menguji engine dan menyiapkan Chromium. Artefak produksi berada di web/dist. Berikutnya tutup cakupan bahasa Inggris pada UI dan asesmen, tambah rubrik pembuktian, lakukan review visual dan akademis akhir serta pengujian aksesibilitas manual.

Empat latihan pembuktian tambahan tersedia pada indeks Practice. Setiap modul memiliki soal uraian, tiga kriteria rubrik mandiri dan contoh penyelesaian dalam dua bahasa. Playwright memeriksa empat rubrik, kontrol presentasi, step simulator dalam presentasi, keluar dengan Escape dan penelusuran tujuan transisi pada diagram state. Semuanya PASS pada build produksi.

## Verifikasi build lokal 4 Desember 2026

PASS untuk build produksi, ESLint, Prettier, TypeScript, 19 tes Node dan 7 tes Vitest. Pada build ini Playwright memverifikasi 80 soal Inggris, persistensi nilai setelah refresh, pergantian bahasa, pencocokan empat pasangan, pengurutan derivasi dan delapan rute Inggris. Label aksesibel pilihan pasangan diperbaiki di GuidedExercises.tsx. Lighthouse mencatat 97/100/100/100 dan axe mencatat nol temuan pada sebelas rute yang dipindai. Bukti pengukuran berada dalam PERFORMANCE.json dan ACCESSIBILITY.json. Gate rilis PARTIAL. Review akademis per contoh dan soal, inspeksi visual per rute, dan uji pembaca layar manual masih terbuka. Publikasi NOT_RUN.
