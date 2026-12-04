# Matriks cakupan akademis

Rute berbentuk `#/learn/BAB/BAGIAN`. Setiap bagian bilingual dan memuat pertanyaan pemantik, intuisi, kesimpulan dan referensi (diuji otomatis di `web/scripts/app.test.ts`).

| Pertanyaan | Bagian | Figur / representasi | Lab | Latihan | Bukti |
|---|---|---|---|---|---|
| 1. Apa itu CSG? | understand/symbols, grammar, derivation, definition, why-context, noncontracting, properties | Ubin simbol, anatomi αAβ → αγβ, pertumbuhan panjang, tabel definisi | analyzer, derive, membership | u01–u12, p1 | Unit + browser PASS; review akademis mandiri dicatat di SELF_REVIEW.md |
| 2. CSG vs Regular vs CFG | compare/regular, context-free, context-sensitive, table, hierarchy, not-context-free | FA, PDA, LBA, tabel 9 dimensi, hierarki bersarang, pumping | analyzer, derive, lba | c01–c12, latihan mencocokkan, p2 | Unit + browser PASS |
| 3. Aturan produksi dan derivasi | derive/anatomy, applying, validity, abc-grammar, walkthrough, more-examples, proof | DerivationPlayer (engine), peran konteks/target, dua jalur, jalan buntu | derive, analyzer, membership | d01–d12, latihan urutan derivasi, p3 | Player 1/7 → 7/7 diuji browser; derivasi n = 1..5 diuji unit |
| 4. LBA dan pengenalan CSL | recognize/what-is-lba, components, bounds, configurations, algorithm, determinism, csg-lba | Pita berpenanda, konfigurasi, run LBA tertanam, diagram dua arah CSG ↔ LBA | lba, membership | r01–r12, p4 | LBA accept/reject/limit diuji unit + browser |

Asesmen akhir lintas bab: u03, u06, u10, c02, c05, c10, d04, d05, d11, r02, r06, r10.
