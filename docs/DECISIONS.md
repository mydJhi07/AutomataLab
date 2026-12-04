# Decision log

- D01 (user approved): desain Concept 01 Refined, tidak perlu empat alternatif.
- D02 (user requested): tanpa database/backend, GitHub, satu video YouTube dan tempat link portofolio.
- D03 (recommended): React/TypeScript/Vite, hash routing, GitHub Pages, static data/localStorage; tidak ada layanan eksternal tambahan.
- D04 (foundation): skeleton React sengaja menampilkan status dan link preview asli, bukan migrasi UI penuh. Preview generated dari referensi, tidak commit hasil salin. Rilis final harus menghapus preview dari dist.
- D05 (foundation): relative base `./` untuk root/subpath; deploy workflow manual dan belum boleh dijalankan. Paket dependency starter dipin, lockfile harus dibuat saat npm install tersedia dan kompatibilitas diverifikasi. Font/CSS dari referensi, dependency tambahan seperti KaTeX/Tailwind/Motion/Recharts/Vitest/Playwright hanya dipasang sesuai fase.
- D06 (pending): nama pemateri, URL YouTube, timestamp, nama/URL portofolio, URL repo, lisensi publik. Jangan menetapkan lisensi pengguna tanpa persetujuan. Semua blank kecuali yang sudah disediakan.

- D07: Vite dipin 7.3.8 untuk remediasi advisory pada major 7 yang kompatibel dengan plugin React proyek.
- D08: Sumber hero tetap dipertahankan dalam resolusi asli. Browser dapat memilih turunan WebP 480 atau 800 piksel untuk layar kecil.
- D09: Tes browser produksi menggunakan preview sementara pada loopback dan subpath. Deployment tetap manual.

## Transformasi CSG (4 Desember 2026)
- D10 (user): Cakupan hanya Context-Sensitive Grammar; empat bab menjawab empat pertanyaan; modul UG/TM/CC dan tujuh lab terkait dihapus. Menggantikan target 64 topik / 10 lab / 80 soal.
- D11 (user): Hero "CONTEXT CHANGES EVERYTHING." dan roadmap Understand → Compare → Derive → Recognize. Ilustrasi komputer yang disetujui dipertahankan dengan overlay SVG CSG, bukan digambar ulang.
- D12: Rute bab memakai slug (`understand`, `compare`, `derive`, `recognize`) dan slug bagian, bukan nomor; rute lama dipetakan ke bagian setara atau halaman pensiun (bukan 404).
- D13: Progres disimpan di `automatalab.progress.v2` dengan migrasi satu kali; kunci v1 tidak dihapus agar rollback ke versi lama tetap aman.
- D14: Membership Explorer berjalan di Web Worker dengan batas node; REJECT hanya untuk grammar non-contracting, selain itu UNKNOWN.
- D15: LBA Simulator adalah mesin deterministik nyata untuk aⁿbⁿcⁿ, bukan editor LBA umum; keterbatasan ini dinyatakan di materi dan KNOWN_LIMITATIONS.md.
- D16: 48 soal (12 per bab) dipilih dalam rentang 40–60 yang diminta, ditambah 4 pembuktian berrubrik.
- D17: KaTeX dimuat malas untuk menjaga chunk utama ≈ 126 kB gzip.
- D18: Notasi formal dikecualikan dari text-transform uppercase gaya editorial, karena huruf kapital mengubah makna simbol (w/W, δ/Δ, ε/Ε).
- D19: Audit axe dijalankan untuk tema terang dan gelap.
- D20: Tidak ada commit, push atau deploy; status akhir RELEASE_READY_LOCAL sampai pemilik memberi instruksi.
- D21 (user, 4 Desember 2026): Teks dekoratif dihapus: topline "F.L.A. / FIELD NOTES ON CONTEXT-SENSITIVE GRAMMAR" dan "VOL. 02 — TYPE-1 GRAMMARS ◆ OPEN ACCESS" (topline kini hanya pemilih bahasa), label kecil berkotak kuning di beranda dan halaman utama (Context-Sensitive Grammar / Type 1, 01 / Belajar … 06 / About), footer "Context changes everything." dan "About & Credits ↗". Bila URL portofolio kosong, tidak ada teks yang ditampilkan (menggantikan "Portofolio belum tersedia"); tautan muncul otomatis setelah URL diisi.
- D22 (4 Desember 2026): Tes konfigurasi tidak lagi mewajibkan URL kosong. URL video, portofolio dan repository boleh kosong atau HTTPS yang valid (YouTube harus dikenali `youtubeId`); timestamp `null` atau bilangan bulat ≥ 0. Tanpa perubahan ini, mengisi URL asli akan menggagalkan `npm run verify` dan workflow deploy. Diuji dengan contoh URL sementara lalu dikembalikan.
