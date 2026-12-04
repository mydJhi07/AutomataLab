import { lazy, Suspense } from 'react';
import { useTranslation } from '../config/language';
import { chapterById, labById, labs } from '../content/curriculum';
import { href } from '../routes';
import { T } from './Rich';

const views = {
  analyzer: lazy(() => import('./labs/AnalyzerLab').then((m) => ({ default: m.AnalyzerLab }))),
  derive: lazy(() => import('./labs/DerivationLab').then((m) => ({ default: m.DerivationLab }))),
  lba: lazy(() => import('./labs/LbaLab').then((m) => ({ default: () => <m.LbaLab /> }))),
  membership: lazy(() =>
    import('./labs/MembershipLab').then((m) => ({ default: m.MembershipLab })),
  ),
};

export function Laboratory({ id }: { id?: string }) {
  const tr = useTranslation();
  const lab = labById(id);
  if (!lab)
    return (
      <>
        <header className="pagehead">
          <h1>
            {tr('Jangan hanya membaca. Jalankan aturannya.', "Don't just read. Run the rules.")}
          </h1>
          <p>
            {tr(
              'Empat eksperimen, semuanya digerakkan oleh engine yang sama dengan materi: tidak ada animasi palsu.',
              'Four experiments, all driven by the same engines as the lessons: no scripted animations.',
            )}
          </p>
        </header>
        <div className="lab-grid">
          {labs.map((l) => {
            const ch = chapterById(l.chapter)!;
            return (
              <a
                key={l.id}
                className="lab-card"
                href={href('lab/' + l.id)}
                style={{ ['--chapter' as string]: ch.color }}
              >
                <span className="module-num">{l.n}</span>
                <h2>
                  <T text={l.title} />
                </h2>
                <p className="micro">
                  <T text={l.tagline} />
                </p>
                <p>
                  <T text={l.description} />
                </p>
                <span className="micro">
                  {tr('Bab', 'Chapter')} {ch.n} ↗
                </span>
              </a>
            );
          })}
        </div>
      </>
    );
  const View = views[lab.id];
  const ch = chapterById(lab.chapter)!;
  return (
    <>
      <header className="pagehead">
        <div className="eyebrow">
          <a href={href('lab')}>{tr('Laboratorium', 'Laboratory')}</a> / Lab {lab.n}
        </div>
        <h1>
          <T text={lab.title} />
        </h1>
        <p>
          <T text={lab.description} />
        </p>
        <p className="micro">
          {tr('Teori: ', 'Theory: ')}
          <a href={href('learn/' + ch.id)}>
            {tr('Bab', 'Chapter')} {ch.n} · <T text={ch.title} />
          </a>
        </p>
      </header>
      <Suspense fallback={<p role="status">{tr('Memuat lab…', 'Loading lab…')}</p>}>
        <View />
      </Suspense>
      <nav className="lab-switch" aria-label={tr('Lab lain', 'Other labs')}>
        {labs
          .filter((l) => l.id !== lab.id)
          .map((l) => (
            <a key={l.id} className="btn" href={href('lab/' + l.id)}>
              {l.n} · <T text={l.title} />
            </a>
          ))}
      </nav>
    </>
  );
}
