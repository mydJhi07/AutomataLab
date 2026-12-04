import { Fragment, useEffect, useRef } from 'react';
import 'katex/dist/katex.min.css';
import { useLanguage } from '../config/language';
import type { Bi } from '../content/types';

/** Renders authored LaTeX (never user input) with KaTeX; trust is disabled. */
export function Math({ tex, display = false }: { tex: string; display?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let live = true;
    el.textContent = tex;
    // KaTeX is loaded on demand so that pages without formulas stay light.
    void import('katex')
      .then(({ default: katex }) => {
        if (!live) return;
        try {
          katex.render(tex, el, {
            displayMode: display,
            output: 'htmlAndMathml',
            throwOnError: false,
            trust: false,
            strict: 'ignore',
          });
        } catch {
          el.textContent = tex;
        }
      })
      .catch(() => {
        /* The raw TeX stays visible. */
      });
    return () => {
      live = false;
    };
  }, [tex, display]);
  // Display formulas may scroll sideways on narrow screens, so keyboard users can focus them.
  return display ? (
    <span ref={ref} className="math-display" tabIndex={0} />
  ) : (
    <span ref={ref} className="math-inline" />
  );
}

const token = /(`[^`]+`|\*\*[^*]+\*\*|\$[^$]+\$)/g;
/** Minimal inline markup for authored content: `symbols`, **bold**, $math$. */
export function Inline({ text }: { text: string }) {
  return (
    <>
      {text.split(token).map((part, i) => {
        if (part.startsWith('`') && part.endsWith('`') && part.length > 1)
          return (
            <code key={i} className="sym">
              {part.slice(1, -1)}
            </code>
          );
        if (part.startsWith('**') && part.endsWith('**') && part.length > 3)
          return <strong key={i}>{part.slice(2, -2)}</strong>;
        if (part.startsWith('$') && part.endsWith('$') && part.length > 2)
          return <Math key={i} tex={part.slice(1, -1)} />;
        return <Fragment key={i}>{part}</Fragment>;
      })}
    </>
  );
}

export function useBi() {
  const [english] = useLanguage();
  return (text: Bi) => text[english ? 1 : 0];
}
/** Bilingual inline text. */
export function T({ text }: { text: Bi }) {
  const pick = useBi();
  return <Inline text={pick(text)} />;
}
