import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { useLanguage } from './config/language';
import { Presentation } from './components/Presentation';
import { Home } from './components/Home';
import { About, Portfolio, Resources, Video } from './components/ReferencePages';
import { chapterById, labById } from './content/curriculum';
import { href, parseRoute, type Route } from './routes';
import './styles/editorial.css';
import './styles/csg.css';

const Learn = lazy(() => import('./components/Learn').then((m) => ({ default: m.Learn })));
const Chapter = lazy(() => import('./components/Chapter').then((m) => ({ default: m.Chapter })));
const Laboratory = lazy(() =>
  import('./components/Laboratory').then((m) => ({ default: m.Laboratory })),
);
const Practice = lazy(() => import('./components/Practice').then((m) => ({ default: m.Practice })));
const ConceptMap = lazy(() =>
  import('./components/ConceptMap').then((m) => ({ default: m.ConceptMap })),
);

const nav = [
  ['', 'Home'],
  ['learn', 'Learn'],
  ['lab', 'Laboratory'],
  ['practice', 'Practice'],
  ['videos', 'Video'],
  ['resources', 'Resources'],
  ['about', 'About'],
] as const;
const navPage = (r: Route) =>
  r.page === 'chapter' ? 'learn' : r.page === 'map' ? 'resources' : r.page === 'home' ? '' : r.page;

function Removed({ topic }: { topic: string }) {
  const [english] = useLanguage();
  const tr = (a: string, b: string) => (english ? b : a);
  const what =
    topic === 'ug'
      ? 'Unrestricted Grammar'
      : topic === 'tm'
        ? 'Turing Machine'
        : topic === 'cc'
          ? 'Computational Complexity'
          : tr('Lab ini', 'This lab');
  return (
    <section className="pagehead notice">
      <div className="eyebrow">{tr('Cakupan diperbarui', 'Scope updated')}</div>
      <h1>{tr('Materi ini telah dipensiunkan.', 'This material has been retired.')}</h1>
      <p>
        {tr(
          what +
            ' tidak lagi menjadi bagian dari AutomataLab. Situs ini kini berfokus penuh pada Context-Sensitive Grammar. Mesin Turing tetap dibahas sekilas sebagai dasar Linear Bounded Automaton.',
          what +
            ' is no longer part of AutomataLab. The site now focuses entirely on context-sensitive grammars. Turing machines are still introduced briefly as the basis of linear bounded automata.',
        )}
      </p>
      <div className="row">
        <a className="btn primary" href={href('learn')}>
          {tr('Buka empat bab CSG', 'Open the four CSG chapters')}
        </a>
        <a className="btn" href={href('learn/recognize/what-is-lba')}>
          {tr('Mesin Turing → LBA', 'Turing machine → LBA')}
        </a>
      </div>
    </section>
  );
}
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
      if (!/^#\/(learn\/[^/]+\/|resources\/)/.test(location.hash)) window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', navigate);
    return () => window.removeEventListener('hashchange', navigate);
  }, []);
  const { route, redirect } = parseRoute(hash);
  useEffect(() => {
    if (redirect && redirect !== location.hash) history.replaceState(null, '', redirect);
  }, [redirect]);
  const page = navPage(route);
  useEffect(() => {
    const t = (pair: readonly [string, string]) => pair[english ? 1 : 0];
    const label =
      route.page === 'chapter'
        ? t(chapterById(route.chapter)!.title)
        : route.page === 'lab' && route.lab
          ? t(labById(route.lab)!.title)
          : route.page === 'notfound'
            ? english
              ? 'Page not found'
              : 'Halaman tidak ditemukan'
            : route.page === 'removed'
              ? english
                ? 'Retired material'
                : 'Materi dipensiunkan'
              : route.page === 'map'
                ? 'Concept map'
                : nav.find(([r]) => r === page)?.[1];
    document.title =
      route.page === 'home'
        ? 'AutomataLab | Context-Sensitive Grammar'
        : [label, 'AutomataLab'].filter(Boolean).join(' | ');
  }, [route, page, english]);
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
            <select
              aria-label="Bahasa / Language"
              className="language-choice"
              value={english ? 'en' : 'id'}
              onChange={(e) => setEnglish(e.target.value === 'en')}
            >
              <option value="id">ID</option>
              <option value="en">EN</option>
            </select>
          </div>
        </div>
        <nav className="wrap nav" aria-label={english ? 'Main navigation' : 'Navigasi utama'}>
          <Brand />
          <div id="navlinks" className={'navlinks' + (menu ? ' open' : '')}>
            {nav.map(([route, title]) => (
              <a
                key={route}
                className={route === page ? 'active' : ''}
                href={route ? href(route) : '#/'}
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
          {route.page === 'home' ? (
            <Home />
          ) : route.page === 'learn' ? (
            <Learn />
          ) : route.page === 'chapter' ? (
            <Chapter
              key={route.chapter}
              chapter={chapterById(route.chapter)!}
              section={route.section}
            />
          ) : route.page === 'lab' ? (
            <Laboratory key={route.lab ?? ''} id={route.lab} />
          ) : route.page === 'practice' ? (
            <Practice key={route.set ?? ''} id={route.set} />
          ) : route.page === 'map' ? (
            <ConceptMap />
          ) : route.page === 'about' ? (
            <About />
          ) : route.page === 'resources' ? (
            <Resources anchor={route.anchor} />
          ) : route.page === 'videos' ? (
            <Video />
          ) : route.page === 'removed' ? (
            <Removed topic={route.topic} />
          ) : (
            <section className="pagehead">
              <div className="eyebrow">404</div>
              <h1>{english ? 'Page not found' : 'Halaman tidak ditemukan'}</h1>
              <p>
                <a href="#/">{english ? 'Back to home' : 'Kembali ke beranda'}</a> ·{' '}
                <a href={href('learn')}>{english ? 'All chapters' : 'Semua bab'}</a>
              </p>
            </section>
          )}
        </Suspense>
        {['chapter', 'lab', 'map', 'practice'].includes(route.page) && (
          <Presentation route={hash} />
        )}
      </main>
      <footer className="footer">
        <div className="wrap">
          <Brand />
          <div className="footer-links">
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
          <h2 id="search-title">{english ? 'Search' : 'Cari'}</h2>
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
                href={href(x.route)}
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
