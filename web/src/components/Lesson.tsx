import { useLanguage } from '../config/language';
import { reading } from '../content/readings';
import { chapters } from '../content/chapters';
import { useState } from 'react';
import { lessons } from '../content/lessons';
export function Lesson({ number, module }: { number: number; module: string }) {
  const foundations = lessons[module] ?? [];
  const lesson = foundations[number - 1],
    key = module + '-' + number;
  const [en, E] = useLanguage();
  const [flags, F] = useState(() => {
    try {
      return ['read', 'saved'].map(
        (flag) => localStorage.getItem('automatalab.' + flag + '.' + key) === '1',
      );
    } catch {
      return [false, false];
    }
  });
  if (!lesson)
    return (
      <div className="pagehead">
        <h1>Materi tidak ditemukan</h1>
        <a href={'#/learn/' + module}>{chapters.find((c) => c.id === module)?.title}</a>
      </div>
    );
  const i = en ? 1 : 0;
  const [sourceTitle, sourceUrl] = reading(module, number);
  function toggle(index: number) {
    const next = flags.map((v, j) => (index === j ? !v : v));
    F(next);
    try {
      localStorage.setItem(
        'automatalab.' + ['read', 'saved'][index] + '.' + key,
        next[index] ? '1' : '0',
      );
    } catch {
      /* session state remains available */
    }
  }
  return (
    <article className="article" lang={en ? 'en' : 'id'}>
      <header className="pagehead">
        <a href={'#/learn/' + module}>{chapters.find((c) => c.id === module)?.title}</a>
        <div className="micro">
          {number} / {foundations.length}
        </div>
        <h1>{lesson.title[i]}</h1>
        <button className="btn" onClick={() => E(!en)}>
          {en ? 'Bahasa Indonesia' : 'English'}
        </button>
      </header>
      <h2>{lesson.question[i]}</h2>
      <p>{lesson.definition[i]}</p>
      <h2>{en ? 'Worked example' : 'Contoh kerja'}</h2>
      <p>{lesson.example[i]}</p>
      <details>
        <summary>{lesson.check[i]}</summary>
        <p>{lesson.answer[i]}</p>
      </details>
      <div className="row">
        <button className="btn" aria-pressed={flags[0]} onClick={() => toggle(0)}>
          {en
            ? flags[0]
              ? 'Completed'
              : 'Mark complete'
            : flags[0]
              ? 'Selesai dibaca'
              : 'Tandai selesai'}
        </button>
        <button className="btn" aria-pressed={flags[1]} onClick={() => toggle(1)}>
          {en ? (flags[1] ? 'Bookmarked' : 'Bookmark') : flags[1] ? 'Tersimpan' : 'Simpan bookmark'}
        </button>
      </div>
      <nav className="row">
        {number > 1 && (
          <a className="btn" href={'#/learn/' + module + '/' + (number - 1)}>
            {en ? 'Previous' : 'Sebelumnya'}
          </a>
        )}
        {number < foundations.length && (
          <a className="btn" href={'#/learn/' + module + '/' + (number + 1)}>
            {en ? 'Next' : 'Berikutnya'}
          </a>
        )}
        <a
          className="btn"
          href={
            '#/lab/' +
            (module === 'cc'
              ? 'complexity'
              : module === 'tm'
                ? 'tm'
                : module === 'csg'
                  ? 'derive'
                  : 'analyzer')
          }
        >
          {en ? 'Open lab' : 'Buka lab'}
        </a>
      </nav>
      <p>
        <a href={sourceUrl}>{sourceTitle}</a>
      </p>
    </article>
  );
}
