import { useTranslation } from '../config/language';
import { useState } from 'react';
import { lessons } from '../content/lessons';
import { chapters } from '../content/chapters';
export function StudyProgress() {
  const tr = useTranslation();
  const [, refresh] = useState(0),
    [confirm, setConfirm] = useState(false),
    [message, setMessage] = useState('');
  const list = Object.entries(lessons).flatMap(([module, items]) =>
    items.map((lesson, i) => {
      const id = module + '-' + (i + 1);
      let read = false,
        saved = false;
      try {
        read = localStorage.getItem('automatalab.read.' + id) === '1';
        saved = localStorage.getItem('automatalab.saved.' + id) === '1';
      } catch {
        /* storage unavailable */
      }
      return {
        id,
        module,
        title: tr(...lesson.title),
        read,
        saved,
        href: '#/learn/' + module + '/' + (i + 1),
      };
    }),
  );
  const total = list.filter((l) => l.read).length,
    bookmarks = list.filter((l) => l.saved),
    next = list.find((l) => !l.read);
  function clearRead() {
    try {
      for (const item of list) localStorage.removeItem('automatalab.read.' + item.id);
      setMessage(tr('Progres submateri direset.', 'Lesson progress reset.'));
    } catch {
      setMessage(tr('Penyimpanan lokal tidak tersedia.', 'Local storage is unavailable.'));
    }
    setConfirm(false);
    refresh((n) => n + 1);
  }
  return (
    <section className="section">
      <div className="section-head">
        <h2>{tr('Progres belajar', 'Learning progress')}</h2>
        <span>
          {total}/{list.length}
          {tr(' submateri · ', ' lessons · ')}
          {Math.round((100 * total) / list.length)}%
        </span>
      </div>
      <div className="cards">
        {chapters.map((ch) => {
          const rows = list.filter((l) => l.module === ch.id);
          return (
            <div className="card" key={ch.id}>
              <h3>{ch.title}</h3>
              <p>
                {Math.round((100 * rows.filter((l) => l.read).length) / rows.length)}
                {tr('% selesai', '% complete')}
              </p>
            </div>
          );
        })}
      </div>
      <div className="row">
        {next && (
          <a className="btn primary" href={next.href}>
            {tr('Lanjut belajar · ', 'Continue learning · ')}
            {next.title}
          </a>
        )}
        {total > 0 && (
          <button className="btn" onClick={() => setConfirm(true)}>
            {tr('Reset progres submateri', 'Reset lesson progress')}
          </button>
        )}
      </div>
      {confirm && (
        <div className="note">
          <p>
            {tr('Hapus tanda selesai untuk ', 'Clear completion marks for ')}
            {total}
            {tr(' submateri pada perangkat ini?', ' lessons on this device?')}
          </p>
          <button onClick={clearRead}>{tr('Ya, reset progres', 'Yes, reset progress')}</button>
          <button onClick={() => setConfirm(false)}>{tr('Batal', 'Cancel')}</button>
        </div>
      )}
      <p role="status">{message}</p>
      <h3>Bookmark</h3>
      {bookmarks.length ? (
        <ul>
          {bookmarks.map((b) => (
            <li key={b.id}>
              <a href={b.href}>{b.title}</a>
            </li>
          ))}
        </ul>
      ) : (
        <p>
          {tr(
            'Materi yang Anda simpan akan muncul di sini.',
            'Bookmarked lessons will appear here.',
          )}
        </p>
      )}
    </section>
  );
}
