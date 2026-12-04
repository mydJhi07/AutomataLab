# Laporan refaktor — dari empat modul ke CSG saja

Branch `refactor/csg-only` dari `main @ eb02387`. Semua perubahan masih di working tree (belum di-commit, sesuai CLAUDE.md).

## Ringkasan angka
- File terlacak di `web/`: 55 berubah, 34 di antaranya dihapus; ±2.400 baris ditambah dan ±6.750 baris dihapus pada file lama.
- File baru: bab (`content/chapters/*`), kurikulum, kuis, derivasi, rujukan, teks LBA, rute, state progres, engine membership + worker, komponen lab/figur/seni, `csg.css`, dan tes baru.
- Bundle: chunk utama 126 kB gzip; KaTeX (77 kB gzip) dan setiap lab/bab dimuat sesuai kebutuhan.

## Dihapus
- Konten: `ug.ts`, `tm.ts`, `cc.ts`, `foundations.ts`, `csg.ts`, `lessons.ts`, `chapters.ts`, `catalog.ts`, `questions*.ts`, `exercises.ts`, `experiments.ts`, `readings.ts`, `assessment.ts`, `english-notes.ts`.
- Engine: `challenges.ts` (TSP, subset sum, graph coloring, growth), `bit-demo.ts`.
- Komponen: `Challenges`, `MachineLab`, `TransitionDiagram`, `Lesson`, `ChapterFormula`, `GuidedExercises`, `ProofExercises`, `StudyProgress`.
- Aset: `public/art/chapter-0..3.svg`.
- Tes lama yang menguji fitur terhapus: `machines.test.mjs`, `grammar-links.test.mjs`, `persistence.test.ts`, `curriculum.browser.mjs`, `english.browser.mjs` (cakupannya yang masih relevan dipindahkan ke `engines.test.ts`, `app.test.ts` dan skrip browser baru).

## Dipertahankan dan diperluas
- `engines/grammar.ts`: ditambah dekomposisi kontekstual, peran highlight, analisis per aturan.
- `engines/machine.ts`: TM generik berbatas tetap ada sebagai dasar LBA; preset TM dihapus; program LBA berpenanda ujung dengan penjaga penanda.
- Fitur: pencarian, tema, bahasa, presentasi, progres/bookmark (skema baru + migrasi), glosarium, rujukan, video, about.
- Desain: `editorial.css` tidak diganti; `csg.css` menambah komponen baru dengan token yang sama.

## Rute
| Lama | Baru |
|---|---|
| `#/learn/csg`, `#/learn/foundation` | `#/learn` |
| `#/learn/csg/N`, `#/learn/foundation/N` | bagian yang setara (peta di `state/progress.ts`) |
| `#/learn/ug\|tm\|cc[/N]`, `#/practice/ug\|tm\|cc` | halaman "Materi ini telah dipensiunkan" |
| `#/lab/tm\|halting\|turingtest\|complexity\|tsp\|subset\|color` | halaman pensiun |
| `#/practice/csg` | `#/practice` |
| `#/video` | `#/videos` |
| `#/glossary` | `#/resources/glossary` |

## Penyimpanan
Kunci baru `automatalab.progress.v2` (`{read, saved}`) dan penanda `automatalab.migrated.v2`. Migrasi satu kali membaca `automatalab.read.*`/`automatalab.saved.*` untuk modul csg dan foundation; kunci lama tidak dihapus dan kunci modul lain tidak disentuh. `al-dark` dan `automatalab.lesson-language` tetap.
