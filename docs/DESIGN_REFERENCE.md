# Kontrak visual

Acuan tunggal: `references/AutomataLab_Concept01_Refined.html` (SHA-256 di folder yang sama). Buka di browser dan rekam screenshot baseline sebelum migrasi. Jangan menggantinya dengan template generik. Periksa stylesheet, fungsi `home`, `moduleCards`, `learn`, `laboratory`, `videoPage`, `practice`, `mapPage`, `resources`, `about`, `route`, `search` dan `heroArt` pada sumber.

## Identitas
Neo-Brutalism + Manga + Scientific Laboratory. Hero editorial THINK / BEYOND / CODE. Ilustrasi komputer retro yang sudah diperbaiki tertanam sebagai data image di referensi, gunakan aset itu tanpa menggambar ulang. Ekstrak aset dan catat hash jika dipisah ke file. Palet paper #F5F1E5, ink #20221E, yellow #F8D541, blue #A9C9F1, purple #D2BDE9, green #BBD9A0. Ukuran, font aktual, spacing dan breakpoint berasal dari CSS HTML, bukan rekomendasi font sebelumnya. Pertahankan border, solid shadow, halftone, grid, warna modul, hierarchy dan hover/focus. Pastikan diagram mesin dan kartu modul tetap konsisten, tanpa tumpang tindih.

## Migrasi
1. Ekstrak komponen header/footer, layout, hero, kartu, tombol, badge, typography, diagram dan tokens.
2. Migrasikan rute satu demi satu. Gunakan React component, event handler dan state, bukan `dangerouslySetInnerHTML` untuk dokumen atau input. Jangan pakai iframe sebagai implementasi final.
3. Reuse aset hero asli; gunakan SVG untuk diagram teknis dengan viewBox, panah dan label yang benar.
4. Rekam screenshot desktop 1440, 1024, tablet 768, mobile 390 dan 320. Bandingkan baseline dan React per rute; catat perubahan yang memang memperbaiki aksesibilitas/responsivitas. Uji light/dark, focus, reduced motion, presentation mode.
5. Pertahankan UI Indonesia dan istilah teknis Inggris, terjemahan Inggris utuh di fase bilingual.

## Gate
Tidak ada desain baru, halaman kosong atau tombol palsu. Tidak ada horizontal overflow tak disengaja; tape/transition table boleh scroll dalam container. Tidak ada teks terpotong, panel saling menutupi, atau ilustrasi mekanis rusak. Semua link/navigasi benar.

## Pembaruan cakupan CSG (4 Desember 2026)
Atas keputusan pengguna, teks hero menjadi CONTEXT / CHANGES / EVERYTHING. dan ilustrasi komputer yang sama diberi overlay SVG bertema CSG (gelembung, layar, pita, catatan). Palet, tipografi, border, shadow, halftone dan komposisi tidak berubah. Bukti geometri dan screenshot: `docs/VISUAL_VALIDATION.md`.
