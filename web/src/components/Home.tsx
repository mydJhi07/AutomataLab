import { useMemo, useState } from 'react';
import { useTranslation } from '../config/language';
import { chapters, labs, sectionCount } from '../content/curriculum';
import { abc, canonicalDerivation, stepRoles } from '../content/derivations';
import { questions } from '../content/quiz';
import { showRule } from '../engines/grammar';
import { href } from '../routes';
import { ChapterArt } from './art/ChapterArt';
import { HeroArt } from './art/HeroArt';
import { Tiles } from './figures/Tiles';
import { T } from './Rich';

function DerivationTeaser() {
  const tr = useTranslation();
  const steps = useMemo(() => canonicalDerivation(2), []);
  const [i, setI] = useState(-1);
  const current = i >= 0 ? steps[i]! : null;
  const roles = current ? stepRoles(abc, current) : null;
  const form = current ? current.after : [abc.start];
  const done = i === steps.length - 1;
  return (
    <div className="feature-demo derivation-teaser">
      <div className="row between">
        <span className="micro">CSG / aⁿbⁿcⁿ</span>
        <span className="micro">
          {tr('LANGKAH', 'STEP')} {i + 1} / {steps.length}
        </span>
      </div>
      <div className="teaser-form" aria-live="polite">
        <Tiles
          symbols={form}
          variables={abc.variables}
          roles={roles?.after}
          size="lg"
          animateKey={i}
          label={tr('Bentuk sentensial ', 'Sentential form ') + (form.join('') || 'ε')}
        />
      </div>
      <p className="teaser-rule mono">
        {current ? (
          <>
            <code className="sym">{showRule(roles!.rule)}</code> @{current.position + 1}
            {roles!.split
              ? tr(
                  ' · konteks ' +
                    (roles!.split.alpha.join('') || 'ε') +
                    '…' +
                    (roles!.split.beta.join('') || 'ε') +
                    ' disalin',
                  ' · context ' +
                    (roles!.split.alpha.join('') || 'ε') +
                    '…' +
                    (roles!.split.beta.join('') || 'ε') +
                    ' copied',
                )
              : tr(' · tukar penanda', ' · swap markers')}
          </>
        ) : (
          tr('Mulai dari simbol awal S.', 'Start from the start symbol S.')
        )}
      </p>
      <div className="row between">
        <span className="mono">{done ? tr('✓ aabbcc diturunkan', '✓ aabbcc derived') : ' '}</span>
        <div className="row">
          <button
            className="btn"
            aria-label={tr('Ulang derivasi', 'Restart derivation')}
            onClick={() => setI(-1)}
            disabled={i < 0}
          >
            ↺
          </button>
          <button className="btn" disabled={done} onClick={() => setI(i + 1)}>
            {tr('Langkah berikutnya →', 'Next step →')}
          </button>
        </div>
      </div>
    </div>
  );
}

