# Engines

Engine murni TypeScript tanpa DOM, tanpa `eval`:

- `grammar.ts` — parser grammar (simbol satu code point), analisis per aturan (bentuk kontekstual αAβ → αγβ, non-contracting, context-free, linear kanan/kiri, pengecualian S → ε), occurrence, rewrite satu langkah, peran highlight konteks.
- `membership.ts` — pencarian derivasi BFS. Pemangkasan panjang hanya dipakai bila grammar non-contracting; hasil ACCEPT / REJECT / UNKNOWN.
- `machine.ts` — engine mesin Turing deterministik generik dengan mode berbatas (penanda ⊢ ⊣) dan program LBA aⁿbⁿcⁿ.
