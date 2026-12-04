// English versions of the engines' Indonesian validation messages.
const messages: Record<string, string> = {
  'Gunakan maksimal 64 simbol tunggal. ε dicadangkan untuk string kosong.':
    'Use at most 64 individual symbols. ε denotes the empty string.',
  'Setiap simbol hanya boleh muncul dalam satu deklarasi.':
    'Each symbol must occur in exactly one declaration.',
  'Simbol awal harus terdaftar sebagai nonterminal.': 'Declare the start symbol as a nonterminal.',
  'Masukkan aturan produksi sepanjang 1–4096 karakter.':
    'Enter between 1 and 4096 characters of productions.',
  'Gunakan paling banyak 128 produksi.': 'Use at most 128 productions.',
  'Gunakan satu panah per baris.': 'Use one arrow per line.',
  'Sisi kiri harus berisi simbol terdaftar dan minimal satu nonterminal.':
    'Use declared symbols and at least one nonterminal on the left.',
  'Tuliskan ε untuk sisi kanan kosong.': 'Write ε for an empty right side.',
  'Sisi kanan memuat simbol yang tidak terdaftar.': 'The right side contains an undeclared symbol.',
  'Produksi duplikat.': 'Duplicate production.',
  'Kemunculan aturan tidak cocok.': 'The selected occurrence does not match this rule.',
  'Batas bentuk sentensial 256 simbol tercapai.':
    'The 256-symbol sentential form limit was reached.',
  'Target hanya boleh memuat simbol terminal.': 'The target may only contain terminal symbols.',
  'Panjang target maksimal 24 simbol.': 'The target may be at most 24 symbols long.',
  'Batas editor: 64 unit input, 1024 karakter state dan 16384 karakter transisi.':
    'Editor limits are 64 input units, 1024 characters of states and 16384 characters of transitions.',
  'Deklarasi mengandung duplikat.': 'The declaration contains duplicates.',
  'State q0, accept, dan reject wajib tersedia.': 'Declare the q0, accept and reject states.',
  'Periksa alfabet input, alfabet pita dan simbol kosong □.':
    'Check the input alphabet, tape alphabet and blank symbol □.',
  'Input memuat simbol di luar alfabet.': 'The input contains a symbol outside its alphabet.',
  'Penanda ujung ⊢ dan ⊣ harus berada di alfabet pita, bukan alfabet input.':
    'The end markers ⊢ and ⊣ must be tape symbols, not input symbols.',
};
export function englishError(message: string): string {
  const line = /^Baris (\d+): (.+)$/.exec(message);
  if (line) return 'Line ' + line[1] + ': ' + englishError(line[2]!);
  return (
    messages[message] ??
    message
      .replace(/^Transisi tidak sah pada baris /, 'Invalid transition on line ')
      .replace(
        /^Transisi deterministik ganda pada baris /,
        'Duplicate deterministic transition on line ',
      )
      .replace(
        /^Transisi pada baris (\d+) menimpa penanda ujung atau keluar batas\.$/,
        'The transition on line $1 overwrites an end marker or leaves the tape.',
      )
  );
}
