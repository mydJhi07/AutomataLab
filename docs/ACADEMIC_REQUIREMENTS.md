# Kurikulum dan validasi akademis

> Diperbarui 4 Desember 2026 untuk cakupan CSG saja. Persyaratan UG/TM/Complexity lama dicabut oleh keputusan pengguna.

## Empat pertanyaan wajib
1. Apa yang dimaksud dengan Context-Sensitive Grammar?
2. Apa perbedaan CSG dengan Regular Grammar dan Context-Free Grammar?
3. Bagaimana aturan produksi CSG bekerja (termasuk derivasi)?
4. Apa Linear Bounded Automaton dan bagaimana ia mengenali bahasa context-sensitive?

## Registry bagian (27)
- **understand (7):** symbols, grammar, derivation, definition, why-context, noncontracting, properties
- **compare (6):** regular, context-free, context-sensitive, table, hierarchy, not-context-free
- **derive (7):** anatomy, applying, validity, abc-grammar, walkthrough, more-examples, proof
- **recognize (7):** what-is-lba, components, bounds, configurations, algorithm, determinism, csg-lba

## Standar konten per bagian
Pertanyaan pemantik; intuisi; analogi bila tidak menyesatkan; definisi formal (KaTeX); figur atau animasi relevan; contoh kerja; miskonsepsi (salah → benar); tautan lab; latihan terbimbing/mandiri; detail lanjutan opsional; kesimpulan; referensi; check-in. Indonesia dan Inggris setara (diuji `app.test.ts`: setiap teks wajib terisi di kedua bahasa).

## Checklist kebenaran
- Dua definisi CSG dibedakan: bentuk kontekstual αAβ → αγβ (γ ≠ ε) dan non-contracting |u| ≤ |v|; keduanya membangkitkan kelas bahasa yang sama dengan konvensi S → ε bila S tidak muncul di sisi kanan.
- Bentuk sebuah grammar tidak sama dengan kelas minimal bahasanya; analyzer menyatakan "bentuk paling ketat", bukan kelas bahasa.
- Grammar aⁿbⁿcⁿ: S → aSBC | aBC, CB → BC, aB → ab, bB → bb, bC → bc, cC → cc; n ≥ 1. CB → BC non-contracting tetapi tidak kontekstual (catatan disertakan beserta simulasi kontekstualnya).
- Derivasi terpendek aⁿbⁿcⁿ: (n² + 5n)/2 langkah (7 untuk n = 2, 12 untuk n = 3); dihitung engine dan diuji.
- NLBA mengenali tepat CSL (Kuroda 1964); Landweber (1963) membuktikan arah DLBA → CSL. DCSL = CSL masih terbuka. CSL tertutup terhadap komplemen (Immerman 1988; Szelepcsényi 1988).
- Membership CSL decidable (graf konfigurasi berhingga) tetapi masalah umumnya PSPACE-complete; decidable tidak berarti efisien.
- Batas langkah simulator dan batas node pencarian **bukan** penolakan; ditampilkan sebagai "batas tercapai" atau UNKNOWN.
- Bukti ketidak-context-free-an aⁿbⁿcⁿ memakai pumping lemma CFL dengan kasus lengkap.

## Rujukan
Lihat `docs/ACADEMIC_VALIDATION.md` untuk status verifikasi tiap rujukan.
