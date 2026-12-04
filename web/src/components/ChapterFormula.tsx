import { useEffect, useRef } from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';

const formulas: Record<string, string> = {
  foundation: String.raw`G=(V,\Sigma,P,S)`,
  csg: String.raw`\alpha A\beta \;\longrightarrow\; \alpha\gamma\beta,\quad \gamma\ne\varepsilon`,
  ug: String.raw`u\to v,\quad u\in\Gamma^{*}V\Gamma^{*},\quad v\in\Gamma^{*}`,
  tm: String.raw`\delta(q,a)=(p,b,\mathrm{R})`,
  cc: String.raw`\mathrm{P}\subseteq\mathrm{NP},\quad\mathrm{NP\text{-}complete}=\mathrm{NP}\cap\mathrm{NP\text{-}hard}`,
};

export function ChapterFormula({ id, fallback }: { id: string; fallback: string }) {
  const element = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (element.current && formulas[id])
      katex.render(formulas[id]!, element.current, {
        output: 'htmlAndMathml',
        throwOnError: true,
        trust: false,
      });
  }, [id]);
  return (
    <div className="formula math-panel">
      <span ref={element}>{fallback}</span>
    </div>
  );
}
