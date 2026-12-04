import type { Bi } from './types';
// Plain-language descriptions of the demo LBA's control states. They describe the program in
// src/engines/machine.ts; the simulator never uses them to decide what happens next.
export const stateInfo: Record<string, { phase: Bi; task: Bi; reject: Bi }> = {
  q0: {
    phase: ['Periksa urutan', 'Order check'],
    task: ['Simbol pertama harus a.', 'The first symbol must be a.'],
    reject: [
      'Input kosong atau tidak diawali a (n ≥ 1).',
      'Empty input or not starting with a (n ≥ 1).',
    ],
  },
  as: {
    phase: ['Periksa urutan', 'Order check'],
    task: ['Lewati blok a; setelahnya harus b.', 'Skip the a block; a b must follow.'],
    reject: ['Setelah blok a tidak ada b.', 'No b follows the a block.'],
  },
  bs: {
    phase: ['Periksa urutan', 'Order check'],
    task: ['Lewati blok b; setelahnya harus c.', 'Skip the b block; a c must follow.'],
    reject: [
      'Setelah blok b muncul simbol selain b atau c.',
      'Something other than b or c follows the b block.',
    ],
  },
  cs: {
    phase: ['Periksa urutan', 'Order check'],
    task: ['Lewati blok c hingga ⊣.', 'Skip the c block up to ⊣.'],
    reject: [
      'Setelah blok c masih ada simbol selain c.',
      'A symbol other than c follows the c block.',
    ],
  },
  back: {
    phase: ['Kembali', 'Rewind'],
    task: ['Gerak ke kiri hingga ⊢.', 'Move left until ⊢.'],
    reject: ['—', '—'],
  },
  pick: {
    phase: ['Penandaan', 'Marking'],
    task: [
      'Lewati X; tandai a pertama yang belum dipasangkan menjadi X.',
      'Skip Xs; mark the first unmatched a as X.',
    ],
    reject: ['Ada b yang tidak memiliki pasangan a.', 'Some b has no matching a.'],
  },
  findB: {
    phase: ['Penandaan', 'Marking'],
    task: ['Cari b pertama yang belum ditandai; tulis Y.', 'Find the first unmarked b; write Y.'],
    reject: ['Tidak ada b tersisa: jumlah b lebih sedikit dari a.', 'No b left: fewer bs than as.'],
  },
  findC: {
    phase: ['Penandaan', 'Marking'],
    task: ['Cari c pertama yang belum ditandai; tulis Z.', 'Find the first unmarked c; write Z.'],
    reject: ['Tidak ada c tersisa: jumlah c lebih sedikit.', 'No c left: too few cs.'],
  },
  finish: {
    phase: ['Periksa sisa', 'Leftover check'],
    task: [
      'Semua a sudah dipasangkan; pastikan hanya Y dan Z sebelum ⊣.',
      'Every a is matched; make sure only Ys and Zs remain before ⊣.',
    ],
    reject: [
      'Masih ada b atau c yang belum ditandai: jumlahnya melebihi a.',
      'An unmarked b or c remains: more than there are as.',
    ],
  },
  accept: {
    phase: ['Selesai', 'Done'],
    task: ['Input diterima: berbentuk aⁿbⁿcⁿ.', 'Input accepted: it has the form aⁿbⁿcⁿ.'],
    reject: ['—', '—'],
  },
  reject: {
    phase: ['Selesai', 'Done'],
    task: ['Input ditolak.', 'Input rejected.'],
    reject: ['—', '—'],
  },
};
