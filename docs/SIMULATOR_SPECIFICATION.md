# Kontrak 4 laboratorium

> Diperbarui 4 Desember 2026. Lab tm, halting, turingtest, complexity, tsp, subset dan color dihapus; rutenya menampilkan pemberitahuan pensiun.

Engine murni TypeScript di `web/src/engines`, tanpa eval; UI di `web/src/components/labs`. Batas dinyatakan sebelum run; batas tercapai bukan penolakan.

| ID | Lab | Engine | Kontrak | Bukti |
|---|---|---|---|---|
| analyzer | Grammar Rule Analyzer | `grammar.ts` (`parseGrammar`, `analyzeGrammar`, `contextualSplits`) | Parse simbol satu code point, `→`/`->`, `\|`, `ε`; maks 128 produksi; per aturan \|u\| → \|v\|, semua dekomposisi αAβ → αγβ, CF, NC; bentuk paling ketat Type 3/2/1/0 dengan catatan bahwa bentuk ≠ kelas bahasa minimal | engines.test.ts, labs.browser.mjs |
| derive | Derivation Studio | `grammar.ts` (`applicable`, `rewrite`, `matchRoles`) | Semua kemunculan per aturan, terapkan di posisi terpilih, highlight konteks/target/hasil, undo, reset, target terminal, deteksi jalan buntu, panjang maks 256 | engines.test.ts, labs.browser.mjs |
| lba | LBA Simulator | `machine.ts` (`compile`, `step`, program `lba`) | LBA deterministik 11 state, Γ = {a,b,c,X,Y,Z,⊢,⊣,□}; head tidak melewati penanda; status Ready, Running, Accepted, Rejected, Execution limit reached, Boundary violation, Undefined transition (input di luar {a,b,c} ditolak sebelum run sebagai error validasi); undo, run dengan 3 kecepatan, batas 100–20 000, riwayat ≤ 5000; alasan penolakan dari state | engines.test.ts, labs.browser.mjs |
| membership | Membership Explorer | `membership.ts` di `workers/membership.worker.ts` | BFS bentuk sentensial; panjang > \|w\| dipangkas hanya bila grammar non-contracting; ACCEPT dengan derivasi saksi, REJECT hanya bila ruang habis pada grammar non-contracting, UNKNOWN untuk batas node atau grammar contracting; batas 10k/100k/500k; cancel menghentikan worker; \|w\| ≤ 24 | engines.test.ts, labs.browser.mjs |

## Kasus wajib yang diuji
- Analyzer: grammar aⁿbⁿcⁿ (CB → BC NC tapi non-kontekstual), regular, ε dengan S tak muncul di kanan, Type 0 contracting, input invalid.
- Derivation: urutan aabbcc, hover peran, undo, target tercapai, jalan buntu.
- LBA: aabbcc accept (pita akhir ⊢XXYYZZ⊣), aabcc reject dengan alasan, ε reject, 'abd' invalid, batas 100 pada input 24 simbol = limit bukan reject.
- Membership: aabbcc ACCEPT dengan 8 bentuk, aabbc REJECT, Type 0 'aa' UNKNOWN, 'abx' error validasi.
