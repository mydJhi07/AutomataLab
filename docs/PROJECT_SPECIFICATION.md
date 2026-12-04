# Spesifikasi proyek

> Cakupan diperbarui 4 Desember 2026 oleh keputusan pengguna "AUTONOMOUS END-TO-END CSG TRANSFORMATION". Cakupan empat modul (CSG, Unrestricted Grammar, Turing Machine, Computational Complexity) beserta target 64 topik, 10 lab dan 80 soal **tidak berlaku lagi**. Riwayatnya ada di Git (`eb02387`) dan `docs/CSG_REFACTOR_PLAN.md`.

## Tujuan
AutomataLab adalah platform belajar statis yang hanya membahas **Context-Sensitive Grammar (CSG)**. Prinsip: *Simplify the scope. Deepen the knowledge. Improve the experience.* Bahasa Indonesia utama, Inggris lengkap sebagai pilihan.

## Empat pertanyaan, empat bab
| Bab | Rute | Pertanyaan | Bagian |
|---|---|---|---|
| 01 Understanding CSG | `#/learn/understand` | Apa itu CSG? | 7 |
| 02 Grammar Comparison | `#/learn/compare` | Apa beda Regular, CFG, dan CSG? | 6 |
| 03 Production Rules and Derivation | `#/learn/derive` | Bagaimana aturan produksi CSG bekerja? | 7 |
| 04 Linear Bounded Automata | `#/learn/recognize` | Mesin apa yang mengenali CSL dan bagaimana caranya? | 7 |

Total 27 bagian. Alur belajar: Understand → Compare → Derive → Recognize. Materi pendukung yang dipertahankan: grammar regular dan FA, CFG dan PDA, hierarki Chomsky, pengantar singkat mesin Turing (sebagai dasar LBA), dan penyebutan Type 0. Materi UG, TM penuh, halting, Turing Test dan kompleksitas dihapus.

## Struktur situs
Home · Learn (4 bab) · Laboratory · Practice · Video · Resources (Concept Map, Glossary, Cheat Sheet, References) · About. Rute lama dialihkan atau menampilkan pemberitahuan pensiun (lihat `web/src/routes.ts`).

## Laboratorium (4)
| ID | Lab | Inti |
|---|---|---|
| analyzer | Grammar Rule Analyzer | Per aturan: panjang, dekomposisi αAβ → αγβ, non-contracting, context-free; bentuk paling ketat grammar |
| derive | Derivation Studio | Pilih aturan dan posisi kemunculan, highlight konteks/target, undo, target dan jalan buntu |
| lba | LBA Simulator | LBA deterministik nyata untuk aⁿbⁿcⁿ dengan penanda ⊢ ⊣, step/run/undo/batas langkah, tabel transisi |
| membership | Membership Explorer | BFS di Web Worker: ACCEPT, REJECT (hanya bila grammar non-contracting), UNKNOWN (batas sumber daya) |

## Latihan
48 soal berpembahasan (12 per bab; beginner/intermediate/advanced; 9 jenis), asesmen akhir 12 soal, latihan mencocokkan, latihan mengurutkan derivasi, dan 4 soal pembuktian dengan rubrik dan solusi. Jumlah 48 berada dalam rentang 40–60 yang diminta.

## Integrasi pemilik
Satu video YouTube untuk seluruh kursus (`site.lecture.youtubeUrl`), timestamp opsional per bab (`understand`, `compare`, `derive`, `recognize`; `null` bila belum ada), satu portofolio dan URL repository. Semua nilai kosong sampai pemilik memberikannya; halaman menampilkan status jujur.

## Batas tetap
Statis, GitHub Pages, hash routing, `base: './'`. Tanpa server, database, login, admin, API AI, analytics pihak ketiga. Preferensi dan progres hanya di localStorage perangkat pengguna. Tidak ada eval atau innerHTML dari input pengguna.
