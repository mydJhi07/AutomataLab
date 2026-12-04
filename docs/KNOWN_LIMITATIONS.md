# Keterbatasan yang diketahui

1. **LBA Simulator khusus aⁿbⁿcⁿ.** Ini mesin deterministik nyata untuk satu bahasa, bukan editor LBA umum atau simulator nondeterministik. Materi menjelaskan bahwa NLBA diperlukan untuk kelas CSL secara umum.
2. **Membership Explorer berbasis BFS dengan batas.** Untuk grammar non-contracting hasilnya pasti bila ruang pencarian habis; bila batas node tercapai hasilnya UNKNOWN. Untuk grammar contracting (Type 0) REJECT tidak pernah diklaim. Panjang target ≤ 24 simbol.
3. **Simbol grammar satu karakter.** Nonterminal/terminal multi-karakter seperti `S1` tidak didukung; aturan dibaca per code point.
4. **Bentuk, bukan kelas bahasa.** Analyzer melaporkan bentuk aturan paling ketat; menentukan kelas bahasa minimal secara umum tidak decidable.
5. **Rujukan buku tanpa halaman.** Buku teks dirujuk pada tingkat karya. Lihat ACADEMIC_VALIDATION.md.
6. **Telaah manusia belum dilakukan.** Isi belum ditelaah dosen; terjemahan Inggris belum ditelaah penutur fasih; pembaca layar nyata belum diuji.
7. **Lighthouse hanya beranda, simulasi mobile.** Skor bervariasi antar run (92–97 pada dua pengukuran 4 Desember 2026); bukan jaminan di perangkat nyata. TBT dan Max Potential FID adalah temuan utama.
8. **Konfigurasi pemilik kosong.** URL YouTube, timestamp, nama presenter, portofolio dan repository belum diberikan, sehingga halaman menampilkan empty state.
9. **Progres per perangkat.** localStorage tidak sinkron antarperangkat atau browser; menghapus data situs menghapus progres.
10. **Belum dipublikasikan.** Belum ada push, CI di GitHub, atau URL GitHub Pages yang diverifikasi.
