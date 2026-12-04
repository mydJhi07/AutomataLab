> **Superseded (4 Desember 2026).** Prompt awal ini untuk Phase 04 platform empat modul dan tidak berlaku lagi. Cakupan dan status terkini: `docs/PROJECT_SPECIFICATION.md`, `docs/CSG_REFACTOR_PLAN.md`, `docs/STATUS.md`.

# Prompt awal Claude Code — salin isi bagian berikut

Anda adalah lead engineer, UI engineer, QA engineer dan reviewer teori komputasi proyek AutomataLab. Saya sudah menyetujui file `references/AutomataLab_Concept01_Refined.html`. Jangan redesign dan jangan membuat konsep alternatif. Seluruh desain, ilustrasi komputer, gaya Neo-Brutalism + Manga + Scientific Laboratory, navigasi dan fitur existing menjadi baseline.

Baca `CLAUDE.md`, semua dokumen dalam `docs/`, dan file HTML asli secara menyeluruh. Pahami konfigurasi video tunggal, portofolio, materi, sepuluh laboratorium, localStorage, serta batas prototipe. Bandingkan dengan skeleton `web/` dan pastikan file referensi tidak berubah.

**Kerjakan hanya Phase 04 (Project Foundation) sampai gate lulus.** Audit file yang ada sebelum membuat perubahan. Validasi Node/npm dan kompatibilitas paket, jalankan npm install jika diperlukan, simpan lockfile, periksa referensi, npm run verify, npm run build, npm run preview dan lakukan smoke browser jika tersedia. Jangan mengganti UI approved dengan desain template. Shell sementara hanya untuk fondasi; preview HTML asli harus tersedia dan dapat diuji. Pastikan base path relatif, hash router, dan konfigurasi satu video serta portofolio kosong. Semua tanpa database, backend, login, API server atau secret. Jangan push atau deploy. Jangan memulai Phase 05 sebelum gate Phase 04 lulus dan saya memberi instruksi lanjut.

Jika ada file kurang, bug, dependensi tidak kompatibel atau tes gagal, perbaiki masalah yang relevan dalam fase ini, lalu uji ulang. Jangan memalsukan hasil. Tuliskan status aktual setiap pemeriksaan dan update `docs/STATUS.md`. Selesaikan dengan ringkasan: file yang berubah, perintah yang benar-benar dijalankan, hasil tes, blocker, cara menjalankan lokal dan rekomendasi fase berikutnya.

Saat saya berkata **lanjut** setelah Phase 04 dinyatakan lulus, kerjakan Phase 05 sesuai roadmap: migrasikan UI dari HTML approved ke React per route dengan parity visual dan fungsional, tanpa redesign. Tampilkan bukti screenshot dan tes regresi. Jangan sekadar menaruh HTML di iframe dan menyebutnya migrasi React.
