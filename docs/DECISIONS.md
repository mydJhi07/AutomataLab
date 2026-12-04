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