export function Home() {
  const tr = useTranslation();
  const stats = [
    chapters.length + tr(' bab', ' chapters'),
    sectionCount + tr(' bagian materi', ' lesson sections'),
    labs.length + tr(' lab interaktif', ' interactive labs'),
    questions.length + tr(' soal berpembahasan', ' explained questions'),
    tr('Di browser / tanpa login', 'Browser-based / No login'),
  ];
  return (
    <>
      <section className="hero">
        <div>
          <h1>
            <span>CONTEXT</span>
            <span className="outline">CHANGES</span>
            <span className="highlight compact">EVERYTHING.</span>
          </h1>
          <p>
            {tr(
              'Pelajari Context-Sensitive Grammar dari nol: apa itu, bagaimana dibandingkan dengan grammar regular dan context-free, bagaimana aturan produksinya bekerja, dan mesin apa yang mengenalinya.',
              'Learn context-sensitive grammars from the ground up: what they are, how they compare with regular and context-free grammars, how their production rules work, and which machine recognises them.',
            )}
          </p>
          <div className="row">
            <a className="btn primary" href={href('learn')}>
              {tr('Mulai belajar ↗', 'Start learning ↗')}
            </a>
            <a className="btn" href={href('lab')}>
              {tr('Masuk laboratorium →', 'Enter the laboratory →')}
            </a>
          </div>
        </div>
        <HeroArt />
      </section>
      <div className="stripe">
        {stats.map((label) => (
          <span key={label}>{label}</span>
        ))}
      </div>
      <section className="section">
        <div className="section-head">
          <div>
            <div className="section-no">01 / THE SYLLABUS</div>
            <h2>
              Four chapters.
              <br />
              Four questions.
            </h2>
          </div>
          <p>
            {tr(
              'Apa itu CSG? Bagaimana ia dibandingkan dengan grammar lain? Bagaimana aturan produksinya bekerja? Mesin apa yang mengenalinya?',
              'What is a CSG? How does it compare with other grammars? How do its production rules work? Which machine recognises it?',
            )}
          </p>
        </div>
        <ol className="roadmap" aria-label={tr('Alur belajar', 'Learning path')}>
          {chapters.map((c) => (
            <li key={c.id} style={{ ['--chapter' as string]: c.color }}>
              <span className="micro">{c.n}</span>
              <strong>
                <T text={c.verb} />
              </strong>
            </li>
          ))}
        </ol>
        <div className="module-grid">
          {chapters.map((c) => (
            <a
              className="module-card"
              href={href('learn/' + c.id)}
              key={c.id}
              style={{ background: c.color }}
            >
              <div className="module-top">
                <span className="module-num">{c.n}</span>
                <span className="micro">
                  <T text={c.verb} />
                </span>
              </div>
              <div className="illustration">
                <ChapterArt id={c.id} />
              </div>
              <div className="module-info">
                <h3>
                  <T text={c.question} />
                </h3>
                <p>
                  <T text={c.title} />
                </p>
                <div className="module-end">
                  <span className="micro">
                    {c.sections.length}
                    {tr(' bagian', ' sections')}
                  </span>
                  <span className="arrow">↗</span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </section>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="feature">
          <div className="feature-text">
            <div className="section-no">02 / THE INTERACTIVE LAB</div>
            <h2>
              Don't just read.
              <br />
              Rewrite the string.
            </h2>
            <p>
              {tr(
                'Setiap langkah di samping dihitung oleh engine grammar yang sama dengan Derivation Studio. Perhatikan konteks yang disalin dan simbol yang diganti.',
                'Every step on the right is computed by the same grammar engine as the Derivation Studio. Watch which context is copied and which symbol is replaced.',
              )}
            </p>
            <a className="btn primary" href={href('lab/derive')}>
              {tr('Buka Derivation Studio ↗', 'Open the Derivation Studio ↗')}
            </a>
          </div>
          <DerivationTeaser />
        </div>
      </section>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="section-head">
          <div>
            <div className="section-no">03 / STUDY TOOLS</div>
            <h2>Keep exploring.</h2>
          </div>
        </div>
        <div className="cards">
          {(
            [
              [
                'practice',
                '✎',
                'Test your logic',
                tr(
                  'Latihan berpembahasan dan pembuktian dengan rubrik.',
                  'Explained questions and proofs with rubrics.',
                ),
              ],
              [
                'map',
                '⌘',
                'Concept map',
                tr(
                  'Dari bahasa formal sampai LBA dalam satu diagram.',
                  'From formal languages to LBAs in one diagram.',
                ),
              ],
              [
                'resources',
                '§',
                'Field notes',
                tr(
                  'Glosarium, lembar ringkas, dan rujukan.',
                  'Glossary, cheat sheet and references.',
                ),
              ],
              [
                'videos',
                '▶',
                'Video lecture',
                tr('Satu video kuliah untuk seluruh materi.', 'One lecture for the whole course.'),
              ],
            ] as const
          ).map(([route, icon, title, description]) => (
            <a key={route} className="card" href={href(route)}>
              <span className="module-num">{icon}</span>
              <h3>{title}</h3>
              <p>{description}</p>
              <span className="micro">Explore ↗</span>
            </a>
          ))}
        </div>
      </section>
    </>
  );
}
