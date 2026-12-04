import { useTranslation } from '../config/language';
import { useEffect, useRef, useState } from 'react';

export function Presentation({ route }: { route: string }) {
  const tr = useTranslation();
  const [active, setActive] = useState(false);
  const cursor = useRef(0),
    button = useRef<HTMLButtonElement>(null);
  const startedFullscreen = useRef(false);
  function sections() {
    return Array.from(
      document.querySelectorAll<HTMLElement>(
        'main h1, main h2, main h3, main .lab-panel, main .formula, main details',
      ),
    ).filter((el) => el.getClientRects().length > 0);
  }
  function move(delta: number) {
    const entries = sections();
    cursor.current = Math.min(entries.length - 1, Math.max(0, cursor.current + delta));
    entries[cursor.current]?.scrollIntoView({ block: 'start', behavior: 'instant' });
  }
  useEffect(() => {
    if (!active) return;
    document.body.classList.add('teaching');
    cursor.current = 0;
    // The toggle sits at the end of the page; a presentation starts at its first heading.
    sections()[0]?.scrollIntoView({ block: 'start', behavior: 'instant' });
    function key(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setActive(false);
        return;
      }
      if (
        e.target instanceof HTMLElement &&
        e.target.closest('input,textarea,select,[contenteditable=true],[role=slider]')
      )
        return;
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        move(e.key === 'ArrowRight' ? 1 : -1);
      }
    }
    function full() {
      if (startedFullscreen.current && !document.fullscreenElement) setActive(false);
    }
    document.addEventListener('keydown', key);
    document.addEventListener('fullscreenchange', full);
    return () => {
      document.body.classList.remove('teaching');
      document.removeEventListener('keydown', key);
      document.removeEventListener('fullscreenchange', full);
      if (startedFullscreen.current && document.fullscreenElement)
        void document.exitFullscreen().catch(() => {});
      startedFullscreen.current = false;
      button.current?.focus();
    };
  }, [active]);
  useEffect(() => {
    cursor.current = 0;
  }, [route]);
  return (
    <div className="presentation-controls">
      {active && (
        <>
          <button className="btn" onClick={() => move(-1)}>
            {tr('Bagian sebelumnya', 'Previous section')}
          </button>
          <button className="btn" onClick={() => move(1)}>
            {tr('Bagian berikutnya', 'Next section')}
          </button>
        </>
      )}
      <button
        className="btn"
        ref={button}
        aria-pressed={active}
        onClick={() => {
          if (!active && document.fullscreenEnabled && !document.fullscreenElement) {
            startedFullscreen.current = true;
            void document.documentElement.requestFullscreen().catch(() => {
              startedFullscreen.current = false;
            });
          }
          setActive(!active);
        }}
      >
        {active
          ? tr('Keluar presentasi', 'Exit presentation')
          : tr('Mode presentasi', 'Presentation mode')}
      </button>
    </div>
  );
}
