import { lazy, Suspense, useEffect, useState } from 'react';
import { useTranslation } from '../config/language';
import { chapters, labById } from '../content/curriculum';
import { referenceById, shortCite } from '../content/references';
import type { Chapter as ChapterT, Section } from '../content/types';
import { progressActions, useProgress } from '../state/progress';
import { href } from '../routes';
import { Inline, Math as TeX, T, useBi } from './Rich';

const Figure = lazy(() => import('./figures/Figures').then((m) => ({ default: m.Figure })));

function ReadingBar() {
  const [ratio, setRatio] = useState(0);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - innerHeight;
        setRatio(max > 0 ? Math.min(1, scrollY / max) : 1);
      });
    };
    update();
    addEventListener('scroll', update, { passive: true });
    addEventListener('resize', update);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener('scroll', update);
      removeEventListener('resize', update);
    };
  }, []);
  return (
    <div className="reading-bar" aria-hidden="true">
      <span style={{ transform: `scaleX(${ratio})` }} />
    </div>
  );
}

function SectionView({
  chapter,
  section,
  index,
}: {
  chapter: ChapterT;
  section: Section;
  index: number;
}) {
  const tr = useTranslation();
  const pick = useBi();
  const progress = useProgress();
  const key = chapter.id + '/' + section.id;
  const read = progress.read.includes(key);
  const saved = progress.saved.includes(key);
  const lab = section.lab ? labById(section.lab) : undefined;
  const no = chapter.n + '.' + (index + 1);
  return (
    <section className="lesson-section" id={'s-' + section.id} aria-labelledby={'h-' + section.id}>
      <header className="lesson-head">
        <span className="section-no">{no}</span>
        <h2 id={'h-' + section.id}>
          <T text={section.title} />
        </h2>
        <div className="row section-actions">
          <button
            className={'btn small' + (read ? ' done' : '')}
            aria-pressed={read}
            onClick={() => progressActions.toggleRead(key)}
          >
            {read ? '✓ ' + tr('Dipahami', 'Understood') : tr('Tandai dipahami', 'Mark understood')}
          </button>
          <button
            className="btn small"
            aria-pressed={saved}
            onClick={() => progressActions.toggleSaved(key)}
            aria-label={
              saved
                ? tr('Hapus penanda', 'Remove bookmark')
                : tr('Tandai bagian ini', 'Bookmark this section')
            }
          >
            {saved ? '★' : '☆'}
          </button>
          <a
            className="btn small"
            href={href('learn/' + chapter.id + '/' + section.id)}
            aria-label={tr('Tautan ke bagian ini', 'Link to this section')}
          >
            #
          </a>
        </div>
      </header>
      <div className="question-box">
        <span className="micro">{tr('Pertanyaan pemantik', 'Guiding question')}</span>
        <p>
          <T text={section.question} />
        </p>
      </div>
      <h3 className="phase">{tr('Intuisi', 'Intuition')}</h3>
      {section.intuition.map((p, i) => (
        <p key={i}>
          <T text={p} />
        </p>
      ))}
      {section.analogy && (
        <aside className="analogy">
          <span className="micro">{tr('Analogi', 'Analogy')}</span>
          <p>
            <T text={section.analogy} />
          </p>
        </aside>
      )}
      {(section.formal || section.math) && (
        <div className="definition">
          <h3 className="phase">{tr('Definisi formal', 'Formal definition')}</h3>
          {section.formal?.map((p, i) => (
            <p key={i}>
              <T text={p} />
            </p>
          ))}
          {section.math?.map((m, i) => (
            <div className="formula" key={i}>
              <TeX tex={m} display />
            </div>
          ))}
        </div>
      )}
      {section.figure && (
        <figure className="lesson-figure">
          <Suspense fallback={<p role="status">{tr('Memuat ilustrasi…', 'Loading figure…')}</p>}>
            <Figure id={section.figure} />
          </Suspense>
          {section.caption && (
            <figcaption>
              <T text={section.caption} />
            </figcaption>
          )}
        </figure>
      )}
      {section.example && (
        <div className="worked">
          <h3 className="phase">
            {tr('Contoh', 'Worked example')}:{' '}
            <span className="nocase">
              <T text={section.example.title} />
            </span>
          </h3>
          <ol>
            {section.example.steps.map((s, i) => (
              <li key={i}>
                <T text={s} />
              </li>
            ))}
          </ol>
          {section.example.math?.map((m, i) => (
            <div className="formula" key={i}>
              <TeX tex={m} display />
            </div>
          ))}
        </div>
      )}
      {section.misconceptions && (
        <div className="misconceptions">
          <h3 className="phase">{tr('Miskonsepsi umum', 'Common misconceptions')}</h3>
          {section.misconceptions.map((m, i) => (
            <div className="misc" key={i}>
              <p className="wrong">
                <span aria-hidden="true">✗</span>{' '}
                <span className="sr-only">{tr('Keliru:', 'Wrong:')}</span> <T text={m.wrong} />
              </p>
              <p className="right">
                <span aria-hidden="true">✓</span>{' '}
                <span className="sr-only">{tr('Tepat:', 'Correct:')}</span> <T text={m.right} />
              </p>
            </div>
          ))}
        </div>
      )}
      {lab && (
        <a className="lab-callout" href={href('lab/' + lab.id)}>
          <span className="micro">
            {tr('Eksperimen', 'Experiment')} · Lab {lab.n}
          </span>
          <strong>
            <T text={lab.title} /> ↗
          </strong>
          <span>
            <T text={lab.tagline} />
          </span>
        </a>
      )}
      {(section.guided || section.exercise) && (
        <div className="practice-box">
          <h3 className="phase">{tr('Latihan', 'Practice')}</h3>
          {section.guided && (
            <div className="exercise">
              <span className="micro">{tr('Terbimbing', 'Guided')}</span>
              <p>
                <T text={section.guided.prompt} />
              </p>
              <details>
                <summary>{tr('Petunjuk', 'Hint')}</summary>
                <p>
                  <T text={section.guided.hint} />
                </p>
              </details>
              <details>
                <summary>{tr('Pembahasan', 'Solution')}</summary>
                <p>
                  <T text={section.guided.solution} />
                </p>
              </details>
            </div>
          )}
          {section.exercise && (
            <div className="exercise">
              <span className="micro">{tr('Mandiri', 'On your own')}</span>
              <p>
                <T text={section.exercise.prompt} />
              </p>
              <details>
                <summary>{tr('Jawaban', 'Answer')}</summary>
                <p>
                  <T text={section.exercise.solution} />
                </p>
              </details>
            </div>
          )}
        </div>
      )}
      {section.advanced && (
        <details className="advanced">
          <summary>
            {tr('Pendalaman', 'Going deeper')}: <T text={section.advanced.title} />
          </summary>
          {section.advanced.body.map((p, i) => (
            <p key={i}>
              <T text={p} />
            </p>
          ))}
          {section.advanced.math?.map((m, i) => (
            <div className="formula" key={i}>
              <TeX tex={m} display />
            </div>
          ))}
        </details>
      )}
      <div className="summary-box">
        <h3 className="phase">{tr('Kesimpulan', 'Conclusion')}</h3>
        <ul>
          {section.summary.map((s, i) => (
            <li key={i}>
              <T text={s} />
            </li>
          ))}
        </ul>
        {section.refs.length > 0 && (
          <p className="refs micro">
            {tr('Rujukan: ', 'References: ')}
            {section.refs.map((r, i) => {
              const ref = referenceById[r];
              return (
                <span key={r}>
                  {i ? '; ' : ''}
                  <a href={href('resources/ref-' + r)}>{ref ? shortCite(ref) : r}</a>
                </span>
              );
            })}
          </p>
        )}
      </div>
      {!read && (
        <p className="check-in">
          <Inline text={pick(['Sudah paham bagian ini?', 'Comfortable with this section?'])} />{' '}
          <button className="btn small" onClick={() => progressActions.setRead(key, true)}>
            ✓ {tr('Tandai dipahami', 'Mark understood')}
          </button>
        </p>
      )}
    </section>
  );
}

