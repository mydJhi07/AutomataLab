# Kriteria penerimaan

| ID | Kriteria | Bukti |
|---|---|---|
| F04-01 | Referensi persis, hash match | test:foundation |
| F04-02 | Node kompatibel, dependencies terpasang, lockfile | node/npm version, npm install |
| F04-03 | Typecheck, build sukses | npm run verify/build |
| F04-04 | Shell dan prototype preview tersedia, route demo berfungsi | browser smoke |
| F04-05 | Static-only, URL kosong, workflow belum deploy | review konfigurasi |
| UI-01 | Semua route React parity baseline dan valid refresh hash | screenshot + E2E |
| UI-02 | 320/390/768/1024/1440 tanpa overflow tak disengaja | screenshot + DOM check |
| AC-01 | Empat modul menjawab seluruh pertanyaan asli | requirement matrix |
| AC-02 | 64 topik penuh, referensi valid, ID/EN setara | content audit |
| SIM-01 | Semua 10 lab sesuai kontrak | unit + browser test |
| SIM-02 | Loop/limit tidak disamakan dengan reject, undo/run/cancel konsisten | edge tests |
| QUIZ-01 | 80 soal, 20 per modul, pembahasan, pedoman uraian | inventory + review |
| VID-01 | Satu URL, embed opsional, fallback link, timestamp null valid | config & E2E |
| PORT-01 | Satu link HTTPS ke portofolio, About/footer, tab baru aman | E2E |
| SEC-01 | No XSS dari input, no eval, no secrets/auth/backend | review + hostile input tests |
| ACC-01 | Keyboard, focus, label, contrast, reduced motion | manual + axe |
| PERF-01 | Target Lighthouse performance ≥90 pada kondisi dicatat | report, bukan angka asumsi |
| REL-01 | Lockfile, test, build, static subpath, no preview prototype in final release | CI + dist review |
| REL-02 | Owner approve publication, GitHub Pages URL dan smoke | actual deployment evidence |

URL video/portofolio belum ada: blank state harus lulus; pemutaran dan tautan aktual tetap NOT_RUN sampai URL nyata tersedia. Jangan menyamarkan blocker. Tidak ada klaim 100% hanya karena build lulus.
