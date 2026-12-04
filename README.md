# AutomataLab

**Context changes everything.**

Platform belajar statis yang membahas satu topik secara mendalam: **Context-Sensitive Grammar (CSG)**. Empat bab menjawab empat pertanyaan:

| Bab | Pertanyaan |
|---|---|
| 01 Understanding CSG | Apa itu Context-Sensitive Grammar? |
| 02 Grammar Comparison | Apa bedanya dengan Regular Grammar dan Context-Free Grammar? |
| 03 Production Rules and Derivation | Bagaimana aturan produksinya bekerja? |
| 04 Linear Bounded Automata | Mesin apa yang mengenalinya, dan bagaimana? |

Isi: 27 bagian bilingual (Indonesia/Inggris) dengan rumus, figur dan animasi derivasi; empat laboratorium (Grammar Rule Analyzer, Derivation Studio, LBA Simulator, Membership Explorer); 48 soal berpembahasan, asesmen akhir dan empat soal pembuktian dengan rubrik; glosarium, lembar ringkas, peta konsep dan rujukan. Progres, bookmark, tema dan bahasa tersimpan hanya di browser pengguna. Tanpa server, login, database, API AI atau analytics.

## Menjalankan
Dari `web/`, dengan Node.js 22 LTS atau lebih baru: `npm ci`, lalu `npm run dev`.

## Validasi lokal
| Perintah di `web/` | Isi |
|---|---|
| `npm run verify` | ESLint, Prettier, tes kontrak, Vitest (engine + aplikasi), TypeScript strict |
| `npm run build` | Build statis di `dist/` |
| `npm run test:browser` | Playwright pada preview subpath: beranda, pembaca, lab, latihan, overflow 320–1920 |
| `npm run test:quality` | Lighthouse (mobile, simulasi) dan axe pada 16 rute, tema terang dan gelap |

Lokal memakai Microsoft Edge; di CI set `PLAYWRIGHT_CHANNEL=chromium` setelah `npx playwright install --with-deps chromium`. Jalankan build sebelum tes browser.

## Struktur
- `web/src/engines` — engine murni: grammar (parse, analisis, penulisan ulang), mesin berbatas (LBA), membership (BFS berbatas).
- `web/src/workers` — Web Worker untuk Membership Explorer.
- `web/src/content` — bab (`chapters/`), kurikulum, kuis, glosarium, rujukan, derivasi kanonik.
- `web/src/components` — halaman, pembaca bab, lab, figur, ilustrasi.
- `web/src/routes.ts` — rute hash, redirect rute lama. `web/src/state/progress.ts` — progres v2 dan migrasi.
- `web/src/config/site.ts` — satu video YouTube (timestamp per bab opsional), nama presenter, portofolio, repository. Kosongkan bila belum ada; situs menampilkan status "belum tersedia".

## Dokumentasi
Status dan bukti: `docs/STATUS.md`, `docs/TEST_RESULTS.md`, `docs/VISUAL_VALIDATION.md`, `docs/ACADEMIC_VALIDATION.md`, `docs/SELF_REVIEW.md`, `docs/KNOWN_LIMITATIONS.md`, `docs/REFACTORING_REPORT.md`. Deployment ke GitHub Pages hanya dengan persetujuan pemilik: `docs/DEPLOYMENT.md`. Acuan desain: `references/AutomataLab_Concept01_Refined.html` (jangan diubah).
