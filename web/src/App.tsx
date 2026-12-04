import { useLanguage } from './config/language';
import { Presentation } from './components/Presentation';
const Lesson = lazy(() => import('./components/Lesson').then((m) => ({ default: m.Lesson })));
const Laboratory = lazy(() =>
  import('./components/Laboratory').then((m) => ({ default: m.Laboratory })),
);
const Practice = lazy(() => import('./components/Practice').then((m) => ({ default: m.Practice })));
const ConceptMap = lazy(() =>
  import('./components/ConceptMap').then((m) => ({ default: m.ConceptMap })),
);
import { About, Portfolio, Resources, Video } from './components/ReferencePages';
const Learn = lazy(() => import('./components/Learn').then((m) => ({ default: m.Learn })));
import { useEffect, useRef, useState } from 'react';
import { Home, preview } from './components/Home';
import { lazy, Suspense } from 'react';
import './styles/editorial.css';

const nav = [
  ['', 'Home'],
  ['learn', 'Learn'],
  ['lab', 'Laboratory'],
  ['videos', 'Video'],
  ['practice', 'Practice'],
  ['map', 'Map'],
  ['resources', 'Resources'],
  ['about', 'About'],
] as const;
function SearchTitle({ title, query }: { title: string; query: string }) {
  const term = query.trim();
  const start = title.toLowerCase().indexOf(term.toLowerCase());
  if (!term || start < 0) return <>{title}</>;
  return (
    <>
      {title.slice(0, start)}
      <mark>{title.slice(start, start + term.length)}</mark>
      {title.slice(start + term.length)}
    </>
  );
}
function Brand() {
  return (
    <a className="brand" href="#/">
      <span className="brand-mark">A*</span>
      <strong>
        AUTOMATA<span>LAB.</span>
      </strong>
    </a>
  );
}
export default function App() {
  const [english, setEnglish] = useLanguage();
  useEffect(() => {
    document.documentElement.lang = english ? 'en' : 'id';
  }, [english]);
  const [hash, setHash] = useState(() => location.hash);
  useEffect(() => {
    const navigate = () => {
      setHash(location.hash);
      setMenu(false);
      dialog.current?.close();
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', navigate);
    return () => window.removeEventListener('hashchange', navigate);
  }, []);
  const [page, chapter, topic] = hash.replace(/^#\/?/, '').split('/');
  useEffect(() => {
    const label = nav.find(([route]) => route === page)?.[1];
    document.title = page
      ? [
          topic ? chapter + ' · ' + topic : chapter,
          label ?? (english ? 'Page not found' : 'Halaman tidak ditemukan'),
          'AutomataLab',
        ]
          .filter(Boolean)
          .join(' | ')
      : 'AutomataLab | Understand the Logic Behind Computation.';
  }, [page, chapter, topic, english]);
  const [menu, setMenu] = useState(false);
  const [query, setQuery] = useState('');
  const dialog = useRef<HTMLDialogElement>(null);
  const [dark, setDark] = useState(() => {
    try {
      return localStorage.getItem('al-dark') === 'true';
    } catch {
      return false;
    }
  });
  useEffect(() => {
    document.body.classList.toggle('dark', dark);
    try {
      localStorage.setItem('al-dark', JSON.stringify(dark));
    } catch {
      /* Preference remains in memory. */
    }
  }, [dark]);
  const [searchOpen, setSearchOpen] = useState(false);
  const [results, setResults] = useState<{ route: string; title: string }[]>([]);
  useEffect(() => {
    let current = true;
    if (searchOpen)
      void import('./content/search').then((m) => {
        if (current) setResults(m.search(query, english));
      });
    return () => {
      current = false;
    };
  }, [query, searchOpen, english]);
  return (
    <>
      <a
        href="#app"
        className="skip-link"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById('app')?.focus();
        }}
      >
        {english ? 'Skip navigation' : 'Lewati navigasi'}
      </a>
      <header className="mast">
        <div className="topline">
          <div className="wrap">
            <span>F.L.A. / FIELD NOTES IN COMPUTER SCIENCE</span>
            <select
              aria-label="Bahasa / Language"
              className="language-choice"
              value={english ? 'en' : 'id'}
              onChange={(e) => setEnglish(e.target.value === 'en')}
            >
              <option value="id">ID</option>
              <option value="en">EN</option>
            </select>
            <span>VOL. 01 — THEORY OF COMPUTATION ◆ OPEN ACCESS</span>
          </div>
        </div>
        <nav className="wrap nav" aria-label={english ? 'Main navigation' : 'Navigasi utama'}>
          <Brand />
          <div id="navlinks" className={'navlinks' + (menu ? ' open' : '')}>
            {nav.map(([route, title]) => (
              <a
                key={route}
                className={route === page ? 'active' : ''}
                href={route ? preview(route) : '#/'}
                onClick={() => setMenu(false)}
              >
                {title}
              </a>
            ))}
          </div>
          <div className="actions">
            <button
              className="iconbtn"
              aria-label={english ? 'Search lessons' : 'Cari materi'}
              onClick={() => {
                setSearchOpen(true);
                dialog.current?.showModal();
              }}
            >
              ⌕
            </button>
            <button
              className="iconbtn"
              aria-label={english ? 'Dark theme' : 'Tema gelap'}
              aria-pressed={dark}
              onClick={() => setDark(!dark)}
            >
              ◐
            </button>
            <button
              className="iconbtn menu"
              aria-controls="navlinks"
              aria-expanded={menu}
              aria-label="Menu"
              onClick={() => setMenu(!menu)}
            >
              ☰
            </button>
          </div>
        </nav>
      </header>
      <main id="app" tabIndex={-1} className="wrap">
        <Suspense fallback={<p role="status">Memuat halaman…</p>}>
          {page === 'learn' && chapter && topic ? (
            <Lesson module={chapter} key={chapter + '-' + topic} number={Number(topic)} />
          ) : page === 'learn' ? (
            <Learn key={chapter} id={chapter} />
          ) : page === 'lab' ? (
            <Laboratory key={chapter} id={chapter} />
          ) : page === 'practice' ? (
            <Practice key={chapter} id={chapter} />
          ) : page === 'map' ? (
            <ConceptMap />
          ) : page === 'about' ? (
            <About />
          ) : page === 'resources' ? (
            <Resources />
          ) : page === 'videos' ? (
            <Video />
          ) : page ? (
            <section className="pagehead">
              <h1>{english ? 'Page not found' : 'Halaman tidak ditemukan'}</h1>
              <a href="#/">{english ? 'Back to home' : 'Kembali ke beranda'}</a>
            </section>
          ) : (
            <Home />
          )}
        </Suspense>
        {['learn', 'lab', 'map', 'practice'].includes(page ?? '') && <Presentation route={hash} />}
      </main>
      <footer className="footer">
        <div className="wrap">
          <Brand />
          <p>Understand the Logic Behind Computation.</p>
          <div className="footer-links">
            <a href={preview('about')} className="micro">
              About & Credits ↗
            </a>
            <Portfolio />
          </div>
        </div>
      </footer>
      <dialog
        onKeyDown={(e) => {
          if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
          const links = Array.from(
            e.currentTarget.querySelectorAll<HTMLAnchorElement>('.search-list a'),
          );
          if (!links.length) return;
          e.preventDefault();
          const current = links.findIndex((link) => link === document.activeElement);
          const next =
            current < 0
              ? e.key === 'ArrowDown'
                ? 0
                : links.length - 1
              : (current + (e.key === 'ArrowDown' ? 1 : -1) + links.length) % links.length;
          links[next]?.focus();
        }}
        onClose={() => setSearchOpen(false)}
        ref={dialog}
        aria-labelledby="search-title"
      >
        <div className="row between">
          <h2 id="search-title">{english ? 'Search lessons' : 'Cari materi'}</h2>
          <button
            className="iconbtn"
            aria-label={english ? 'Close' : 'Tutup'}
            onClick={() => dialog.current?.close()}
          >
            ×
          </button>
        </div>
        <input
          autoFocus
          className="search"
          aria-label={english ? 'Search term' : 'Kata pencarian'}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <div className="search-list">
          {results.length ? (
            results.map((x) => (
              <a
                href={preview(x.route)}
                key={x.route + '-' + x.title}
                onClick={() => dialog.current?.close()}
              >
                <SearchTitle title={x.title} query={query} />
              </a>
            ))
          ) : (
            <p role="status">{english ? 'No results.' : 'Tidak ditemukan.'}</p>
          )}
        </div>
      </dialog>
    </>
  );
}
