# Tiga self-review

Dilakukan 4 Desember 2026 oleh pengembang (Claude Code) atas build lokal. Ini **bukan** pengganti telaah dosen atau pengguna nyata.

## Review 1 — Akademis
Metode: membaca ulang 27 bagian dan 48 soal untuk klaim sensitif (atribusi teorema, kompleksitas, determinisme LBA, ε), lalu mencocokkan fakta numerik dengan engine.

| Temuan | Tindakan | Status |
|---|---|---|
| Teorema CSG ⇔ NLBA diatribusikan ke "Kuroda 1964; Landweber 1963" | Iff = Kuroda; Landweber hanya arah DLBA → CSG | FIXED |
| Pembahasan soal PSPACE mencampur masalah umum dan bahasa tetap | Dibedakan secara eksplisit | FIXED |
| Latihan urutan menyebut 9 langkah | Dihitung dari engine: 7 | FIXED |
| Huruf kapital CSS merusak notasi (w → W, δ → Δ, ε → Ε) | Notasi dikecualikan dari text-transform | FIXED |
| "DLBA dan NLBA terbukti setara" | Hanya muncul sebagai sisi *salah* dari miskonsepsi | OK |
| CB → BC disebut kontekstual | Materi menyatakan non-contracting, bukan kontekstual, dengan simulasi 4 aturan | OK |
| Bentuk grammar vs kelas bahasa | Analyzer menyebut "bentuk paling ketat" + catatan | OK |
| Halting disebut di Bab 04 | Wajar: menjelaskan mengapa membership TM tidak decidable sedangkan LBA decidable | OK |
| Sitasi halaman buku | Tidak dibuat (tidak dibaca dalam sesi) | MANUAL_PENDING |

## Review 2 — UX dan visual
Metode: screenshot terang/gelap pada 320, 390, 1440 (dan 7 lebar otomatis untuk overflow), keyboard, tema, bahasa.

| Temuan | Tindakan | Status |
|---|---|---|
| Hero lama berisi teks non-CSG (P ⊆ NP, "CAN A MACHINE SOLVE…", pita biner) | Overlay SVG CSG di atas ilustrasi yang sama | FIXED |
| Tombol bergetar saat pointer di tepi (hover translate) | Area hover diperluas dengan ::after | FIXED |
| Peta konsep: label tepi tertutup node, panah inklusi 40 px | Label dua baris, marker ukuran tetap | FIXED |
| Tombol Ulangi nonaktif tampil sebagai kotak abu kosong | Hanya ditampilkan setelah ada jawaban | FIXED |
| Kontras gelap: kotak berwarna, callout lab, simbol inline, aturan nonaktif | Warna latar/teks gelap disesuaikan; axe gelap 0 | FIXED |
| Overflow 320 px dari `code.sym` panjang | Pembungkusan di teks artikel/soal | FIXED |
| Nomor sel pita LBA terpotong | Padding ditambah | FIXED |
| Judul contoh berisi notasi ter-uppercase | Judul contoh tidak di-uppercase; judul bagian memakai backtick | FIXED |
| TOC dark: item aktif kontras rendah | Item aktif berlatar kuning/teks gelap | FIXED |
| Mode presentasi dimulai di dasar halaman (tombol ada di akhir) | Presentasi mulai dari judul pertama; tes otomatis ditambahkan | FIXED |

## Review 3 — QA dan keamanan
| Pemeriksaan | Hasil |
|---|---|
| `eval`, `new Function`, `dangerouslySetInnerHTML`, `innerHTML` di `web/src` | Tidak ada (grep) |
| Input grammar bermusuhan (`<script>`, simbol multi-code-point) | Diperlakukan sebagai simbol inert atau ditolak (engines.test.ts) |
| Anchor resources dari hash | Divalidasi `/^[a-z0-9-]{1,40}$/`, lainnya dialihkan |
| Link eksternal | HTTPS saja (tes) dan `rel="noopener noreferrer"` |
| localStorage | Tidak ada `clear()`; kunci lama dipertahankan; data korup diabaikan (tes) |
| Pencarian berat | Membership di Web Worker dengan batas node dan cancel |
| Rute hostile / unknown | Halaman not found (tes) |
| `npm audit` | 0 kerentanan |
| Prototipe referensi di `dist` | Tidak ada |
| Pembaca layar nyata (NVDA/VoiceOver) | NOT_RUN — hanya axe dan label ARIA yang diperiksa |
