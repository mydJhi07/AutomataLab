import { useTranslation } from '../config/language';
import { chapters, sectionCount } from '../content/curriculum';
import { progressActions, useProgress } from '../state/progress';
import { href } from '../routes';
import { ChapterArt } from './art/ChapterArt';
import { T } from './Rich';

export function Learn() {
  const tr = useTranslation();
  const progress = useProgress();
  const bookmarks = progress.saved
    .map((key) => {
      const [c, s] = key.split('/');
      const chapter = chapters.find((x) => x.id === c);
      const section = chapter?.sections.find((x) => x.id === s);
      return chapter && section ? { key, chapter, section } : null;
    })
    .filter((x) => x !== null);
  const nextUp = chapters
    .flatMap((c) => c.sections.map((s) => ({ c, s })))
    .find(({ c, s }) => !progress.read.includes(c.id + '/' + s.id));
  return (
    <>
      <header className="pagehead">
        <h1>{tr('Empat bab. Satu grammar.', 'Four chapters. One grammar.')}</h1>
        <p>
          {tr(
            'Setiap bab menjawab satu pertanyaan tentang Context-Sensitive Grammar: apa itu, bagaimana dibandingkan, bagaimana aturan bekerja, dan mesin apa yang mengenalinya.',
            'Each chapter answers one question about context-sensitive grammars: what they are, how they compare, how their rules work, and which machine recognises them.',
          )}
        </p>
      </header>
      <ol className="roadmap" aria-label={tr('Alur belajar', 'Learning path')}>
        {chapters.map((c) => (
          <li key={c.id} style={{ ['--chapter' as string]: c.color }}>
            <span className="micro">{c.n}</span>
            <strong>
              <T text={c.verb} />
            </strong>
          </li>
        ))}
      </ol>
      <div className="progress-strip">
        <span className="micro">
          {progress.read.length}/{sectionCount} {tr('bagian dipahami', 'sections understood')}
        </span>
        <progress
          max={sectionCount}
          value={progress.read.length}
          aria-label={tr('Kemajuan belajar', 'Learning progress')}
        />
        {nextUp && (
          <a className="btn primary" href={href('learn/' + nextUp.c.id + '/' + nextUp.s.id)}>
            {progress.read.length ? tr('Lanjutkan', 'Continue') : tr('Mulai', 'Start')}:{' '}
            <T text={nextUp.s.title} /> →
          </a>
        )}
        {progress.read.length > 0 && (
          <button
            className="btn small"
            onClick={() => {
              if (
                confirm(
                  tr(
                    'Hapus tanda "dipahami" di semua bagian?',
                    'Clear "understood" marks on every section?',
                  ),
                )
              )
                progressActions.resetRead();
            }}
          >
            {tr('Atur ulang kemajuan', 'Reset progress')}
          </button>
        )}
      </div>
      <div className="chapter-list">
        {chapters.map((c) => {
          const done = c.sections.filter((s) => progress.read.includes(c.id + '/' + s.id)).length;
          return (
            <article
              key={c.id}
              className="chapter-row"
              style={{ ['--chapter' as string]: c.color }}
            >
              <div className="chapter-art">
                <ChapterArt id={c.id} />
              </div>
              <div className="chapter-body">
                <div className="row between">
                  <span className="module-num">{c.n}</span>
                  <span className="micro">
                    {done}/{c.sections.length} {tr('dipahami', 'understood')}
                  </span>
                </div>
                <h2>
                  <a href={href('learn/' + c.id)}>
                    <T text={c.title} />
                  </a>
                </h2>
                <p className="chapter-question">
                  <T text={c.question} />
                </p>
                <p>
                  <T text={c.lead} />
                </p>
                <ol className="section-links">
                  {c.sections.map((s, i) => (
                    <li key={s.id}>
                      <a href={href('learn/' + c.id + '/' + s.id)}>
                        <span className="toc-no">
                          {c.n}.{i + 1}
                        </span>{' '}
                        <T text={s.title} />
                        {progress.read.includes(c.id + '/' + s.id) && (
                          <span className="toc-done"> ✓</span>
                        )}
                      </a>
                    </li>
                  ))}
                </ol>
              </div>
            </article>
          );
        })}
      </div>
      <section className="section" aria-labelledby="bm">
        <h2 id="bm">{tr('Penanda', 'Bookmarks')}</h2>
        {bookmarks.length ? (
          <ul className="bookmark-list">
            {bookmarks.map((b) => (
              <li key={b.key}>
                <a href={href('learn/' + b.key)}>
                  {b.chapter.n} · <T text={b.section.title} />
                </a>
                <button
                  className="btn small"
                  onClick={() => progressActions.toggleSaved(b.key)}
                  aria-label={tr('Hapus penanda', 'Remove bookmark')}
                >
                  ×
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="note">
            {tr(
              'Belum ada penanda. Gunakan ☆ di setiap bagian untuk menyimpannya di sini.',
              'No bookmarks yet. Use ☆ on any section to keep it here.',
            )}
          </p>
        )}
      </section>
    </>
  );
}
