# Temuan terbuka

| Prioritas | Temuan | Kriteria penutupan |
|---|---|---|
| P1 | Push dan deploy belum disetujui pemilik | Pemilik memberi instruksi eksplisit; CI hijau; URL Pages diuji (refresh hash, aset, lab) |
| P2 | Telaah akademis manusia dan telaah bahasa Inggris belum dilakukan | Catatan telaah dosen/penutur di ACADEMIC_VALIDATION.md |
| P2 | Uji pembaca layar dan perangkat fisik belum dilakukan | NVDA/VoiceOver pada beranda, satu bab, LBA, kuis |
| P3 | URL video, timestamp, portofolio, repository, presenter belum ada | Pemilik mengisi `web/src/config/site.ts`; tes konfigurasi diperbarui |
| P3 | Lighthouse: TBT ≈ 210 ms, Max Potential FID 370–400 ms, unused JS ≈ 33 KiB | Opsional: memecah chunk utama lebih lanjut |
| P3 | Class lama di `editorial.css` yang tidak lagi dipakai | Opsional: pemangkasan dengan pemeriksaan visual |

Ditutup pada transformasi ini: semua temuan P1 lama tentang modul UG/TM/CC (cakupan dihapus), audit bahasa simulator (empat lab bilingual dan diuji), audit visual per rute (VISUAL_VALIDATION.md), metadata Git (repo ada di branch `refactor/csg-only`).
