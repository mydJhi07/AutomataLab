# Validasi akademis

Tanggal: 4 Desember 2026. Dokumen ini membedakan apa yang **diperiksa mesin**, apa yang **diperiksa terhadap sumber daring**, dan apa yang **masih perlu diperiksa manusia**. Tidak ada kutipan halaman yang ditulis tanpa dibaca; karena itu materi merujuk buku pada tingkat karya, bukan nomor halaman.

## 1. Fakta yang dihitung oleh engine (tes otomatis, PASS)
| Klaim di materi/soal | Pemeriksaan | Lokasi tes |
|---|---|---|
| Derivasi terpendek aⁿbⁿcⁿ = (n² + 5n)/2 langkah; 7 untuk n = 2, 12 untuk n = 3 | `canonicalDerivation(n)` untuk n = 1..5, setiap langkah memakai `applicable` grammar asli | app.test.ts |
| Setiap langkah derivasi kanonik tidak memendekkan bentuk | panjang setelah ≥ sebelum | app.test.ts |
| aabbcc menempati 8 sel pita termasuk ⊢ ⊣ | `compile(lba)` | app.test.ts |
| LBA demo: 11 state, Γ berisi 9 simbol | `lba.states`, `lba.tapeAlphabet` | app.test.ts |
| CB → BC non-contracting tetapi tidak berbentuk αAβ → αγβ | `analyzeGrammar` | app.test.ts |
| Latihan urutan derivasi menampilkan 7 langkah | dihitung dari data, bukan konstanta | practice.browser.mjs |
| LBA menerima tepat aⁿbⁿcⁿ: cocok dengan predikat independen pada seluruh 29.524 kata atas {a,b,c} dengan panjang ≤ 9 | `engines.test.ts` | engines.test.ts |
| Membership Explorer sesuai predikat bahasa untuk semua kata panjang ≤ 7 dan tidak pernah REJECT tanpa jaminan non-contracting | `engines.test.ts` | engines.test.ts |

## 2. Rujukan
| ID | Rujukan | Status verifikasi | Catatan |
|---|---|---|---|
| mit | Sipser (2020), MIT OCW 18.404J | VERIFIED (halaman OCW diakses) | URL HTTPS |
| kuroda64 | Kuroda (1964), Information and Control 7(2) | VERIFIED_SECONDARY (DOI 10.1016/S0019-9958(64)90120-2 cocok dengan sumber sekunder) | Teorema NLBA ⇔ CSL dan masalah LBA |
| landweber63 | Landweber (1963), Information and Control 6(2) | VERIFIED_SECONDARY (DOI 10.1016/S0019-9958(63)90169-4) | Arah DLBA → CSL saja |
| immerman88 | Immerman (1988), SIAM J. Comput. 17(5) | VERIFIED_SECONDARY (DOI 10.1137/0217058) | Ketertutupan komplemen |
| szelepcsenyi88 | Szelepcsényi (1988), Acta Informatica 26(3) | VERIFIED_SECONDARY (DOI 10.1007/BF00299636) | Bukti independen |
| chomsky59 | Chomsky (1959), Information and Control 2(2) | BIBLIOGRAPHIC_ONLY (tanpa DOI di situs) | Hierarki dan Type 1 |
| shieber85 | Shieber (1985), Linguistics and Philosophy 8(3) | BIBLIOGRAPHIC_ONLY | Ketergantungan silang bahasa Jerman Swiss |
| myhill60 | Myhill (1960), WADD Technical Note 60-165 | BIBLIOGRAPHIC_ONLY | Asal model LBA |
| sipser, hmu, hu79, linz | Buku teks standar | BIBLIOGRAPHIC_ONLY | Dirujuk pada tingkat karya, tanpa nomor halaman |

Semua tautan bersifat HTTPS (diuji) dan dibuka dengan `rel="noopener noreferrer"`.

## 3. Koreksi yang dibuat selama transformasi
1. **Atribusi teorema CSG ⇔ LBA.** Versi awal menulis "Kuroda 1964; Landweber 1963" untuk teorema iff. Dikoreksi: iff untuk NLBA adalah Kuroda (1964); Landweber (1963) hanya membuktikan bahwa bahasa LBA deterministik context-sensitive.
2. **Jumlah langkah latihan urutan.** Teks lama menyebut 9 langkah untuk aabbcc; yang benar 7, kini dihitung dari engine.
3. **Membership PSPACE.** Pembahasan soal dibedakan antara masalah keanggotaan umum (G dan w sebagai input) yang PSPACE-complete dan keberadaan CSL tetap yang PSPACE-complete.
4. **Bentuk vs kelas bahasa.** Analyzer tidak lagi menyebut kelas bahasa; ia melaporkan bentuk paling ketat dan menjelaskan bahwa grammar berbentuk Type 1 bisa saja membangkitkan bahasa regular.
5. **CB → BC.** Materi dan analyzer menyatakan aturan ini non-contracting tetapi tidak kontekstual, lalu menunjukkan simulasinya dengan empat aturan kontekstual.
6. **Notasi rusak oleh huruf kapital CSS.** Gaya editorial uppercase mengubah w → W, δ → Δ, ε → Ε; notasi kini dikecualikan dari text-transform (bukti: tes browser dan screenshot).

## 4. Pemeriksaan manusia yang masih terbuka (MANUAL_PENDING)
- Telaah oleh dosen/asisten mata kuliah untuk 27 bagian dan 48 soal.
- Pencocokan buku teks per bab dan halaman bila diinginkan untuk sitasi lebih rinci.
- Telaah kualitas bahasa Inggris oleh penutur fasih.
