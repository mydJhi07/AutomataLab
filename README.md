# AutomataLab

Understand the Logic Behind Computation.

Aplikasi pembelajaran statis yang memuat Foundations, Context-Sensitive Grammar, Unrestricted Grammar, Turing Machine dan Computational Complexity. Rute hash dapat dibuka langsung pada subpath GitHub Pages. Progres, bookmark dan jawaban tersimpan pada browser pengguna.

## Menjalankan proyek

Dari direktori `web`, gunakan Node.js 22 LTS terbaru atau Node 24 LTS dan jalankan `npm ci`, kemudian `npm run dev`. Beranda React tersedia pada URL lokal yang dikeluarkan Vite. Salinan prototipe untuk pembandingan tersedia di `prototype.html` pada server pengembangan.

## Validasi lokal

| Perintah di web | Hasil yang diperiksa |
|---|---|
| npm run verify | Tes Node untuk kontrak fondasi, URL, grammar, mesin, algoritma dan pemeriksaan TypeScript strict |
| npm run build | Artefak statis di dist, termasuk font dan ilustrasi lokal |
| npm run test:browser | Preview sementara pada subpath, tes Playwright untuk beranda, modul, latihan dan simulator |
| npm run test:quality | Lighthouse mobile simulasi serta pemindaian axe pada beberapa rute |
| npm audit | Advisory dependensi yang diketahui registry npm pada waktu pemeriksaan |

Pengujian browser lokal menggunakan Microsoft Edge. Pada CI, gunakan Chromium Playwright dengan `npx playwright install --with-deps chromium` dan set `PLAYWRIGHT_CHANNEL=chromium`. Jalankan build sebelum pengujian browser atau audit kualitas.

## Struktur

`web/src/content` menyimpan materi, glosarium dan latihan. `engines` mendefinisikan aturan komputasi. `components` menghubungkan engine dengan editor, pembaca dan kontrol. `config/site.ts` memuat satu konfigurasi video, timestamp, nama pengembang, portofolio, dan URL repository. Kosongkan nilai yang belum tersedia. `config/links.ts` memvalidasi tautan eksternal.

Acuan desain tersimpan di `references/AutomataLab_Concept01_Refined.html`. Build produksi hanya menyalin aset terpilih dari `web/public/art`. Workflow deployment memerlukan otorisasi manual pemilik. Status rilis, bukti pengujian dan kekurangan terbuka tercantum di `docs/STATUS.md`, `docs/TEST_RESULTS.md` dan `docs/ISSUE_REGISTER.md`.
