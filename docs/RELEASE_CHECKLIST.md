# Checklist rilis — transformasi CSG

- [x] `npm run verify` lulus (lint, format, 6 tes fondasi, 51 tes unit, typecheck).
- [x] `npm run build` lulus; `dist` tanpa prototipe referensi.
- [x] `npm run test:browser` lulus pada subpath `/AutomataLab/` (25 pemeriksaan, termasuk overflow 320–1920).
- [x] `npm run test:quality`: axe 0 pelanggaran (terang + gelap); Lighthouse dicatat di PERFORMANCE.json.
- [x] `npm audit`: 0 kerentanan.
- [x] Hash referensi desain tidak berubah.
- [x] Dokumentasi diperbarui (README, scope, validasi akademis, hasil tes, validasi visual, keterbatasan, laporan refaktor, self-review, STATUS, DECISIONS).
- [x] Konfigurasi pemilik kosong dan tampil jujur.
- [ ] Pemilik meninjau perubahan dan memutuskan commit.
- [ ] Pemilik menyetujui push ke GitHub dan menjalankan CI.
- [ ] Pemilik menjalankan workflow deploy manual (`RELEASE_APPROVED`).
- [ ] Uji URL publik: refresh rute hash, aset, empat lab, worker membership, video/portofolio bila diisi.

Status: **RELEASE_READY_LOCAL**. Bukan LIVE_VERIFIED.
