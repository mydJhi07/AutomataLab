export const questions = {
  csg: [
    [
      'Aturan mana yang memperpendek string?',
      ['aB → ab', 'AB → A', 'S → aBC', 'CB → BC'],
      1,
      'AB → A memiliki panjang 2 → 1 sehingga tidak memenuhi bentuk non-contracting.',
    ],
    [
      'Mesin pengenal bahasa context-sensitive adalah ...',
      ['Finite Automaton', 'PDA', 'LBA', 'Kalkulator'],
      2,
      'LBA nondeterministik mengenali kelas context-sensitive.',
    ],
    [
      'Contoh bahasa context-sensitive yang bukan context-free adalah ...',
      ['a*', 'aⁿbⁿ', 'aⁿbⁿcⁿ (n≥1)', '{a,b}'],
      2,
      'Jumlah a, b, dan c yang sama tidak dapat dinyatakan oleh CFG.',
    ],
  ],
  ug: [
    [
      'Sisi kiri aturan Type 0 harus ...',
      ['Berisi nonterminal', 'Hanya terminal', 'Selalu kosong', 'Hanya satu terminal'],
      0,
      'Sisi kiri wajib mengandung minimal satu nonterminal.',
    ],
    [
      'Aturan AB → A memenuhi bentuk ...',
      ['Regular', 'Context-Free', 'Non-contracting', 'Unrestricted'],
      3,
      'Aturan ini memperpendek string dan memiliki dua nonterminal di sisi kiri.',
    ],
    [
      'Bahasa Type 0 ekuivalen dengan ...',
      ['Regular languages', 'Turing-recognizable languages', 'Semua bahasa', 'Finite languages'],
      1,
      'Type 0 menghasilkan tepat bahasa Turing-recognizable.',
    ],
  ],
  tm: [
    [
      'Decider berbeda dari recognizer karena ...',
      ['Pita lebih panjang', 'Selalu berhenti', 'Tidak menulis', 'Tidak membaca'],
      1,
      'Decider berhenti pada semua input.',
    ],
    [
      'Fungsi transisi menentukan ...',
      ['Hanya output', 'Hanya state awal', 'State, simbol tulis, arah gerak', 'Ukuran komputer'],
      2,
      'Transisi menentukan state berikutnya, penulisan, dan perpindahan head.',
    ],
    [
      'Timeout simulator membuktikan ...',
      ['Mesin pasti loop', 'Mesin pasti reject', 'Mesin pasti accept', 'Tidak satu pun'],
      3,
      'Batas eksekusi tidak membuktikan nontermination.',
    ],
  ],
  cc: [
    [
      'NP adalah singkatan ...',
      ['Not Polynomial', 'Nondeterministic Polynomial Time', 'Non-programmable', 'New Problem'],
      1,
      'NP merujuk pada nondeterministic polynomial time.',
    ],
    [
      'NP-Complete adalah ...',
      ['P ∩ NP', 'NP ∩ NP-Hard', 'Semua masalah optimasi', 'Masalah tak terhitung'],
      1,
      'Masalah NP-Complete berada di NP dan NP-Hard.',
    ],
    [
      'Apakah P = NP sudah terbukti?',
      ['Sudah sama', 'Sudah berbeda', 'Belum diketahui', 'Tidak bisa dirumuskan'],
      2,
      'P vs NP merupakan masalah terbuka.',
    ],
  ],
} as const;
