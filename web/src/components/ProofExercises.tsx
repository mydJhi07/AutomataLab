import { useLanguage } from '../config/language';
import { useState } from 'react';
const proofs = [
  [
    'csg',
    'Buktikan bahwa setiap run LBA demo yang menerima mempunyai input aⁿbⁿcⁿ dengan n ≥ 1.',
    'Prove that every accepting run of the demo LBA has input aⁿbⁿcⁿ for n ≥ 1.',
    [
      'Jelaskan pemeriksaan awal urutan dan keberadaan ketiga blok.',
      'Buktikan invariant jumlah penanda sesudah setiap putaran lengkap.',
      'Gunakan pemeriksaan akhir untuk menyingkirkan simbol yang belum berpasangan.',
    ],
    [
      'Explain the initial check for three nonempty ordered blocks.',
      'Prove equality of marker counts after each complete round.',
      'Use the final scan to exclude any unmatched symbols.',
    ],
    'Sebelum penandaan, mesin telah memeriksa a⁺b⁺c⁺. Awalnya hitungan X, Y, Z semuanya nol. Satu putaran sukses menandai tepat satu a, satu b dan satu c, sehingga sesudah k putaran masing-masing hitungan adalah k. Cabang accept hanya tercapai saat tak ada a tersisa dan semua sel sisa sudah bertanda. Maka ketiga blok semula masing-masing mempunyai k simbol, dengan k ≥ 1.',
    'The initial scan establishes a⁺b⁺c⁺. Initially the counts of X, Y and Z are zero. A successful round marks exactly one a, one b and one c, so after k rounds each count is k. Acceptance requires no remaining a and a final suffix containing only markers. Thus the original blocks each had k symbols, with k ≥ 1.',
  ],
  [
    'ug',
    'Buktikan bahwa pencarian derivasi per kedalaman mengenali bahasa grammar Type 0 berhingga.',
    'Prove that breadth-first derivation search recognizes the language of a finite Type 0 grammar.',
    [
      'Mulai dari S, jelaskan bagaimana setiap anak diperoleh.',
      'Buktikan bahwa setiap lapisan berhingga dan setiap saksi berhingga akhirnya dikunjungi.',
      'Bahas perilaku pada target nonanggota.',
    ],
    [
      'Start at S and explain how successors are generated.',
      'Prove each level is finite and each finite witness will be visited.',
      'Discuss the behavior on a nonmember target.',
    ],
    'Setiap anak mengganti satu occurrence dengan produksi sah. Induksi pada kedalaman menjamin seluruh simpul terderivasi. Setiap bentuk berhingga mempunyai berhingga posisi dan grammar mempunyai berhingga produksi. Maka tiap lapisan berhingga. Jika target terminal mempunyai derivasi panjang d, pencarian akhirnya memeriksa lapisan d dan menerima. Pada nonanggota, frontier dapat habis atau traversal berlanjut selamanya.',
    'Each child applies one legal production at one occurrence. Induction on depth shows that every generated node is derivable. Each finite form has finitely many positions and the grammar has finitely many productions, so every level is finite. A terminal target with a derivation of length d is eventually examined at level d. For a nonmember the frontier may empty or search may continue indefinitely.',
  ],
  [
    'tm',
    'Anda mempunyai recognizer R untuk L dan S untuk komplemennya. Konstruksikan decider bagi L dan buktikan selalu berhenti.',
    'Given recognizers R for L and S for its complement, construct a decider for L and prove termination.',
    [
      'Susun penjadwalan yang tidak terhenti oleh satu simulasi.',
      'Jelaskan dua keluaran mesin baru.',
      'Gunakan pembagian semua input antara bahasa dan komplemennya untuk membuktikan terminasi.',
    ],
    [
      'Schedule both simulations fairly.',
      'Specify both possible decisions.',
      'Use the partition into the language and its complement to prove termination.',
    ],
    'Simpan konfigurasi dua recognizer secara terpisah. Jalankan satu langkah R lalu satu langkah S secara bergantian, melewati simulasi yang sudah berhenti menolak. Terima jika R menerima, tolak jika S menerima. Untuk setiap w tepat satu dari dua bahasa memuat w. Recognizer yang bersesuaian menerima setelah berhingga langkahnya sendiri; penjadwalan adil mencapai langkah itu. Keputusan selalu benar dan mesin selalu berhenti.',
    'Keep separate configurations for both recognizers. Alternate their steps, skipping a simulation that has already halted and rejected. Accept if R accepts and reject if S accepts. Each input belongs to exactly one language. Its recognizer accepts after finitely many of its own steps, and fair scheduling reaches that step. The decision is correct and the machine always halts.',
  ],
  [
    'cc',
    'Reduksikan Hamiltonian Cycle pada graf sederhana tak berarah dengan n ≥ 3 ke TSP keputusan berbobot integer.',
    'Reduce Hamiltonian Cycle on simple undirected graphs with n ≥ 3 to integer-weight decision TSP.',
    [
      'Bangun graf lengkap, bobot dan ambang secara eksplisit.',
      'Buktikan kedua arah ekuivalensi instance ya.',
      'Hitung ukuran dan biaya membangun instance baru.',
    ],
    [
      'Specify the complete graph, edge weights and threshold.',
      'Prove both directions of the yes-instance equivalence.',
      'Bound the size and construction cost of the new instance.',
    ],
    'Pertahankan n simpul. Beri bobot 1 pada sisi asli dan 2 pada semua pasangan lain, lalu tetapkan K=n. Siklus Hamilton asli menjadi tur dengan n sisi berbobot 1. Sebaliknya, tur Hamilton dengan biaya paling banyak n mempunyai tepat n sisi, masing-masing minimal 1, sehingga semua sisi harus berbobot 1 dan berasal dari graf asli. Matriks bobot memuat n² entri kecil dan dapat dibangun dalam waktu polinomial.',
    'Keep the n vertices. Give original edges weight 1, every other pair weight 2, and set K=n. An original Hamiltonian cycle becomes a tour of n edges of weight 1. Conversely a Hamiltonian tour of cost at most n uses exactly n edges, each costing at least 1; all must cost 1 and therefore belong to the original graph. The weight matrix contains n² small entries and can be built in polynomial time.',
  ],
] as const;
export function ProofExercises() {
  const [module, setModule] = useState(0);
  const [english, setEnglish] = useLanguage();
  const [draft, setDraft] = useState<Record<string, string>>({});
  const [review, setReview] = useState(false);
  const [ticks, setTicks] = useState<number[]>([]);
  const entry = proofs[module]!;
  const criteria = entry[english ? 4 : 3];
  return (
    <section className="section">
      <div className="section-head">
        <h2>{english ? 'Proof workshop' : 'Latihan pembuktian'}</h2>
        <button className="btn" onClick={() => setEnglish(!english)}>
          {english ? 'Bahasa Indonesia' : 'English'}
        </button>
      </div>
      <label>
        {english ? 'Choose a proof' : 'Pilih pembuktian'}
        <select
          value={module}
          onChange={(e) => {
            setModule(Number(e.target.value));
            setReview(false);
            setTicks([]);
          }}
        >
          {[
            'Context-Sensitive Grammar',
            'Unrestricted Grammar',
            'Turing Machine',
            'Computational Complexity',
          ].map((v, i) => (
            <option key={v} value={i}>
              {v}
            </option>
          ))}
        </select>
      </label>
      <article className="article">
        <h3>{entry[english ? 2 : 1]}</h3>
        <label>
          {english ? 'Your argument' : 'Argumen Anda'}
          <textarea
            rows={5}
            maxLength={12000}
            value={draft[entry[0]] ?? ''}
            onChange={(e) => setDraft({ ...draft, [entry[0]]: e.target.value })}
          />
        </label>
        <button className="btn" aria-expanded={review} onClick={() => setReview(!review)}>
          {english ? 'Review rubric and solution' : 'Tinjau rubrik dan solusi'}
        </button>
        {review && (
          <div className="note">
            <h3>{english ? 'Self-assessment' : 'Penilaian mandiri'}</h3>
            <p>
              {english
                ? 'Compare your reasoning with each criterion and mark the parts you have justified.'
                : 'Bandingkan argumen Anda dengan tiap kriteria. Tandai bagian yang sudah Anda buktikan.'}
            </p>
            {criteria.map((c, i) => (
              <label key={i} style={{ display: 'block' }}>
                <input
                  type="checkbox"
                  checked={ticks.includes(i)}
                  onChange={() =>
                    setTicks(ticks.includes(i) ? ticks.filter((j) => j !== i) : [...ticks, i])
                  }
                />{' '}
                {c}
              </label>
            ))}
            <h3>{english ? 'Worked solution' : 'Contoh penyelesaian'}</h3>
            <p>{entry[english ? 6 : 5]}</p>
          </div>
        )}
        <a href={'#/learn/' + entry[0]}>{english ? 'Related lesson' : 'Materi terkait'}</a>
      </article>
    </section>
  );
}
