import { useMemo, useState } from 'react';
import { useTranslation } from '../config/language';
import { chapterById, chapters } from '../content/curriculum';
import { canonicalDerivation } from '../content/derivations';
import { finalAssessment, proofs, questions, type Level, type Question } from '../content/quiz';
import { href } from '../routes';
import { T, useBi } from './Rich';

const levelName: Record<Level, [string, string]> = {
  beginner: ['Dasar', 'Beginner'],
  intermediate: ['Menengah', 'Intermediate'],
  advanced: ['Lanjut', 'Advanced'],
};
const kindName: Record<Question['kind'], [string, string]> = {
  'multiple-choice': ['Pilihan ganda', 'Multiple choice'],
  'true-false': ['Benar/Salah', 'True/False'],
  classification: ['Klasifikasi', 'Classification'],
  'rule-validation': ['Validasi aturan', 'Rule validation'],
  'context-matching': ['Pencocokan konteks', 'Context matching'],
  derivation: ['Derivasi', 'Derivation'],
  'lba-prediction': ['Prediksi LBA', 'LBA prediction'],
  reasoning: ['Penalaran', 'Reasoning'],
  proof: ['Pembuktian', 'Proof'],
};

function Quiz({ items, name }: { items: Question[]; name: string }) {
  const tr = useTranslation();
  const pick = useBi();
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const answered = items.filter((q) => answers[q.id] !== undefined).length;
  const correct = items.filter((q) => answers[q.id] === q.answer).length;
  return (
    <div className="quiz">
      <div className="quiz-score" role="status" aria-live="polite">
        <span className="micro">{name}</span>
        <strong>
          {correct}/{items.length}
        </strong>
        <span className="micro">
          {answered}/{items.length} {tr('dijawab', 'answered')}
        </span>
        {answered > 0 && (
          <button className="btn small" onClick={() => setAnswers({})}>
            ↺ {tr('Ulangi', 'Retry')}
          </button>
        )}
      </div>
      <ol className="quiz-list">
        {items.map((q, n) => {
          const chosen = answers[q.id];
          const done = chosen !== undefined;
          return (
            <li key={q.id} className="quiz-item">
              <fieldset>
                <legend>
                  <span className="micro">
                    {n + 1}. {pick(levelName[q.level])} · {pick(kindName[q.kind])}
                  </span>
                  <span className="quiz-prompt">
                    <T text={q.prompt} />
                  </span>
                </legend>
                <div className="quiz-options">
                  {q.choices.map((c, i) => (
                    <label
                      key={i}
                      className={
                        'option' +
                        (done && i === q.answer ? ' correct' : '') +
                        (done && i === chosen && i !== q.answer ? ' wrong' : '') +
                        (i === chosen ? ' selected' : '')
                      }
                    >
                      <input
                        type="radio"
                        name={q.id}
                        checked={chosen === i}
                        disabled={done}
                        onChange={() => setAnswers((a) => ({ ...a, [q.id]: i }))}
                      />
                      <T text={c} />
                      {done && i === q.answer && (
                        <span className="sr-only"> ({tr('jawaban benar', 'correct answer')})</span>
                      )}
                    </label>
                  ))}
                </div>
                {done && (
                  <p className={'explanation ' + (chosen === q.answer ? 'ok' : 'no')}>
                    <strong>
                      {chosen === q.answer
                        ? tr('Tepat. ', 'Correct. ')
                        : tr('Belum tepat. ', 'Not quite. ')}
                    </strong>
                    <T text={q.explanation} />{' '}
                    <a href={href('learn/' + q.chapter + '/' + q.section)}>
                      {tr('Baca bagiannya ↗', 'Read the section ↗')}
                    </a>
                  </p>
                )}
              </fieldset>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

function MatchExercise() {
  const tr = useTranslation();
  const rows: [string, string, string][] = [
    ['Type 3', 'S → aS | b', 'FA'],
    ['Type 2', 'S → aSb | ab', 'NPDA'],
    ['Type 1', 'CB → BC, aB → ab', 'NLBA'],
    ['Type 0', 'AB → A', 'TM'],
  ];
  const options = ['NLBA', 'FA', 'TM', 'NPDA'];
  const [chosen, setChosen] = useState<Record<string, string>>({});
  const checked = Object.keys(chosen).length === rows.length;
  return (
    <div className="exercise">
      <span className="micro">{tr('Interaktif · Pencocokan', 'Interactive · Matching')}</span>
      <p>
        {tr(
          'Pasangkan setiap tipe grammar dengan model mesin padanannya.',
          'Match each grammar type with its equivalent machine model.',
        )}
      </p>
      <div className="match-grid">
        {rows.map(([type, example, answer]) => (
          <div
            key={type}
            className={
              'match-row' + (chosen[type] ? (chosen[type] === answer ? ' ok' : ' no') : '')
            }
          >
            <span>
              <strong>{type}</strong> <code className="sym">{example}</code>
            </span>
            <select
              aria-label={tr('Mesin untuk ', 'Machine for ') + type}
              value={chosen[type] ?? ''}
              onChange={(e) => setChosen((c) => ({ ...c, [type]: e.target.value }))}
            >
              <option value="">—</option>
              {options.map((o) => (
                <option key={o} value={o}>
                  {o}
                </option>
              ))}
            </select>
            {chosen[type] && <span aria-live="polite">{chosen[type] === answer ? '✓' : '✗'}</span>}
          </div>
        ))}
      </div>
      {checked && (
        <p className="note">
          {tr(
            'Type 3 ↔ finite automaton, Type 2 ↔ PDA nondeterministik, Type 1 ↔ LBA nondeterministik, Type 0 ↔ mesin Turing. Mesin Turing hanya disebut sebagai batas atas hierarki di situs ini.',
            'Type 3 ↔ finite automaton, Type 2 ↔ nondeterministic PDA, Type 1 ↔ nondeterministic LBA, Type 0 ↔ Turing machine. Turing machines are mentioned here only as the top of the hierarchy.',
          )}
        </p>
      )}
    </div>
  );
}

function OrderExercise() {
  const tr = useTranslation();
  const forms = useMemo(() => ['S', ...canonicalDerivation(2).map((s) => s.after.join(''))], []);
  // A fixed, non-sorted presentation order (deterministic so that tests and screenshots are stable).
  const shuffled = useMemo(() => [5, 2, 7, 0, 6, 3, 1, 4].map((i) => forms[i]!), [forms]);
  const [picked, setPicked] = useState<string[]>([]);
  const [wrong, setWrong] = useState<string | null>(null);
  const next = forms[picked.length];
  const finished = picked.length === forms.length;
  return (
    <div className="exercise">
      <span className="micro">
        {tr('Interaktif · Urutan derivasi', 'Interactive · Derivation order')}
      </span>
      <p>
        {tr(
          'Susun bentuk sentensial derivasi aabbcc (pertukaran CB → BC paling kiri dulu, lalu terminalisasi dari kiri). Klik bentuk berikutnya.',
          'Put the sentential forms of the aabbcc derivation in order (leftmost CB → BC swap first, then terminalise from the left). Click the next form.',
        )}
      </p>
      <ol className="order-done">
        {picked.map((f, i) => (
          <li key={i}>
            {i ? '⇒ ' : ''}
            <code className="sym">{f}</code>
          </li>
        ))}
      </ol>
      {!finished ? (
        <div className="preset-chips">
          {shuffled
            .filter((f) => !picked.includes(f))
            .map((f) => (
              <button
                key={f}
                className={'chip' + (wrong === f ? ' wrong' : '')}
                onClick={() => {
                  if (f === next) {
                    setPicked((p) => [...p, f]);
                    setWrong(null);
                  } else setWrong(f);
                }}
              >
                {f}
              </button>
            ))}
        </div>
      ) : (
        <p className="note">
          {tr(
            'Lengkap: ' +
              (forms.length - 1) +
              ' langkah, sesuai rumus (n² + 5n)/2 = 7 untuk n = 2.',
            'Complete: ' + (forms.length - 1) + ' steps, matching (n² + 5n)/2 = 7 for n = 2.',
          )}
        </p>
      )}
      <p role="status" className="micro">
        {wrong
          ? tr(
              wrong + ' belum dapat diturunkan dari bentuk terakhir.',
              wrong + ' cannot be derived from the last form yet.',
            )
          : ''}
      </p>
      {picked.length > 0 && (
        <button
          className="btn small"
          onClick={() => {
            setPicked([]);
            setWrong(null);
          }}
        >
          ↺ {tr('Ulangi', 'Restart')}
        </button>
      )}
    </div>
  );
}

function ProofCard({ proof }: { proof: (typeof proofs)[number] }) {
  const tr = useTranslation();
  const [checks, setChecks] = useState<boolean[]>(() => proof.criteria.map(() => false));
  return (
    <article className="exercise proof">
      <span className="micro">
        {tr('Pembuktian', 'Proof')} · {tr('Bab', 'Chapter')} {chapterById(proof.chapter)?.n}
      </span>
      <p>
        <T text={proof.prompt} />
      </p>
      <label className="field">
        <span className="micro">
          {tr('Draf jawaban (tidak disimpan)', 'Your draft (not saved)')}
        </span>
        <textarea rows={4} maxLength={4000} />
      </label>
      <fieldset className="rubric">
        <legend className="micro">
          {tr('Rubrik penilaian mandiri', 'Self-assessment rubric')}
        </legend>
        {proof.criteria.map((c, i) => (
          <label key={i}>
            <input
              type="checkbox"
              checked={checks[i]}
              onChange={() => setChecks((x) => x.map((v, k) => (k === i ? !v : v)))}
            />{' '}
            <T text={c} />
          </label>
        ))}
        <span className="micro">
          {checks.filter(Boolean).length}/{proof.criteria.length}{' '}
          {tr('kriteria terpenuhi', 'criteria met')}
        </span>
      </fieldset>
      <details>
        <summary>{tr('Solusi lengkap', 'Worked solution')}</summary>
        <p>
          <T text={proof.solution} />
        </p>
      </details>
    </article>
  );
}

export function Practice({ id }: { id?: string }) {
  const tr = useTranslation();
  const pick = useBi();
  const chapter = chapterById(id);
  if (chapter) {
    return (
      <>
        <header className="pagehead">
          <div className="eyebrow">
            <a href={href('practice')}>{tr('Latihan', 'Practice')}</a> / {tr('Bab', 'Chapter')}{' '}
            {chapter.n}
          </div>
          <h1>
            <T text={chapter.title} />
          </h1>
          <p>
            {tr(
              '12 soal dari dasar hingga lanjut. Setiap jawaban langsung disertai pembahasan.',
              '12 questions from beginner to advanced. Every answer comes with an explanation.',
            )}
          </p>
        </header>
        <Quiz items={questions.filter((q) => q.chapter === chapter.id)} name={pick(chapter.verb)} />
        <section className="section">
          <h2>{tr('Pembuktian', 'Proof')}</h2>
          {proofs
            .filter((p) => p.chapter === chapter.id)
            .map((p) => (
              <ProofCard key={p.id} proof={p} />
            ))}
        </section>
      </>
    );
  }
  if (id === 'final') {
    const items = finalAssessment.map((q) => questions.find((x) => x.id === q)!);
    return (
      <>
        <header className="pagehead">
          <div className="eyebrow">
            <a href={href('practice')}>{tr('Latihan', 'Practice')}</a> /{' '}
            {tr('Asesmen akhir', 'Final assessment')}
          </div>
          <h1>{tr('Asesmen akhir.', 'Final assessment.')}</h1>
          <p>
            {tr(
              '12 soal campuran dari keempat bab, tiga per bab.',
              '12 mixed questions from all four chapters, three per chapter.',
            )}
          </p>
        </header>
        <Quiz items={items} name={tr('Akhir', 'Final')} />
      </>
    );
  }
  const counts = (lvl: Level) => questions.filter((q) => q.level === lvl).length;
  return (
    <>
      <header className="pagehead">
        <h1>{tr('Uji logikamu.', 'Test your logic.')}</h1>
        <p>
          {tr(
            questions.length +
              ' soal (' +
              counts('beginner') +
              ' dasar, ' +
              counts('intermediate') +
              ' menengah, ' +
              counts('advanced') +
              ' lanjut), ' +
              proofs.length +
              ' pembuktian dengan rubrik, dan dua latihan interaktif.',
            questions.length +
              ' questions (' +
              counts('beginner') +
              ' beginner, ' +
              counts('intermediate') +
              ' intermediate, ' +
              counts('advanced') +
              ' advanced), ' +
              proofs.length +
              ' proofs with rubrics and two interactive exercises.',
          )}
        </p>
      </header>
      <div className="lab-grid">
        {chapters.map((c) => (
          <a
            key={c.id}
            className="lab-card"
            href={href('practice/' + c.id)}
            style={{ ['--chapter' as string]: c.color }}
          >
            <span className="module-num">{c.n}</span>
            <h2>
              <T text={c.verb} />
            </h2>
            <p>
              <T text={c.question} />
            </p>
            <span className="micro">
              {questions.filter((q) => q.chapter === c.id).length} {tr('soal', 'questions')} ·{' '}
              {proofs.filter((p) => p.chapter === c.id).length} {tr('pembuktian', 'proof')} ↗
            </span>
          </a>
        ))}
        <a className="lab-card final" href={href('practice/final')}>
          <span className="module-num">★</span>
          <h2>{tr('Asesmen akhir', 'Final assessment')}</h2>
          <p>{tr('Campuran keempat bab.', 'A mix of all four chapters.')}</p>
          <span className="micro">
            {finalAssessment.length} {tr('soal', 'questions')} ↗
          </span>
        </a>
      </div>
      <section className="section guided-exercises">
        <h2>{tr('Latihan interaktif', 'Interactive exercises')}</h2>
        <MatchExercise />
        <OrderExercise />
      </section>
    </>
  );
}