export function Chapter({ chapter, section }: { chapter: ChapterT; section?: string }) {
  const tr = useTranslation();
  const progress = useProgress();
  const [active, setActive] = useState(section ?? chapter.sections[0]!.id);
  const index = chapters.findIndex((c) => c.id === chapter.id);
  const prev = chapters[index - 1],
    next = chapters[index + 1];
  const done = chapter.sections.filter((s) =>
    progress.read.includes(chapter.id + '/' + s.id),
  ).length;
  useEffect(() => {
    if (!section) return;
    const el = document.getElementById('s-' + section);
    if (el) requestAnimationFrame(() => el.scrollIntoView({ block: 'start' }));
  }, [section]);
  useEffect(() => {
    const els = chapter.sections
      .map((s) => document.getElementById('s-' + s.id))
      .filter((e): e is HTMLElement => !!e);
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (visible) setActive(visible.target.id.slice(2));
      },
      { rootMargin: '-15% 0px -70% 0px' },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [chapter]);
  return (
    <>
      <ReadingBar />
      <header className="pagehead chapter-head" style={{ ['--chapter' as string]: chapter.color }}>
        <div className="eyebrow">
          {tr('Bab', 'Chapter')} {chapter.n} / <T text={chapter.verb} />
        </div>
        <h1>
          <T text={chapter.title} />
        </h1>
        <p className="chapter-question">
          <T text={chapter.question} />
        </p>
        <p>
          <T text={chapter.lead} />
        </p>
        <div className="formula chapter-formula">
          <TeX tex={chapter.formula} display />
        </div>
      </header>
      <div className="study-layout">
        <nav className="sidebar" aria-label={tr('Daftar isi bab', 'Chapter contents')}>
          <div className="sidebox">
            <span className="micro">
              {done}/{chapter.sections.length} {tr('dipahami', 'understood')}
            </span>
            <progress
              max={chapter.sections.length}
              value={done}
              aria-label={tr('Kemajuan bab', 'Chapter progress')}
            />
            <ol className="toc">
              {chapter.sections.map((s, i) => (
                <li key={s.id}>
                  <a
                    href={href('learn/' + chapter.id + '/' + s.id)}
                    aria-current={active === s.id ? 'location' : undefined}
                    className={active === s.id ? 'active' : ''}
                  >
                    <span className="toc-no">
                      {chapter.n}.{i + 1}
                    </span>
                    <span className="toc-title">
                      <T text={s.title} />
                    </span>
                    {progress.read.includes(chapter.id + '/' + s.id) && (
                      <span className="toc-done" aria-label={tr('dipahami', 'understood')}>
                        ✓
                      </span>
                    )}
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </nav>
        <article className="article">
          {chapter.sections.map((s, i) => (
            <SectionView key={s.id} chapter={chapter} section={s} index={i} />
          ))}
          <div className="chapter-end">
            <a className="btn primary" href={href('practice/' + chapter.id)}>
              ✎ {tr('Latihan bab ini', 'Practise this chapter')}
            </a>
            <a className="btn" href={href('lab/' + chapter.lab)}>
              ⚗ {tr('Buka lab terkait', 'Open the related lab')}
            </a>
          </div>
          <nav className="chapter-nav" aria-label={tr('Navigasi bab', 'Chapter navigation')}>
            {prev ? (
              <a href={href('learn/' + prev.id)} className="card">
                <span className="micro">
                  ← {tr('Bab', 'Chapter')} {prev.n}
                </span>
                <strong>
                  <T text={prev.title} />
                </strong>
              </a>
            ) : (
              <a href={href('learn')} className="card">
                <span className="micro">← {tr('Ikhtisar', 'Overview')}</span>
                <strong>{tr('Semua bab', 'All chapters')}</strong>
              </a>
            )}
            {next ? (
              <a href={href('learn/' + next.id)} className="card next">
                <span className="micro">
                  {tr('Bab', 'Chapter')} {next.n} →
                </span>
                <strong>
                  <T text={next.title} />
                </strong>
              </a>
            ) : (
              <a href={href('practice/final')} className="card next">
                <span className="micro">{tr('Selesai', 'Finish')} →</span>
                <strong>{tr('Asesmen akhir', 'Final assessment')}</strong>
              </a>
            )}
          </nav>
        </article>
      </div>
    </>
  );
}
