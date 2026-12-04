import { englishError } from '../content/validation-en';
import { useTranslation } from '../config/language';
import { useState } from 'react';
import { coloring, growth, subset, tour, type Point } from '../engines/challenges';

function Growth() {
  const tr = useTranslation();
  const [n, N] = useState(8),
    [log, L] = useState(false),
    [chosen, C] = useState([0, 1, 2, 3, 4, 5, 6, 7]);
  const names = ['1', 'log₂ n', 'n', 'n log₂ n', 'n²', 'n³', '2ⁿ', 'n!'];
  const values = growth(n);
  const scale = (v: number) => (log ? Math.log10(1 + v) : v);
  const max = Math.max(1, ...chosen.map((i) => scale(Number(values[i]))));
  return (
    <>
      <p>
        {tr(
          'Bandingkan fungsi representatif untuk berbagai ukuran input. Batas asimtotik saja tidak menentukan jumlah operasi suatu program.',
          "Compare representative functions at different input sizes. An asymptotic bound alone does not specify a program's exact operation count.",
        )}
      </p>
      <label>
        {tr('Ukuran input n = ', 'Input size n = ')}
        {n}
        <input type="range" min="1" max="30" value={n} onChange={(e) => N(+e.target.value)} />
      </label>
      <label>
        <input type="checkbox" checked={log} onChange={(e) => L(e.target.checked)} />
        {tr(' Skala log₁₀(1 + nilai)', ' Scale log₁₀(1 + value)')}
      </label>
      <div className="row">
        {names.map((name, i) => (
          <label key={name}>
            <input
              type="checkbox"
              checked={chosen.includes(i)}
              onChange={() =>
                C(chosen.includes(i) ? chosen.filter((v) => v !== i) : [...chosen, i])
              }
            />
            {name}
          </label>
        ))}
      </div>
      <svg
        viewBox="0 0 420 160"
        role="img"
        aria-label={tr(
          'Kurva pertumbuhan, sumbu horizontal ukuran input dari 1 hingga n',
          'Growth curves with input size from 1 to n on the horizontal axis',
        )}
      >
        <path d="M15 4 V146 H415" fill="none" stroke="currentColor" />
        {chosen.map((i) => (
          <polyline
            key={i}
            fill="none"
            stroke={
              ['#a65c00', '#637e21', '#aa3434', '#8552a5', '#358183', '#49679a', '#ae4677', '#777'][
                i
              ]
            }
            strokeWidth="2"
            points={Array.from(
              { length: n },
              (_, j) =>
                15 +
                (400 * j) / Math.max(1, n - 1) +
                ',' +
                (145 - (135 * scale(Number(growth(j + 1)[i]))) / max),
            ).join(' ')}
          >
            <title>{names[i]}</title>
          </polyline>
        ))}
      </svg>
      <div style={{ overflowX: 'auto' }}>
        <table>
          <caption>
            {tr('Dengan asumsi 10⁸ operasi per detik', 'Assuming 10⁸ operations per second')}
          </caption>
          <thead>
            <tr>
              <th>{tr('Fungsi', 'Function')}</th>
              <th>{tr('Nilai pada n', 'Value at n')}</th>
              <th>{tr('Detik ilustratif', 'Illustrative seconds')}</th>
            </tr>
          </thead>
          <tbody>
            {chosen.map((i) => (
              <tr key={i}>
                <th>{names[i]}</th>
                <td>{values[i]?.toLocaleString('id-ID')}</td>
                <td>{(Number(values[i]) / 1e8).toExponential(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
function Salesman() {
  const tr = useTranslation();
  const [points, P] = useState<Point[]>([
      [30, 40],
      [175, 35],
      [230, 120],
      [95, 140],
    ]),
    [greedy, G] = useState(false);
  const exact = tour(points, false),
    heuristic = tour(points, true),
    selected = greedy ? heuristic : exact;
  function add(x: number, y: number) {
    if (points.length < 8) P([...points, [x, y]]);
  }
  return (
    <>
      <p>
        {tr(
          'Tambahkan kota pada bidang. Jarak adalah jarak Euclidean. Tur dimulai di kota 1 dan kembali ke sana. Pencarian eksak dibatasi delapan kota.',
          'Add cities to the plane. Distances are Euclidean. Tours start and finish at city 1. Exact search supports up to eight cities.',
        )}
      </p>
      <svg
        viewBox="0 0 280 170"
        aria-label={tr('Bidang kota dan tur terpilih', 'Cities and selected tour')}
        role="img"
        onClick={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          const transform = e.currentTarget.getScreenCTM();
          if (!rect.width || !transform) return;
          const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(transform.inverse());
          add(Math.max(8, Math.min(272, p.x)), Math.max(12, Math.min(158, p.y)));
        }}
      >
        <rect width="280" height="170" fill="#f5f1e5" />
        <polyline
          points={selected.route.map((i) => points[i]!.join(',')).join(' ')}
          stroke="#20221e"
          strokeWidth="2"
          fill="none"
        />
        {points.map(([x, y], i) => (
          <g key={i}>
            <circle r="8" cx={x} cy={y} fill="#f8d541" />
            <text x={x} y={y + 4} textAnchor="middle" fontSize="11" fill="#20221e">
              {i + 1}
            </text>
          </g>
        ))}
      </svg>
      <div className="row">
        <button
          className="btn"
          disabled={points.length === 8}
          onClick={() => add(35 + points.length * 25, 30 + points.length * 13)}
        >
          {tr('Tambah kota', 'Add city')}
        </button>
        <button
          className="btn"
          disabled={points.length === 2}
          onClick={() => P(points.slice(0, -1))}
        >
          {tr('Hapus kota terakhir', 'Remove last city')}
        </button>
        <button className="btn" onClick={() => G(!greedy)}>
          {tr('Tampilkan ', 'Show ')}
          {greedy ? tr('tur eksak', 'exact tour') : 'nearest-neighbor'}
        </button>
      </div>
      <p>
        {tr('Tur ', 'Tour ')}
        {greedy ? 'greedy' : 'optimal'}: {selected.route.map((i) => i + 1).join(' → ')}
      </p>
      <p>
        {tr('Eksak: ', 'Exact: ')}
        {exact.distance.toFixed(3)} unit · {exact.operations}
        {tr(' evaluasi jarak. Greedy: ', ' distance evaluations. Greedy: ')}
        {heuristic.distance.toFixed(3)} unit · {heuristic.operations}
        {tr(' evaluasi jarak.', ' distance evaluations.')}
      </p>
      <p>
        {tr(
          'Greedy memilih tetangga terdekat dan dapat melewatkan tur terbaik. Versi keputusan menanyakan keberadaan tur dengan panjang paling banyak K.',
          'Greedy picks the nearest neighbor and may miss the best tour. The decision problem asks whether any tour costs at most K.',
        )}
      </p>
    </>
  );
}
function Subset() {
  const tr = useTranslation();
  const [raw, R] = useState('3, 7, 3, 12'),
    [target, T] = useState('6'),
    [indices, I] = useState<number[]>([]),
    [result, S] = useState('');
  const values = raw.trim()
    ? raw.split(',').map((s) => (/^-?\d+$/.test(s.trim()) ? Number(s) : NaN))
    : [];
  function check(search: boolean) {
    try {
      if (!/^-?\d+$/.test(target.trim()))
        throw Error(tr('Target harus berupa bilangan bulat.', 'Enter an integer target.'));
      const r = subset(values, Number(target), search ? undefined : indices);
      S(
        (r.found ? tr('Ditemukan', 'Found') : tr('Tidak cocok', 'No match')) +
          tr(' · indeks [', ' · indices [') +
          r.indices.map((i) => i + 1).join(', ') +
          '] · ' +
          r.operations +
          (search
            ? tr(' simpul pencarian diperiksa', ' search nodes examined')
            : tr(' elemen sertifikat diperiksa', ' certificate elements checked')),
      );
    } catch (e) {
      const text = (e as Error).message;
      S(tr(text, englishError(text)));
    }
  }
  return (
    <>
      <p>
        {tr(
          'Pilih indeks untuk membuktikan jumlah target, lalu bandingkan dengan pencarian subset. Dua nilai yang sama pada indeks berbeda dapat dipilih bersama.',
          'Select indices to witness the target sum, then compare verification with subset search. Equal values at different indices may both be used.',
        )}
      </p>
      <label>
        {tr('Bilangan, pisahkan dengan koma', 'Numbers separated by commas')}
        <input
          maxLength={180}
          value={raw}
          onChange={(e) => {
            R(e.target.value);
            I([]);
            S('');
          }}
        />
      </label>
      <label>
        Target
        <input
          value={target}
          onChange={(e) => {
            T(e.target.value);
            S('');
          }}
        />
      </label>
      <div className="row">
        {values.slice(0, 16).map((v, i) => (
          <label key={i}>
            <input
              type="checkbox"
              checked={indices.includes(i)}
              onChange={() => {
                I(indices.includes(i) ? indices.filter((j) => j !== i) : [...indices, i]);
                S('');
              }}
            />
            #{i + 1}: {String(v)}
          </label>
        ))}
      </div>
      <button className="btn" onClick={() => check(false)}>
        {tr('Verifikasi sertifikat', 'Verify certificate')}
      </button>
      <button className="btn" onClick={() => check(true)}>
        {tr('Cari subset', 'Find subset')}
      </button>
      <p role="status">{result}</p>
    </>
  );
}
const graphs = {
  Segitiga: [
    [0, 1],
    [1, 2],
    [2, 0],
  ],
  Persegi: [
    [0, 1],
    [1, 2],
    [2, 3],
    [3, 0],
  ],
  Pentagon: [
    [0, 1],
    [1, 2],
    [2, 3],
    [3, 4],
    [4, 0],
  ],
} as const;
function Color() {
  const tr = useTranslation();
  const [key, K] = useState<keyof typeof graphs>('Segitiga'),
    [k, C] = useState(3),
    [colors, S] = useState([0, 0, 0]);
  const edges = graphs[key],
    report = coloring(colors, edges, k);
  const xy = colors.map(
    (_, i) =>
      [
        100 + 65 * Math.cos((2 * Math.PI * i) / colors.length),
        80 + 65 * Math.sin((2 * Math.PI * i) / colors.length),
      ] as const,
  );
  return (
    <>
      <p>
        {tr(
          'Cari sertifikat pewarnaan dengan paling banyak k warna. Verifikasi memeriksa setiap sisi untuk pasangan ujung berwarna sama.',
          'Find a coloring certificate using at most k colors. Verification checks each edge for equal-colored endpoints.',
        )}
      </p>
      <label>
        {tr('Graf', 'Graph')}
        <select
          value={key}
          onChange={(e) => {
            const next = e.target.value as keyof typeof graphs;
            K(next);
            S(graphs[next].map(() => 0));
          }}
        >
          {Object.keys(graphs).map((v) => (
            <option key={v} value={v}>
              {tr(v, v === 'Segitiga' ? 'Triangle' : v === 'Persegi' ? 'Square' : v)}
            </option>
          ))}
        </select>
      </label>
      <label>
        {tr('Jumlah warna', 'Number of colors')}
        <select
          value={k}
          onChange={(e) => {
            C(+e.target.value);
            S(colors.map(() => 0));
          }}
        >
          {[1, 2, 3, 4].map((v) => (
            <option key={v}>{v}</option>
          ))}
        </select>
      </label>
      <svg
        viewBox="0 0 200 160"
        role="img"
        aria-label={tr(
          'Graf dengan nomor simpul dan warna',
          'Graph with numbered and colored vertices',
        )}
      >
        {edges.map(([a, b]) => (
          <line
            key={a + '-' + b}
            x1={xy[a]![0]}
            y1={xy[a]![1]}
            x2={xy[b]![0]}
            y2={xy[b]![1]}
            stroke="currentColor"
          />
        ))}
        {xy.map(([x, y], i) => (
          <g key={i}>
            <circle
              cx={x}
              cy={y}
              r="14"
              fill={['#eee', '#f8d541', '#a9c9f1', '#d2bde9', '#bbd9a0'][colors[i]!]}
              stroke="#20221e"
            />
            <text x={x} y={y + 4} fill="#20221e" textAnchor="middle">
              {i + 1}
            </text>
          </g>
        ))}
      </svg>
      <div className="row">
        {colors.map((c, i) => (
          <label key={i}>
            {tr('Simpul ', 'Vertex ')}
            {i + 1}
            <select
              value={c}
              onChange={(e) => S(colors.map((v, j) => (j === i ? +e.target.value : v)))}
            >
              <option value={0}>{tr('Kosong', 'Unassigned')}</option>
              {Array.from({ length: k }, (_, j) => (
                <option key={j} value={j + 1}>
                  {tr('Warna ', 'Color ')}
                  {j + 1}
                </option>
              ))}
            </select>
          </label>
        ))}
      </div>
      <p role="status">
        {report.valid
          ? tr('Pewarnaan sah', 'Valid coloring')
          : report.conflicts.length
            ? tr('Konflik pada sisi ', 'Conflicting edges ') +
              report.conflicts.map(([a, b]) => a + 1 + '–' + (b + 1)).join(', ')
            : tr('Pewarnaan belum lengkap', 'Incomplete coloring')}
      </p>
      <button className="btn" onClick={() => S(colors.map(() => 0))}>
        Reset
      </button>
    </>
  );
}
function Imitation() {
  const tr = useTranslation();
  const [choice, C] = useState('');
  return (
    <>
      <p>
        {tr(
          'Skenario rekaan untuk demonstrasi pendidikan. Kedua jawaban disusun sebagai contoh percakapan statis.',
          'This educational scenario uses two prepared replies from a scripted conversation.',
        )}
      </p>
      <blockquote>
        {tr('“Mengapa kamu mengganti topik tadi?”', '“Why did you change the subject earlier?”')}
      </blockquote>
      <p>
        <strong>A</strong>
        {tr(
          ' · Aku pikir kita sudah selesai. Apa ada bagian yang ingin kamu bahas lagi?',
          ' · I thought we were finished. Was there something else you wanted to discuss?',
        )}
      </p>
      <p>
        <strong>B</strong>
        {tr(
          ' · Saya menganggap pertanyaan sebelumnya selesai karena Anda mengucapkan terima kasih.',
          ' · I considered the previous question resolved because you said thank you.',
        )}
      </p>
      <p>
        {tr('Peserta mana yang Anda duga manusia?', 'Which participant would you guess is human?')}
      </p>
      <div className="row">
        {['A', 'B'].map((x) => (
          <button className="btn" key={x} aria-pressed={x === choice} onClick={() => C(x)}>
            {tr('Peserta ', 'Participant ')}
            {x}
          </button>
        ))}
      </div>
      {choice && (
        <div className="note" role="status">
          {tr('Anda memilih ', 'You chose ')}
          {choice}
          {tr(
            '. Nada santai maupun penjelasan formal dapat ditulis manusia atau dihasilkan mesin. Dalam imitation game, penilai membandingkan perilaku percakapan peserta tersembunyi. Tebakan dari cuplikan ini tidak membuktikan identitas atau kesadaran.',
            '. Both an informal reply and a formal explanation could come from a person or a machine. In the imitation game a judge compares hidden participants through conversation. A guess based on this excerpt cannot establish identity or consciousness.',
          )}
          <button className="btn" onClick={() => C('')}>
            {tr('Ulangi', 'Try again')}
          </button>
        </div>
      )}
    </>
  );
}
export function Challenge({ id }: { id: string }) {
  const tr = useTranslation();
  return (
    <section className="lab-panel">
      {id === 'complexity' ? (
        <Growth />
      ) : id === 'subset' ? (
        <Subset />
      ) : id === 'tsp' ? (
        <Salesman />
      ) : id === 'color' ? (
        <Color />
      ) : (
        <Imitation />
      )}
      <a className="btn" href={id === 'turingtest' ? '#/learn/tm' : '#/learn/cc'}>
        {tr('Materi terkait', 'Related lesson')}
      </a>
    </section>
  );
}
