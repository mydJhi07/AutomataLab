# CSG transformation — audit and implementation plan

Tanggal mulai: 4 Desember 2026. Branch kerja: `refactor/csg-only` (dibuat dari `main` @ `eb02387`, working tree bersih). Keputusan pengguna terbaru (prompt "AUTOMATALAB — AUTONOMOUS END-TO-END CSG TRANSFORMATION") menggantikan cakupan empat modul pada dokumen lama.

## Phase 00 — audit aktual (sebelum perubahan)

| Area | Temuan | Bukti |
|---|---|---|
| Git | Branch `main` sinkron dengan `origin` (github.com/mydJhi07/AutomataLab), tidak ada perubahan pengguna yang belum disimpan | `git status` |
| Stack | React 19.1, TypeScript 5.8 strict, Vite 7.3.8, KaTeX 0.18.2, fontsource lokal; Vitest, Playwright (Edge lokal), Lighthouse, axe | `web/package.json` |
| Routing | Hash router manual di `App.tsx`: `learn/:module/:n`, `lab/:id`, `practice/:id`, `videos`, `map`, `resources`, `about` | `web/src/App.tsx` |
| Konten | 5 modul (foundation 8, csg 12, ug 10, tm 16, cc 18 = 64 submateri), 80 soal, 4 latihan pembuktian, 13 istilah glosarium, 19 konsep peta | `web/src/content/*` |
| Lab | 10: analyzer, derive, lba, tm, halting, turingtest, complexity, tsp, subset, color | `content/experiments.ts` |
| Engine | `grammar.ts` (parser, klasifikasi, occurrence, rewrite), `machine.ts` (TM generik + LBA aⁿbⁿcⁿ deterministik berpenanda ujung), `challenges.ts` (TSP/subset/coloring/growth), `bit-demo.ts` | `web/src/engines` |
| Persistensi | `automatalab.lesson-language`, `al-dark`, `automatalab.chapter-overviews.v1`, `automatalab.read.<m>-<n>`, `automatalab.saved.<m>-<n>`, `automatalab.practice.v1.<id>` | grep `localStorage` |
| Konfigurasi pemilik | `youtubeUrl`, `presenter`, `developerProfile.name`, `portfolioUrl`, `repositoryUrl` semuanya kosong; tidak ada URL yang perlu dimigrasikan | `web/src/config/site.ts` |
| Hero | Raster WebP komputer retro berisi teks non-CSG: "CAN A MACHINE SOLVE EVERY PROBLEM?", "P ⊆ NP", pita biner | `web/public/art/hero.webp` |
| Deploy | CI (`ci.yml`) dan deploy manual dengan konfirmasi `RELEASE_APPROVED`; `base: './'` | `.github/workflows` |
| Baseline tes | `npm run verify` PASS (19 tes Node, 7 Vitest, tsc, ESLint, Prettier); `npm run build` PASS; `npm run test:browser` EXIT 0 | log lokal |
| Baseline visual | 20 screenshot (10 rute × 390/1440) | `docs/csg-refactor/baseline/` |
| Referensi | SHA-256 `4d5576d1…f447` cocok dengan manifest | `sha256sum` |

### Masalah yang ditemukan
1. Seluruh identitas (hero, stripe "04 core modules / 10 experiments / 64 topics", tagline, metadata, video) dibangun untuk empat modul.
2. Materi CSG lama tersebar di foundation dan csg, sebagian kecil per submateri; tidak ada worked example animasi, misconception, latihan terbimbing per bagian.
3. Derivasi dan LBA hanya berupa daftar tombol/teks; tidak ada highlight konteks atau sinkronisasi penjelasan.
4. Klasifikasi grammar tidak mendeteksi bentuk kontekstual αAβ → αγβ, hanya non-contracting.
5. Tidak ada Membership Explorer; tidak ada worker.
6. Statistik beranda adalah konstanta.

## Phase 01 — pemetaan cakupan dan dependensi

| Item | Keputusan | Alasan dependensi |
|---|---|---|
| `content/ug.ts`, `tm.ts`, `cc.ts`, soal ug/tm/cc | Hapus | Hanya dipakai `lessons.ts`, search, practice |
| `engines/challenges.ts`, `Challenges.tsx` | Hapus | Hanya lab tsp/subset/color/complexity/turingtest |
| `engines/bit-demo.ts` | Hapus | Hanya demo TM di beranda |
| `engines/machine.ts` | Pertahankan sebagai engine TM generik berbatas; hapus preset TM | Fondasi LBA |
| `MachineLab.tsx`, `TransitionDiagram.tsx` | Ganti dengan `LbaLab` khusus | Mode TM/halting dihapus |
| `content/foundations.ts`, `csg.ts` | Tulis ulang ke empat chapter | Materi prasyarat dilebur ke Chapter 01–02 |
| FA, PDA, Chomsky hierarchy, pengantar TM, Type 0 | Pertahankan sebagai materi pembanding | Diperlukan pertanyaan 2 dan 4 |
| `art/chapter-1..3.svg` | Hapus | Ilustrasi UG/TM/CC |
| `art/hero*.webp` | Pertahankan, beri overlay SVG CSG | Ilustrasi komputer retro yang disetujui |
| Search, progres, bookmark, tema, bahasa, presentasi | Pertahankan, tulis ulang indeks dan skema | Fitur relevan |

## Struktur target
- Rute: `#/` · `#/learn` · `#/learn/:chapter[/:section]` · `#/lab` · `#/lab/:id` (analyzer, derive, lba, membership) · `#/practice` · `#/practice/:chapter|final` · `#/videos` · `#/resources` · `#/map` · `#/about`.
- Chapter: `understand` (01), `compare` (02), `derive` (03), `recognize` (04).
- Rute lama: `learn/csg`, `learn/csg/N`, `learn/foundation/N`, `practice/csg` dialihkan; rute ug/tm/cc dan lab yang dihapus menampilkan pemberitahuan.
- Penyimpanan baru `automatalab.progress.v2`; migrasi satu kali dari kunci v1 CSG/foundation; kunci lama tidak dihapus.

Status setiap fase dicatat di `docs/STATUS.md`.

## Progres fase (diperbarui 4 Desember 2026)
| Fase | Status |
|---|---|
| 00 Audit, 01 Pemetaan | PASS |
| 02–04 Penghapusan modul, rute, migrasi penyimpanan | PASS |
| 05–08 Empat bab dan figur | PASS |
| 09–12 Empat lab | PASS |
| 13–15 Practice, Resources, Peta konsep | PASS |
| 16 Beranda dan halaman pendukung | PASS |
| 17 Pengujian | PASS (lokal); pembaca layar dan perangkat fisik NOT_RUN |
| 18 Tiga self-review | PASS, `docs/SELF_REVIEW.md` |
| 19 Dokumentasi | PASS |
| 20 Rilis lokal | RELEASE_READY_LOCAL |
| 21 Publikasi | NOT_RUN, butuh persetujuan |
