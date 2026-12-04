# Hasil pengujian lokal

| Pemeriksaan | Status | Bukti dan cakupan |
|---|---|---|
| npm run verify | PASS | 19 tes Node dan TypeScript strict. Manifest SHA-256 mencakup referensi desain. |
| LBA | PASS | Semua 1.093 string atas a,b,c hingga panjang enam dibandingkan dengan predikat bahasa independen. Head diperiksa pada setiap langkah. |
| Palindrom | PASS | 255 string biner hingga panjang tujuh dibandingkan dengan reversal. |
| Unary addition | PASS | 36 pasangan panjang operand nol hingga lima beserta input tanpa separator dan separator ganda. |
| Build statis | PASS | Vite 7.3.8, base relatif, font lokal, chunk per rute, artefak di web/dist. |
| Browser kurikulum | PASS | 64 submateri, dua bahasa, jawaban knowledge check, bookmark dan persistensi. Seluruh 80 soal dijawab melalui UI dan diuji terhadap kunci tersimpan. |
| Browser navigasi dan lab | PASS | 15 rute pembaca pada 7 viewport; 10 lab pada 7 viewport; 8 alur interaksi lab. Beranda diperiksa pada tujuh viewport. |
| Audit dependensi | PASS | npm audit melaporkan nol advisory sesudah Vite ditingkatkan ke 7.3.8. |
| Aksesibilitas otomatis | PASS | Hasil per rute ada pada ACCESSIBILITY.json. Pengujian screen reader dan audit manual menyeluruh MANUAL_PENDING. |
| Performa | PASS pada pengukuran | PERFORMANCE.json mencatat waktu, browser, kondisi dan skor aktual. Variasi skor antarrun mungkin terjadi. |
| Deployment GitHub | NOT_RUN | Publikasi memerlukan persetujuan pemilik. |

Tes browser pada build produksi menggunakan preview sementara di loopback dan prefix /AutomataLab/. Tes kunci soal memastikan konsistensi data dan UI; review kebenaran akademis independen masih MANUAL_PENDING.

## Verifikasi build lokal 4 Desember 2026

PASS untuk build produksi, ESLint, Prettier, TypeScript, 19 tes Node dan 7 tes Vitest. Pada build ini Playwright memverifikasi 80 soal Inggris, persistensi nilai setelah refresh, pergantian bahasa, pencocokan empat pasangan, pengurutan derivasi dan delapan rute Inggris. Label aksesibel pilihan pasangan diperbaiki di GuidedExercises.tsx. Lighthouse mencatat 97/100/100/100 dan axe mencatat nol temuan pada sebelas rute yang dipindai. Bukti pengukuran berada dalam PERFORMANCE.json dan ACCESSIBILITY.json. Gate rilis PARTIAL. Review akademis per contoh dan soal, inspeksi visual per rute, dan uji pembaca layar manual masih terbuka. Publikasi NOT_RUN.

## Regresi akhir lokal, 4 Desember 2026

Sesuai permintaan pemilik untuk langsung ke langkah 4, seluruh perintah berikut dijalankan berurutan dari `web` pada satu build produksi. Hasil akhir proses 0.

| Perintah | Hasil |
|---|---|
| `npm run verify` | PASS. ESLint, Prettier, 19 tes Node, 7 tes Vitest dan TypeScript. |
| `npm run build` | PASS. Vite 7.3.8 menghasilkan `web/dist`. |
| `npm run test:browser` | PASS. Lima suite pada subpath /AutomataLab/. Tata letak 15 rute pada tujuh lebar layar, 70 kombinasi viewport/rute lab, delapan alur lab interaktif, 64 submateri bilingual, 80 soal, progres, bookmark, pencocokan dan pengurutan derivasi. |
| `npm run test:quality` | PASS. Beranda mencapai 97 performa, 100 aksesibilitas, 100 praktik terbaik dan 100 SEO pada run dengan performa median dari tiga simulasi mobile. Axe mencatat nol pelanggaran pada sebelas rute. |

Bukti pengukuran tersedia di PERFORMANCE.json dan ACCESSIBILITY.json. Seluruh skenario regresi lulus sesudah perbaikan label latihan pencocokan. Tidak diperlukan perubahan kode tambahan dalam putaran ini. Gate regresi PASS. Gate rilis keseluruhan PARTIAL karena telaah akademis, pemeriksaan visual per rute, kelengkapan bahasa pada cabang kesalahan, dan uji aksesibilitas manual masih terbuka. Publikasi NOT_RUN.