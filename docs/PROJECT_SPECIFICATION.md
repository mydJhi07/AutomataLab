# Spesifikasi proyek

## Tujuan
Website pembelajaran Formal Language and Automata / Theory of Computation yang menjelaskan definisi, perbedaan teori, mekanisme, contoh, analogi, eksperimen, batasan, latihan dan referensi. Bahasa Indonesia utama dan Inggris sebagai pilihan lengkap pada rilis.

## Scope
4 modul: CSG, Unrestricted Grammar, Turing Machine, Computational Complexity; pendahuluan Foundations. Target 64 topik (8+12+10+16+18). Target 80 latihan (20 per modul: 6 dasar, 8 menengah, 6 lanjutan). Sepuluh lab. Rute: home, learn, learn/:id, lab, lab/:id, videos, practice, practice/:id, map, resources, about. Pencarian global, tema, presentasi, progres, bookmark, glossary, references, bilingual. Catatan dan cetak P2.

## Integrasi
Satu video YouTube milik kelompok, satu player utama di `/videos`, chapter opsional per modul (csg, ug, tm, cc), tautan dari materi. Satu portofolio di About dan footer. Link kosong = belum tersedia; jangan gunakan video pihak ketiga sebagai placeholder. Konfigurasi statis `web/src/config/site.ts`. Tidak ada pengunggahan video dari website, login, panel admin atau database. Progres tidak disinkronkan antarperangkat.

## Prioritas
P0: kurikulum lengkap, desain approved, simulator yang berfungsi, kuis, navigasi/responsif, video dan portofolio, pencarian, rumus, GitHub Pages. P1: bilingual, dark mode, presentation mode, progres, bookmark, glossary, aksesibilitas/reduced motion. P2: catatan lokal, cetak, shortcut tambahan. Semua P0/P1 termasuk target rilis; P2 jika tidak menghambat.

## Baseline vs final
HTML acuan sudah menampilkan rute, desain dan demo; 64 topik terdaftar, bukan 64 pelajaran lengkap. 12 soal contoh, bukan 80. LBA demo khusus, Turing Test skenario, simulator lain harus diuji ulang. Jangan mengklaim seluruh target selesai sebelum tes dan audit.
