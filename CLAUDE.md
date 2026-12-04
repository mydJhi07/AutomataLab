# AutomataLab — kontrak pengembangan untuk Claude Code

## Otoritas
- Keputusan pengguna terbaru > dokumen spesifikasi > referensi HTML untuk visual. Jika konflik teori, gunakan rujukan akademis, catat koreksi, jangan salin kesalahan prototipe.
- Baca semua `docs/` dan `references/AutomataLab_Concept01_Refined.html`. Jangan ubah file referensi. Periksa SHA-256.
- Desain sudah disetujui: jangan membuat alternatif, jangan ganti hero, palet, tipografi, komposisi editorial, manga, border atau solid shadow tanpa permintaan. Perbaikan aksesibilitas dan responsivitas boleh dengan bukti sebelum/sesudah.

## Batas proyek
Cakupan sejak 4 Desember 2026: hanya Context-Sensitive Grammar (4 bab: understand, compare, derive, recognize), lihat `docs/PROJECT_SPECIFICATION.md`. Hero CSG ("CONTEXT CHANGES EVERYTHING.") adalah keputusan pengguna, bukan redesign. React + TypeScript + Vite, statis, GitHub Pages. Satu video YouTube untuk seluruh kursus; timestamps per bab opsional; satu portofolio. Tanpa server, database, auth, admin, API AI, analytics pihak ketiga. Preferensi lokal, jangan simpan data pribadi. Semua link kosong tampil sebagai status jujur, tidak ada identitas, video, nilai atau URL fiktif.

## Cara bekerja
1. Audit keadaan aktual repo, file dan dependensi sebelum mengedit. Gunakan Git diff, jangan overwrite perubahan pengguna. Jangan menghapus file penting, jangan melakukan reset destruktif.
2. Baca fase aktif di `docs/DEVELOPMENT_ROADMAP.md` dan gate di `docs/ACCEPTANCE_CRITERIA.md`. Kerjakan hanya fase yang diminta. Buat rencana kecil, implementasi, tes, dokumentasikan.
3. Pisahkan engine murni dari UI. Tipe ketat, input tervalidasi, tidak gunakan eval, innerHTML dari input pengguna, atau secret di frontend. Escape konten yang perlu; link HTTPS terverifikasi dan external link rel=noopener noreferrer. Worker/batas langkah untuk pencarian berat.
4. Jaga seluruh fitur acuan. Jangan menganggap demo sebagai engine umum atau kurikulum penuh. Hapus iframe preview dari rilis ketika semua route React telah menggantikan baseline, bukan sebelum parity tercapai.
5. Lakukan tes unit, integrasi, browser, keyboard, aksesibilitas sesuai fase. Tes nyata, bukan klaim. Status PASS/FAIL/NOT_RUN/PARTIAL dengan bukti perintah. Jangan lanjut fase tanpa gate atau persetujuan eksplisit.
6. Update `docs/STATUS.md` dan `docs/DECISIONS.md` setelah setiap batch. Laporkan file, tes, hasil, risiko, blocker, langkah pengguna. Jangan commit/push/deploy tanpa instruksi pengguna; jangan memasang layanan eksternal.

## Definition of done akhir
Empat pertanyaan CSG terjawab; 27 bagian yang benar-benar berisi materi, 4 lab berfungsi sesuai lingkup, 40–60 soal dengan pembahasan (saat ini 48) dan pembuktian berrubrik, bilingual setara, satu video dan portofolio valid setelah URL diberikan. Tidak ada regresi visual dari Refined, no unexpected horizontal overflow 320–1440, validasi rute hash di GitHub Pages, build dan tes lulus. Ukur Lighthouse pada kondisi yang dilaporkan, target ≥90, bukan jaminan.
