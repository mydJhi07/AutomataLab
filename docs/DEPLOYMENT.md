# GitHub Pages — hanya dengan persetujuan pemilik

Referensi resmi: https://vite.dev/guide/static-deploy.html dan https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site . Build memakai `base: './'` dan hash routing sehingga berjalan di subpath tanpa konfigurasi server. Web Worker membership di-bundle Vite sebagai file statis dan bekerja di Pages.

## Langkah (semua dilakukan atau disetujui pemilik)
1. Tinjau perubahan pada branch `refactor/csg-only` (`git status`, `git diff`). Isi `web/src/config/site.ts` bila URL video/portofolio/repository sudah ada.
2. Dari `web/`: `npm ci`, `npm run verify`, `npm run build`, `npm run test:browser`.
3. Commit dan push branch, buka pull request ke `main`; CI (`.github/workflows/ci.yml`) menjalankan verify, build dan tes browser Chromium.
4. Setelah merge: Settings → Pages → Source: GitHub Actions. Jalankan workflow manual **Deploy to GitHub Pages** dengan konfirmasi `RELEASE_APPROVED`. Workflow menolak artefak yang berisi `prototype.html`.
5. Buka URL yang dilaporkan deployment. Uji: `#/`, `#/learn/derive/walkthrough` (refresh langsung), keempat lab (termasuk Membership yang memuat worker), `#/learn/csg/6` (redirect), tema, bahasa, video/portofolio. Catat URL dan hasil di TEST_RESULTS.md, lalu ubah status menjadi LIVE_VERIFIED hanya bila semuanya lulus.

Alamat repository dan deployment tidak diubah oleh transformasi ini.
