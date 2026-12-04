import { useTranslation } from '../config/language';
import { StudyProgress } from './StudyProgress';
import { ChapterFormula } from './ChapterFormula';
import { chapterNotes } from '../content/english-notes';
import { lessons } from '../content/lessons';
import { useState } from 'react';
import { chapters } from '../content/chapters';
import { ChapterCards, preview } from './Home';

const progressKey = 'automatalab.chapter-overviews.v1';
function loadProgress(): string[] {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(progressKey) ?? '[]');
    return Array.isArray(value)
      ? chapters.filter((c) => value.includes(c.id)).map((c) => c.id)
      : [];
  } catch {
    return [];
  }
}

export function Learn({ id }: { id?: string }) {
  const tr = useTranslation();
  const [read, setRead] = useState(loadProgress);
  const original = chapters.find((c) => c.id === id);
  const chapter = original && {
    ...original,
    ...Object.fromEntries(
      Object.entries(chapterNotes[original.id]!).map(([key, en]) => [
        key,
        tr(original[key as keyof typeof original] as string, en),
      ]),
    ),
  };
  if (!id)
    return (
      <>
        <header className="pagehead">
          <div className="eyebrow">01 / Learning modules</div>
          <h1>The field guide.</h1>
          <p>
            {tr(
              'Mulai dari alfabet dan string, lalu pelajari grammar, mesin, dan kompleksitas.',
              'Start with alphabets and strings, then explore grammars, machines and complexity.',
            )}
          </p>
        </header>
        <section style={{ marginBottom: 24 }}>
          <a className="card row between" href="#/learn/foundation">
            <div>
              <span className="micro">00 / Prerequisite</span>
              <h3>Foundations of Formal Language</h3>
              <p>
                {tr(
                  'Alphabet, string, grammar, production rule, dan automata.',
                  'Alphabets, strings, grammars, production rules and automata.',
                )}
              </p>
            </div>
            <span className="arrow">↗</span>
          </a>
        </section>
        <ChapterCards />
        <StudyProgress />
      </>
    );
  if (!chapter)
    return (
      <section className="pagehead">
        <h1>{tr('Modul tidak ditemukan', 'Module not found')}</h1>
        <a className="btn" href="#/learn">
          {tr('Kembali ke daftar modul', 'Back to the modules')}
        </a>
      </section>
    );
  const index = chapters.findIndex((c) => c.id === id);
  function toggleRead() {
    const next = read.includes(id!) ? read.filter((key) => key !== id) : [...read, id!];
    setRead(next);
    try {
      localStorage.setItem(progressKey, JSON.stringify(next));
    } catch {
      /* Session-only progress. */
    }
  }
  return (
    <>
      <header className="pagehead">
        <div className="eyebrow">Learn / Chapter {chapter.n}</div>
        <h1>{chapter.title}</h1>
        <p>{chapter.desc}</p>
      </header>
      <div className="study-layout">
        <aside className="sidebar">
          <nav className="sidebox" aria-label={tr('Bab', 'Chapters')}>
            <h4>Field guide</h4>
            {chapters.map((c) => (
              <a
                key={c.id}
                className={id === c.id ? 'current' : ''}
                aria-current={id === c.id ? 'page' : undefined}
                href={'#/learn/' + c.id}
              >
                {c.n} / {c.title}
              </a>
            ))}
          </nav>
          <div className="sidebox">
            <h4>{tr('Progres ringkasan', 'Overview progress')}</h4>
            <progress value={read.length} max={chapters.length} />
            <p>
              {read.length}/{chapters.length}
              {tr(' ringkasan dibaca', ' overviews read')}
            </p>
          </div>
        </aside>
        <article className="article">
          <div className="row between">
            <span className="tag color" style={{ background: chapter.color }}>
              {chapter.type}
            </span>
          </div>
          <h2>{tr('Gambaran umum', 'Overview')}</h2>
          <p>{chapter.intro}</p>
          <ChapterFormula id={chapter.id} fallback={chapter.formula} />
          {(
            [
              [tr('Definisi', 'Definition'), chapter.definition],
              [tr('Intuisi', 'Intuition'), chapter.analogy],
              [tr('Contoh kerja', 'Worked example'), chapter.example],
              [tr('Hubungan antarkonsep', 'Concept connections'), chapter.extra],
            ] as const
          ).map(([title, body]) => (
            <section key={title}>
              <h2>{title}</h2>
              <p>{body}</p>
            </section>
          ))}
          <div className="row">
            <a className="btn primary" href={preview('lab/' + chapter.lab)}>
              {tr('Coba eksperimen ↗', 'Try the experiment ↗')}
            </a>
            <a className="btn" href={preview('videos')}>
              {tr('Video kuliah', 'Video lecture')}
            </a>
          </div>
          <h2>{tr('Silabus', 'Syllabus')}</h2>
          <ol>
            {lessons[id]
              ? lessons[id]!.map((lesson, i) => (
                  <li key={i}>
                    <a href={'#/learn/' + id + '/' + (i + 1)}>{tr(...lesson.title)}</a>
                  </li>
                ))
              : chapter.topics.map((topic) => <li key={topic}>{topic}</li>)}
          </ol>
          <div className="row">
            <button className="btn primary" aria-pressed={read.includes(id)} onClick={toggleRead}>
              {read.includes(id)
                ? tr('Batalkan tanda dibaca', 'Mark overview unread')
                : tr('Tandai ringkasan sudah dibaca', 'Mark overview as read')}
            </button>
            {chapters[index - 1] && (
              <a className="btn" href={'#/learn/' + chapters[index - 1]!.id}>
                {tr('Bab sebelumnya', 'Previous chapter')}
              </a>
            )}
            {chapters[index + 1] && (
              <a className="btn" href={'#/learn/' + chapters[index + 1]!.id}>
                {tr('Bab berikutnya', 'Next chapter')}
              </a>
            )}
          </div>
        </article>
        <aside className="rightbar">
          <div className="sidebox">
            <h4>{tr('Video kuliah', 'Video lecture')}</h4>
            <p>
              {tr('Satu video untuk empat modul utama.', 'One video for all four core modules.')}
            </p>
            <a href={preview('videos')}>{tr('Buka halaman video ↗', 'Open the lecture page ↗')}</a>
          </div>
        </aside>
      </div>
    </>
  );
}
