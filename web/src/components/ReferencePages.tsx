import { useEffect, useState } from 'react';
import { useTranslation } from '../config/language';
import { site } from '../config/site';
import { httpsLink, youtubeId } from '../config/links';
import { chapters } from '../content/curriculum';
import { glossary } from '../content/glossary';
import { references } from '../content/references';
import { href } from '../routes';
import { Math as TeX, T, useBi } from './Rich';

function Heading({ title, intro }: { title: string; intro: string }) {
  return (
    <header className="pagehead">
      <h1>{title}</h1>
      <p>{intro}</p>
    </header>
  );
}

export function Portfolio() {
  const url = httpsLink(site.developerProfile.portfolioUrl);
  return url ? (
    <a className="btn" href={url.href} target="_blank" rel="noopener noreferrer">
      Visit My Portfolio ↗
    </a>
  ) : null; // No portfolio yet: show nothing rather than a placeholder.
}

export function About() {
  const tr = useTranslation();
  const repo = httpsLink(site.repositoryUrl);
  return (
    <>
      <Heading
        title="Inside AutomataLab."
        intro={tr(
          'Laboratorium belajar interaktif yang berfokus pada satu topik: Context-Sensitive Grammar.',
          'An interactive learning laboratory focused on a single topic: context-sensitive grammars.',
        )}
      />
      <div className="cards">
        <article className="card">
          <h2>{tr('Empat pertanyaan', 'Four questions')}</h2>
          <ol>
            {chapters.map((c) => (
              <li key={c.id}>
                <a href={href('learn/' + c.id)}>
                  <T text={c.question} />
                </a>
              </li>
            ))}
          </ol>
          <p className="micro">
            {tr(
              'Sederhanakan cakupan. Perdalam pengetahuan. Perbaiki pengalaman.',
              'Simplify the scope. Deepen the knowledge. Improve the experience.',
            )}
          </p>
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
          <h2>{tr('Teknologi & privasi', 'Technology & privacy')}</h2>
          <p>
            {tr(
              'React, TypeScript, dan Vite; situs statis tanpa server, akun, atau analitik. Simulasi berjalan di browser Anda. Kemajuan, penanda, bahasa, dan tema disimpan hanya di perangkat ini.',
              'React, TypeScript and Vite; a static site with no server, accounts or analytics. Simulations run in your browser. Progress, bookmarks, language and theme stay on this device.',
            )}
          </p>
          {repo && (
            <a href={repo.href} target="_blank" rel="noopener noreferrer">
              {tr('Repository GitHub ↗', 'GitHub repository ↗')}
            </a>
          )}
          <a href={href('resources/references')}>
            {tr('Rujukan akademis ↗', 'Academic references ↗')}
          </a>
        </article>
        <article className="card">
          <h2>{tr('Batasan yang jujur', 'Honest limits')}</h2>
          <ul>
            <li>
              {tr(
                'Simulator LBA menjalankan satu mesin deterministik untuk aⁿbⁿcⁿ; ia bukan simulator LBA universal.',
                'The LBA simulator runs one deterministic machine for aⁿbⁿcⁿ; it is not a universal LBA simulator.',
              )}
            </li>
            <li>
              {tr(
                'Membership Explorer menjawab UNKNOWN bila batas pencarian habis; itu bukan penolakan.',
                'The Membership Explorer answers UNKNOWN when its search budget runs out; that is not a rejection.',
              )}
            </li>
            <li>
              {tr(
                'Apakah LBA deterministik sama kuat dengan nondeterministik masih terbuka.',
                'Whether deterministic LBAs are as powerful as nondeterministic ones is still open.',
              )}
            </li>
          </ul>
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
        title="The video lecture."
        intro={tr(
          'Satu video kuliah tentang Context-Sensitive Grammar yang mengikuti keempat bab.',
          'One lecture on context-sensitive grammars that follows the four chapters.',
        )}
      />
      <div className="study-layout video-layout">
        <article className="article">
          <h2>Context-Sensitive Grammar</h2>
          {id ? (
            <>
              <p>
                {tr(
                  'Memuat pemutar akan menghubungkan browser Anda dengan YouTube.',
                  'Loading the player connects your browser to YouTube.',
                )}
              </p>
              {start === null ? (
                <button className="btn primary" onClick={() => setStart(0)}>
                  {tr('Muat video', 'Load video')}
                </button>
              ) : (
                <iframe
                  title={tr(
                    'Kuliah Context-Sensitive Grammar',
                    'Context-sensitive grammar lecture',
                  )}
                  className="video-frame"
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
            <div className="empty-state">
              <span className="empty-icon" aria-hidden="true">
                ▶
              </span>
              <p>
                {tr(
                  'Video kuliah belum tersedia. Semua materi dapat dibaca langsung di bab-bab berikut.',
                  'The lecture video is not available yet. All material can be read directly in the chapters below.',
                )}
              </p>
            </div>
          )}
        </article>
        <aside className="sidebox">
          <h3>{tr('Indeks bab', 'Chapter index')}</h3>
          <ol className="toc">
            {chapters.map((c) => {
              const time = site.lecture.chapters[c.id];
              return (
                <li key={c.id}>
                  <a href={href('learn/' + c.id)}>
                    <span className="toc-no">{c.n}</span> <T text={c.title} />
                  </a>
                  {id && time !== null && Number.isSafeInteger(time) && time >= 0 && (
                    <button className="btn small" onClick={() => setStart(time)}>
                      {tr('Putar dari ', 'Play from ')}
                      {Math.floor(time / 60)}:{String(time % 60).padStart(2, '0')}
                    </button>
                  )}
                </li>
              );
            })}
          </ol>
        </aside>
      </div>
    </>
  );
}

const cheat: { title: [string, string]; tex?: string; text: [string, string] }[] = [
  {
    title: ['Grammar', 'Grammar'],
    tex: String.raw`G = (V, \Sigma, P, S)`,
    text: [
      'V nonterminal, Σ terminal, P produksi, S ∈ V simbol awal.',
      'V nonterminals, Σ terminals, P productions, S ∈ V the start symbol.',
    ],
  },
  {
    title: ['Aturan kontekstual', 'Contextual rule'],
    tex: String.raw`\alpha A \beta \to \alpha \gamma \beta,\ \gamma \ne \varepsilon`,
    text: [
      'α, β boleh kosong dan dipertahankan; A satu nonterminal.',
      'α, β may be empty and are preserved; A is one nonterminal.',
    ],
  },
  {
    title: ['Non-contracting', 'Noncontracting'],
    tex: String.raw`u \to v,\ |u| \le |v|`,
    text: [
      'Setara dengan CSG pada tingkat kelas bahasa; bukan aturan demi aturan (CB → BC).',
      'Equivalent to CSGs at the language-class level, not rule by rule (CB → BC).',
    ],
  },
  {
    title: ['Pengecualian ε', 'ε exception'],
    tex: String.raw`S \to \varepsilon`,
    text: [
      'Hanya jika S tidak muncul di sisi kanan mana pun.',
      'Only if S appears on no right-hand side.',
    ],
  },
  {
    title: ['Langkah derivasi', 'Derivation step'],
    tex: String.raw`x\,u\,y \Rightarrow x\,v\,y`,
    text: [
      'Satu aturan, satu kemunculan. ⇒* = nol langkah atau lebih.',
      'One rule, one occurrence. ⇒* = zero or more steps.',
    ],
  },
  {
    title: ['Hierarki', 'Hierarchy'],
    tex: String.raw`\mathrm{REG} \subsetneq \mathrm{CFL} \subsetneq \mathrm{CSL} \subsetneq \mathrm{RE}`,
    text: [
      'Type 3 ⊂ Type 2 ⊂ Type 1 ⊂ Type 0 (konvensi ε disesuaikan).',
      'Type 3 ⊂ Type 2 ⊂ Type 1 ⊂ Type 0 (ε conventions aligned).',
    ],
  },
  {
    title: ['Grammar aⁿbⁿcⁿ', 'The aⁿbⁿcⁿ grammar'],
    text: [
      'S → aSBC | aBC · CB → BC · aB → ab · bB → bb · bC → bc · cC → cc',
      'S → aSBC | aBC · CB → BC · aB → ab · bB → bb · bC → bc · cC → cc',
    ],
  },
  {
    title: ['Panjang derivasi', 'Derivation length'],
    tex: String.raw`\tfrac{n^2 + 5n}{2}`,
    text: [
      'Langkah derivasi terpendek aⁿbⁿcⁿ dengan grammar di atas.',
      'Steps in the shortest derivation of aⁿbⁿcⁿ with the grammar above.',
    ],
  },
  {
    title: ['LBA', 'LBA'],
    tex: String.raw`\vdash w \dashv`,
    text: [
      'Head tidak pernah melewati penanda; n sel data + 2 penanda.',
      'The head never passes the markers; n data cells + 2 markers.',
    ],
  },
  {
    title: ['Konfigurasi', 'Configurations'],
    tex: String.raw`|Q|\cdot(n+2)\cdot|\Gamma|^{n}`,
    text: [
      'Berhingga, sehingga run yang tidak berhenti dapat dideteksi.',
      'Finitely many, so a non-halting run can be detected.',
    ],
  },
  {
    title: ['Teorema', 'Theorem'],
    tex: String.raw`\mathrm{CSL} = \mathcal{L}(\mathrm{NLBA}) = \mathrm{NSPACE}(n)`,
    text: [
      'Kuroda (1964); komplemen tertutup: Immerman–Szelepcsényi (1988).',
      'Kuroda (1964); closed under complement: Immerman–Szelepcsényi (1988).',
    ],
  },
  {
    title: ['Masalah terbuka', 'Open problem'],
    tex: String.raw`\mathrm{DSPACE}(n) \overset{?}{=} \mathrm{NSPACE}(n)`,
    text: ['Masalah LBA pertama: belum terpecahkan.', 'The first LBA problem: unsolved.'],
  },
];

export function Resources({ anchor }: { anchor?: string }) {
  const tr = useTranslation();
  const pick = useBi();
  const [query, setQuery] = useState('');
  useEffect(() => {
    if (anchor)
      requestAnimationFrame(() =>
        document.getElementById(anchor)?.scrollIntoView({ block: 'start' }),
      );
  }, [anchor]);
  const q = query.trim().toLocaleLowerCase();
  const matches = glossary.filter((g) =>
    (g.term + ' ' + pick(g.definition)).toLocaleLowerCase().includes(q),
  );
  return (
    <>
      <Heading
        title="Field notes."
        intro={tr(
          'Glosarium, lembar ringkas, peta konsep, dan rujukan akademis untuk Context-Sensitive Grammar.',
          'Glossary, cheat sheet, concept map and academic references for context-sensitive grammars.',
        )}
      />
      <nav className="resource-nav" aria-label={tr('Bagian sumber', 'Resource sections')}>
        <a className="btn" href={href('resources/glossary')}>
          {tr('Glosarium', 'Glossary')}
        </a>
        <a className="btn" href={href('resources/cheat-sheet')}>
          {tr('Lembar ringkas', 'Cheat sheet')}
        </a>
        <a className="btn" href={href('map')}>
          {tr('Peta konsep', 'Concept map')} ↗
        </a>
        <a className="btn" href={href('resources/references')}>
          {tr('Rujukan', 'References')}
        </a>
        <button className="btn" onClick={() => window.print()}>
          {tr('Cetak', 'Print')}
        </button>
      </nav>
      <section className="section" id="cheat-sheet" aria-labelledby="cs-h">
        <h2 id="cs-h">{tr('Lembar ringkas', 'Cheat sheet')}</h2>
        <div className="cheat-grid">
          {cheat.map((c) => (
            <div className="cheat" key={c.title[1]}>
              <span className="micro">{pick(c.title)}</span>
              {c.tex && <TeX tex={c.tex} display />}
              <p>{pick(c.text)}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="section" id="glossary" aria-labelledby="gl-h">
        <h2 id="gl-h">{tr('Glosarium', 'Glossary')}</h2>
        <label className="field">
          <span>{tr('Cari istilah', 'Find a term')}</span>
          <input className="search" value={query} onChange={(e) => setQuery(e.target.value)} />
        </label>
        <dl className="glossary">
          {matches.map((g) => (
            <div key={g.term}>
              <dt>
                <a href={href(g.route)}>{g.term}</a>
              </dt>
              <dd>{pick(g.definition)}</dd>
            </div>
          ))}
        </dl>
        {!matches.length && (
          <p role="status">{tr('Tidak ada istilah yang cocok.', 'No terms match your search.')}</p>
        )}
      </section>
      <section className="section" id="references" aria-labelledby="ref-h">
        <h2 id="ref-h">{tr('Rujukan akademis', 'Academic references')}</h2>
        <ol className="references">
          {references.map((r) => {
            const url = r.url ? httpsLink(r.url) : null;
            return (
              <li key={r.id} id={'ref-' + r.id}>
                <p>{r.citation}</p>
                <p className="micro">{pick(r.scope)}</p>
                {url && (
                  <a href={url.href} target="_blank" rel="noopener noreferrer">
                    {url.hostname === 'doi.org'
                      ? 'doi:' + decodeURIComponent(url.pathname.slice(1))
                      : url.hostname}{' '}
                    ↗
                  </a>
                )}
              </li>
            );
          })}
        </ol>
      </section>
    </>
  );
}
