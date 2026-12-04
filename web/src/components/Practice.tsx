import { useLanguage } from '../config/language';
import { englishQuestions } from '../content/questions-en';
import { GuidedExercises } from './GuidedExercises';
import { ProofExercises } from './ProofExercises';
import { moduleBank, loadAnswers } from '../content/assessment';
import { useState } from 'react';
import { questions } from '../content/questions';
import { chapters } from '../content/chapters';

export function Practice({ id }: { id?: string }) {
  const [english] = useLanguage();
  const t = (idText: string, enText: string) => (english ? enText : idText);
  const module = chapters.slice(1).find((c) => c.id === id);
  const assessmentId = id === 'final';
  const banks = Object.keys(questions) as (keyof typeof questions)[];
  const entries = assessmentId
    ? banks.flatMap((key) => moduleBank(key).filter((_, i) => [4, 8, 14, 17, 19].includes(i)))
    : module
      ? moduleBank(module.id as keyof typeof questions)
      : [];
  const storageKey = 'automatalab.practice.v1.' + id;
  const [answers, setAnswers] = useState<number[]>(() => loadAnswers(storageKey, entries));
  function save(next: number[]) {
    setAnswers(next);
    try {
      localStorage.setItem(
        storageKey,
        JSON.stringify(next.map((option, i) => ({ id: entries[i]!.id, option }))),
      );
    } catch {
      /* The current session remains usable. */
    }
  }
  const [choice, setChoice] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  if (!id)
    return (
      <>
        <header className="pagehead">
          <div className="eyebrow">04 / Practice</div>
          <h1>Test your logic.</h1>
          <p>
            {t(
              'Pilih modul untuk mengerjakan latihan dan membaca alasan setiap jawaban.',
              'Choose a module to practice and explore the reasoning behind each answer.',
            )}
          </p>
        </header>
        <div className="module-grid">
          {chapters.slice(1).map((c) => (
            <a className="card" key={c.id} href={'#/practice/' + c.id}>
              <span className="tag color" style={{ background: c.color }}>
                Chapter {c.n}
              </span>
              <h3>{c.title}</h3>
              <p>
                {moduleBank(c.id as keyof typeof questions).length}{' '}
                {t('soal dengan pembahasan', 'questions with explanations')}
              </p>
            </a>
          ))}
        </div>
        <a className="btn primary" href="#/practice/final">
          {t(
            'Asesmen akhir · 20 soal lintas modul',
            'Final assessment · 20 questions across all modules',
          )}
        </a>
        <GuidedExercises />
        <ProofExercises />
      </>
    );
  if (!module && !assessmentId)
    return (
      <section className="pagehead">
        <h1>Latihan tidak ditemukan</h1>
        <a href="#/practice">Daftar latihan</a>
      </section>
    );
  const bank = entries.map((entry) => {
    if (!english) return entry.item;
    const text = englishQuestions[entry.id]!;
    return [text.prompt, text.choices, entry.item[2], text.explanation] as const;
  });
  const meta = entries[answers.length];
  const current = bank[answers.length];
  function next() {
    if (choice === null) return;
    save([...answers, choice]);
    setChoice(null);
    setChecked(false);
  }
  return (
    <>
      <header className="pagehead">
        <div className="eyebrow">04 / Practice</div>
        <h1>{module?.title ?? t('Asesmen akhir', 'Final assessment')}</h1>
      </header>
      <section className="lab-panel" style={{ maxWidth: 800, margin: 'auto' }}>
        {current ? (
          <>
            <span className="micro">
              {t('Soal', 'Question')} {answers.length + 1} / {bank.length} ·{' '}
              {meta?.difficulty ?? 'beginner'} ·{' '}
              {english ? meta?.id.toUpperCase() : (meta?.topic ?? '')}
            </span>
            <h2>{current[0]}</h2>
            <div className="quiz-options">
              {current[1].map((option, index) => (
                <button
                  key={option}
                  disabled={checked}
                  aria-pressed={choice === index}
                  className={
                    'option ' +
                    (checked && current[2] === index
                      ? 'correct'
                      : choice === index
                        ? checked
                          ? 'wrong'
                          : 'selected'
                        : '')
                  }
                  onClick={() => setChoice(index)}
                >
                  {option}
                </button>
              ))}
            </div>
            {checked && (
              <div className="note" role="status">
                <strong>
                  {choice === current[2]
                    ? t('Benar.', 'Correct.')
                    : t('Belum tepat.', 'Incorrect.')}
                </strong>
                <p>
                  {t('Jawaban', 'Answer')}: {current[1][current[2]]}. {current[3]}
                </p>
              </div>
            )}
            <button
              className="btn primary"
              disabled={choice === null}
              onClick={() => (checked ? next() : setChecked(true))}
            >
              {checked ? t('Lanjut', 'Next') : t('Periksa jawaban', 'Check answer')}
            </button>
          </>
        ) : (
          <>
            <h2>{t('Hasil latihan', 'Your results')}</h2>
            <p>
              {answers.filter((v, i) => bank[i]?.[2] === v).length} {t('dari', 'of')} {bank.length}{' '}
              {t('jawaban benar.', 'answers correct.')}
            </p>
            {bank.map(
              ([prompt, options, correct, reason], i) =>
                answers[i] !== correct && (
                  <div className="note" key={prompt}>
                    <strong>{prompt}</strong>
                    <p>
                      {t('Jawaban Anda', 'Your answer')}: {options[answers[i]!]}.{' '}
                      {t('Jawaban benar', 'Correct answer')}: {options[correct]}.
                    </p>
                    <p>{reason}</p>
                  </div>
                ),
            )}
            <div className="row">
              <button className="btn" onClick={() => save([])}>
                {t('Ulangi latihan', 'Try again')}
              </button>
              <a className="btn" href={module ? '#/learn/' + module.id : '#/learn'}>
                {t('Baca kembali modul', 'Review module')}
              </a>
            </div>
          </>
        )}
      </section>
    </>
  );
}
