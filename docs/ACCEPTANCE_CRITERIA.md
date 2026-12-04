# Kriteria penerimaan — cakupan CSG

Diperbarui 4 Desember 2026. Kriteria empat modul lama (64 topik, 10 lab, 80 soal) diganti oleh keputusan pengguna. Status terbaru ada di `docs/STATUS.md` dan `docs/TEST_RESULTS.md`.

| ID | Kriteria | Bukti |
|---|---|---|
| SC-01 | Hanya CSG: tidak ada modul, lab, soal, peta atau pencarian UG/TM/CC | app.test.ts (search), home.browser.mjs ('salesman' tidak ditemukan) |
| SC-02 | Empat bab menjawab empat pertanyaan, alur Understand → Compare → Derive → Recognize | ACADEMIC_COVERAGE_MATRIX.md, home/reader browser |
| SC-03 | Rute lama dialihkan atau diberi pemberitahuan; tidak ada halaman kosong | app.test.ts routes, home.browser.mjs |
| SC-04 | Migrasi localStorage aman: kunci lama tidak dihapus, data tidak terkait tidak disentuh, tidak ada `localStorage.clear()` | app.test.ts, reader/home browser |
| CT-01 | 27 bagian bilingual lengkap, markup seimbang, referensi valid | app.test.ts, reader.browser.mjs |
| CT-02 | 40–60 soal berpembahasan, tiga level, ≥ 8 jenis, asesmen akhir, pembuktian dengan rubrik per bab | app.test.ts, practice.browser.mjs |
| LAB-01 | Empat lab berfungsi sesuai SIMULATOR_SPECIFICATION.md | engines.test.ts, labs.browser.mjs |
| LAB-02 | Batas langkah/node tidak disamakan dengan reject | engines.test.ts, labs.browser.mjs |
| UI-01 | Identitas desain dipertahankan (palet, tipografi, border, solid shadow, manga, hero komputer) | VISUAL_VALIDATION.md |
| UI-02 | Tanpa horizontal overflow halaman 320–1920 | home.browser.mjs (20 rute × 7 lebar) |
| ACC-01 | axe WCAG 2.2 AA nol pelanggaran, tema terang dan gelap | quality.mjs → ACCESSIBILITY.json |
| PERF-01 | Lighthouse performance ≥ 90 pada kondisi yang dicatat (target, bukan jaminan) | PERFORMANCE.json |
| SEC-01 | Tanpa eval, innerHTML dari input, secrets, backend; link eksternal aman | review kode, app.test.ts |
| VID-01 | Satu video; empty state jujur; timestamp hanya bila valid | app.test.ts, home.browser.mjs |
| REL-01 | verify, build, tes browser lulus; dist tanpa prototipe | TEST_RESULTS.md |
| REL-02 | Pemilik menyetujui push dan deploy; URL publik diuji | NOT_RUN sampai ada persetujuan |
