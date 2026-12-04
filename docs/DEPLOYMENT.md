# GitHub Pages — Phase 12, bukan sekarang

Referensi resmi: https://vite.dev/guide/static-deploy.html dan https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site . Relative `base: './'` dan hash routing dipilih untuk portabilitas; tes build di subpath sebelum rilis. Gunakan Node 22/24 LTS.

1. Pastikan Phase 11 lulus, reference prototype tidak dibundel di dist, URL nyata diisi atau blank state disetujui, lisensi ditentukan oleh pemilik, tidak ada secrets. Jalankan `npm ci`, verify, build.
2. Buat repository GitHub publik (nama yang disarankan: AutomataLab). Pastikan Anda mengizinkan source code dipublikasikan. Jangan push tanpa izin eksplisit. Repository root berisi web/ dan .github/workflows/.
3. Push branch main setelah persetujuan; Settings → Pages → Source: GitHub Actions.
4. Jalankan workflow manual `Deploy to GitHub Pages` setelah gate; isi konfirmasi `RELEASE_APPROVED`. Workflow menolak artefak jika preview prototipe masih terdapat di dist. Saat Phase 05 selesai, hapus sinkronisasi preview dari build produksi (dev-only boleh) dan pastikan dist bersih. Jangan bypass gate dengan menghapus pemeriksaan.
5. Buka URL yang dilaporkan deployment (misalnya https://USERNAME.github.io/AutomataLab/). Uji refresh hash routes, aset, simulator, video, portofolio, mobile; catat URL dan hasil.

CI berjalan hanya setelah lockfile dibuat; jika belum ada, npm ci harus gagal secara transparan. Deployment sengaja manual agar prototype tidak dipublikasikan tanpa izin. Setelah rilis disetujui, otomatisasi deploy main dapat dipertimbangkan.
