# Rencana pengujian

Phase 04: `node --version`, `npm --version`, `npm install`, `npm run test:foundation`, `npm run typecheck`, `npm run build`, `npm run preview`. Smoke shell dan prototype.html. Tes browser nyata jika tersedia. Catat perintah, versi, hasil.

Phase 05: Playwright untuk navigasi, reload, back/forward, unknown route, menu mobile, search, light/dark, presentation, progress, placeholder URL. Screenshot baseline/refactor pada 1440/1024/768/390/320. Tidak ada console error, broken asset, overflow page. Tape dapat overflow dalam panel sengaja. Rute hash baseline: 8 top-level termasuk home, 5 learn detail, 10 lab detail, 4 practice detail = 27.

Phase 06–08: unit test engine dengan expected trace yang independen; input kosong, invalid, cap, cancellation, reset, terminal state, nondeterminisme jika didukung; audit 64 topik/80 soal; pisahkan hitung operasi dengan wall time; uji contoh positif/negatif. Gunakan Vitest dan Playwright setelah dependency diverifikasi. Jangan install paket berat yang belum diperlukan.

Phase 09–11: uji localStorage blocked/corrupt, persistent theme/progress, versi data, bilingual lengkap, XSS payload pada parser/URL, external link safety, link video kosong dan valid; uji network gagal tanpa mematahkan konten; no YouTube load saat URL kosong. Uji keyboard, screen reader labels, contrast, prefers-reduced-motion; Lighthouse dengan perangkat/setting dicatat. Build static di subpath dan uji direct hash route. Jangan publish preview prototype dalam rilis final. Release gate memerlukan persetujuan pengguna.

## Format hasil
`ID | PASS/FAIL/NOT_RUN/PARTIAL | command & actual evidence | issue | next action`. Screenshot, logs dan hasil tes nyata; jangan menulis hasil tanpa menjalankan. Ketidaktersediaan tool bukan PASS.
