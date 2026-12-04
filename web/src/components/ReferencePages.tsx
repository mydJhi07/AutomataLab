import { useTranslation } from '../config/language';
import { useState } from 'react';
import { site, type ModuleId } from '../config/site';
import { httpsLink, youtubeId } from '../config/links';
import { chapters } from '../content/chapters';
import { glossaryEntries } from '../content/english-notes';
import { glossary } from '../content/glossary';

function Heading({ section, title, intro }: { section: string; title: string; intro: string }) {
  return (
    <header className="pagehead">
      <div className="eyebrow">{section}</div>
      <h1>{title}</h1>
      <p>{intro}</p>
    </header>
  );
}
export function Portfolio() {
  const tr = useTranslation();
  const url = httpsLink(site.developerProfile.portfolioUrl);
  return url ? (
    <a className="btn" href={url.href} target="_blank" rel="noopener noreferrer">
      Visit My Portfolio ↗
    </a>
  ) : (
    <span className="micro">{tr('Portofolio belum tersedia', 'Portfolio unavailable')}</span>
  );
}
export function About() {
  const tr = useTranslation();
  const repo = httpsLink(site.repositoryUrl);
  return (
    <>
      <Heading
        section="07 / About"
        title="Inside AutomataLab."
        intro={tr(
          'Laboratorium pembelajaran bahasa formal dan teori komputasi.',
          'A learning laboratory for formal languages and the theory of computation.',
        )}
      />
      <div className="cards">
        <article className="card">
          <h2>{tr('Tujuan akademis', 'Learning objectives')}</h2>
          <p>
            {tr(
              'Hubungkan aturan produksi dengan derivasi, jejak mesin dengan pengenalan bahasa, dan ukuran masukan dengan biaya komputasi.',
              'Connect production rules to derivations, machine traces to language recognition, and input size to computational cost.',
            )}
          </p>
          <a href="#/learn">{tr('Buka panduan belajar ↗', 'Open the field guide ↗')}</a>
        </article>
        <article className="card">
          <h2>{tr('Pengembang', 'Developer')}</h2>
          <p>
            {site.developerProfile.name ||
              tr(
                'Profil pengembang belum tersedia.',
                'The developer profile is not available yet.',
              )}
          </p>
          <Portfolio />
        </article>
        <article className="card">
          <h2>{tr('Teknologi', 'Technology')}</h2>
          <p>
            {tr(
              'React, TypeScript, dan Vite. Simulasi berjalan pada browser. Progres bacaan disimpan pada perangkat yang digunakan.',
              'React, TypeScript and Vite. Simulations run in the browser. Reading progress stays on this device.',
            )}
          </p>
          {repo && (
            <a href={repo.href} target="_blank" rel="noopener noreferrer">
              {tr('Repository GitHub ↗', 'GitHub repository ↗')}
            </a>
          )}
          <a href="#/resources">{tr('Rujukan akademis ↗', 'Academic references ↗')}</a>
        </article>
      </div>
    </>
  );
}
export function Video() {
  const tr = useTranslation();
  const id = youtubeId(site.lecture.youtubeUrl);
  const [start, setStart] = useState<number | null>(null);
  const watch = 'https://www.youtube.com/watch?v=' + id;
  return (
    <>
      <Heading
        section="03 / Video lecture"
        title="The video lecture."
        intro={tr(
          'Satu kuliah untuk Context-Sensitive Grammar, Unrestricted Grammar, Turing Machine, dan Computational Complexity.',
          'One lecture covering context-sensitive grammar, unrestricted grammar, Turing machines and computational complexity.',
        )}
      />
      <div className="study-layout">
        <article className="article">
          <h2>Formal Language and Automata</h2>
          {id ? (
            <>
              <p>
                {tr(
                  'Pemutar akan terhubung dengan layanan eksternal YouTube ketika dimuat.',
                  'Loading the player connects your browser to YouTube.',
                )}
              </p>
              {start === null ? (
                <button className="btn primary" onClick={() => setStart(0)}>
                  {tr('Muat video', 'Load video')}
                </button>
              ) : (
                <iframe
                  title={tr('Kuliah AutomataLab', 'AutomataLab lecture')}
                  style={{ width: '100%', aspectRatio: '16/9', border: 0 }}
                  src={'https://www.youtube-nocookie.com/embed/' + id + '?start=' + start}
                  allowFullScreen
                />
              )}
              <a
                className="btn"
                href={watch + (start ? '&t=' + start : '')}
                target="_blank"
                rel="noopener noreferrer"
              >
                {tr('Tonton di YouTube ↗', 'Watch on YouTube ↗')}
              </a>
            </>
          ) : (
            <p className="note">
              {tr(
                'Video kuliah belum tersedia. Anda dapat langsung membaca keempat modul di bawah.',
                'The lecture video is not available yet. You can read all four modules below.',
              )}
            </p>
          )}
        </article>
        <aside className="sidebox">
          <h3>{tr('Indeks bab', 'Chapter index')}</h3>
          {chapters.slice(1).map((c) => {
            const time = site.lecture.chapters[c.id as ModuleId];
            return (
              <div key={c.id}>
                <a href={'#/learn/' + c.id}>
                  {c.n} / {c.title}
                </a>
                {id && time !== null && Number.isSafeInteger(time) && time >= 0 && (
                  <button className="btn" onClick={() => setStart(time)}>
                    {tr('Putar dari ', 'Play from ')}
                    {Math.floor(time / 60)}:{String(time % 60).padStart(2, '0')}
                  </button>
                )}
              </div>
            );
          })}
        </aside>
      </div>
    </>
  );
}
export function Resources() {
  const tr = useTranslation();
  const [query, setQuery] = useState('');
  const matches = glossary
    .map(([term, definition]) => [term, tr(definition, glossaryEntries[term]![0])] as const)
    .filter((entry) =>
      entry.join(' ').toLocaleLowerCase().includes(query.trim().toLocaleLowerCase()),
    );
  return (
    <>
      <Heading
        section="06 / Resources"
        title="Field notes."
        intro={tr(
          'Telusuri istilah, bandingkan kelas bahasa, dan periksa rujukan akademis.',
          'Look up terms, compare language classes and consult academic references.',
        )}
      />
      <div className="cards">
        <section className="card">
          <h2>{tr('Glosarium', 'Glossary')}</h2>
          <label>
            {tr('Cari istilah', 'Find a term')}
            <input className="search" value={query} onChange={(e) => setQuery(e.target.value)} />
          </label>
          <dl>
            {matches.map(([term, description]) => (
              <div key={term}>
                <dt>
                  <strong>
                    <a href={'#/learn/' + glossaryEntries[term]![1]}>{term}</a>
                  </strong>
                </dt>
                <dd>{description}</dd>
              </div>
            ))}
          </dl>
          {!matches.length && (
            <p role="status">
              {tr('Tidak ada istilah yang cocok.', 'No terms match your search.')}
            </p>
          )}
        </section>
        <section className="card">
          <h2>{tr('Rujukan akademis', 'Academic references')}</h2>
          <p>
            <a href="https://ocw.mit.edu/courses/18-404j-theory-of-computation-fall-2020/">
              Michael Sipser · MIT 18.404J Theory of Computation
            </a>
          </p>
          <p>
            <a href="https://www.claymath.org/millennium/p-vs-np/">
              Clay Mathematics Institute · P vs NP
            </a>
          </p>
          <p>
            <a href="https://plato.stanford.edu/entries/turing-test/">
              Stanford Encyclopedia of Philosophy · The Turing Test
            </a>
          </p>
          <h3>{tr('Notasi ringkas', 'Notation reference')}</h3>
          <div className="formula">REG ⊊ CFL ⊊ CSL ⊊ RE</div>
          <p>
            {tr(
              'Simbol ⊊ berarti setiap bahasa dari kelas kiri termasuk di kelas kanan, dan ada bahasa di kelas kanan yang berada di luar kelas kiri.',
              'The symbol ⊊ means every language in the left class belongs to the right class, and at least one language on the right lies outside the left class.',
            )}
          </p>
          <div className="formula">
            P ⊆ NP
            <br />
            NP-complete = NP ∩ NP-hard
          </div>
          <button className="btn" onClick={() => window.print()}>
            {tr('Cetak catatan', 'Print notes')}
          </button>
        </section>
      </div>
    </>
  );
}
