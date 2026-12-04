# Validasi visual

Tanggal 4 Desember 2026. Desain Concept 01 Refined tetap menjadi acuan. Transformasi CSG mengganti **isi** (teks, statistik, ilustrasi bab, overlay hero), bukan sistem visualnya.

## Yang dipertahankan
Palet (paper #F5F1E5, ink #20221E, yellow, blue, purple, green), tipografi (Barlow Condensed, Space Grotesk, DM Sans, JetBrains Mono), border tebal, solid shadow, halftone/grid, topline, header, kartu modul berwarna, roadmap, stripe statistik, komposisi editorial, ilustrasi komputer retro (raster `hero.webp` yang sama), tema gelap.

## Yang berubah (disengaja)
| Area | Sebelum | Sesudah | Alasan |
|---|---|---|---|
| Hero | THINK / BEYOND / CODE | CONTEXT / CHANGES / EVERYTHING. | Keputusan pengguna |
| Ilustrasi hero | Teks "CAN A MACHINE SOLVE EVERY PROBLEM?", "P ⊆ NP", pita biner | Overlay SVG: "CAN CONTEXT CHANGE A SYMBOL?", layar αAβ → αγβ, pita ⊢ X X Y b Z, catatan \|u\| ≤ \|v\| | Ilustrasi sama, isi CSG |
| Stripe | 04 core modules / 10 experiments / 64 topics | 4 bab / 27 bagian / 4 lab / 48 soal (dihitung dari data) | Cakupan baru, angka nyata |
| Ilustrasi bab | SVG UG/TM/CC | SVG inline per bab CSG | Cakupan baru |
| Navigasi | Map sebagai menu tersendiri | Map berada di Resources | Struktur situs yang diminta |

## Geometri beranda vs referensi (Edge, CSS px, `node scripts/visual.mjs`)
| Lebar | Hero acuan (x,y,w,h) | Hero React | Ilustrasi acuan | Ilustrasi React |
|---|---|---|---|---|
| 320 | 14, 89, 292, 748 | 14, 102, 292, 757 | 16, 574, 288, 235 | 16, 597, 288, 235 |
| 390 | 14, 89, 362, 781 | 14, 102, 362, 768 | 16, 550, 358, 293 | 16, 551, 358, 292 |
| 430 | 14, 89, 402, 803 | 14, 102, 402, 816 | 16, 540, 398, 325 | 16, 566, 398, 325 |
| 768 | 18, 89, 732, 1162 | 18, 93, 732, 1151 | 46, 672, 676, 553 | 46, 665, 676, 553 |
| 1024 | 28, 101, 968, 546 | 28, 105, 968, 562 | 529, 191, 465, 380 | 529, 203, 465, 380 |
| 1440 | 88, 101, 1264, 615 | 88, 105, 1264, 633 | 744, 168, 606, 496 | 744, 180, 606, 496 |
| 1920 | 328, 101, 1264, 661 | 328, 105, 1264, 678 | 984, 191, 606, 495 | 984, 203, 606, 495 |

Lebar hero dan ukuran ilustrasi identik di semua lebar. Selisih vertikal 4–26 px berasal dari topline dua baris di layar sempit (pemilih bahasa) dan judul hero tiga baris yang lebih panjang. Screenshot: `docs/visual-comparison/reference-*.png` dan `react-*.png`.

## Bukti sebelum/sesudah
- Sebelum: `docs/csg-refactor/baseline/` (20 screenshot, 10 rute × 390/1440, diambil sebelum perubahan).
- Sesudah: `docs/csg-refactor/after/` (rute yang sama × 390/1440, ditambah `learn/derive/walkthrough` tema gelap).

## Inspeksi manual (screenshot dibaca satu per satu)
Beranda, Learn, keempat bab (termasuk 20 figur), keempat lab, Practice (bab dan akhir), Resources, Peta konsep, Video, About; terang dan gelap; 320, 390, 1440. Masalah yang ditemukan dan diperbaiki tercatat di SELF_REVIEW.md (Review 2).
