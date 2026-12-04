# Rencana pengujian

Semua perintah dijalankan dari `web/` setelah `npm ci`. Jalankan `npm run build` sebelum tes browser atau kualitas.

| Lapisan | Perintah | Cakupan |
|---|---|---|
| Lint dan format | `npm run lint`, `npm run format:check` | ESLint, Prettier |
| Kontrak fondasi | `npm test` | Hash referensi, konfigurasi kosong, base relatif, workflow deploy manual, dokumen wajib |
| Unit | `npm run test:unit` | `engines.test.ts` (grammar, membership, LBA) dan `app.test.ts` (rute, migrasi, integritas konten, kuis vs engine, glosarium, rujukan, konfigurasi, pencarian) |
| Tipe | `npm run typecheck` | TypeScript strict |
| Gabungan | `npm run verify` | Semua di atas |
| Browser | `npm run test:browser` | Preview subpath sementara; `home`, `reader`, `labs`, `practice` (lihat skrip) |
| Kualitas | `npm run test:quality` | Lighthouse mobile simulasi (3 run, median) dan axe WCAG 2.2 AA pada 16 rute × tema terang dan gelap |
| Screenshot | `node scripts/screens.mjs OUTDIR WIDTHS "" ROUTES…` (`SHOT_DARK=1`, `SHOT_FULL=0`) | Bukti visual |
| Pembanding referensi | `node scripts/visual.mjs` | Geometri hero vs HTML acuan pada 7 lebar |

## Prinsip
- Hasil ditulis hanya setelah perintah dijalankan; format `PASS/FAIL/NOT_RUN/PARTIAL` + perintah + bukti.
- Perbaiki bug nyata, bukan melemahkan tes. Penyesuaian tes hanya bila tes salah membaca UI (mis. teks uppercase CSS, elemen lazy).
- Tes di CI memakai Chromium (`PLAYWRIGHT_CHANNEL=chromium`); lokal memakai Edge.
