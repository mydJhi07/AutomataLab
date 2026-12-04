import { useTranslation } from '../config/language';
import { useState } from 'react';
import { modules } from '../content/catalog';
import { createDemo, stepDemo } from '../engines/bit-demo';

export function preview(route: string) {
  return '#/' + route;
}

const chapters = [
  ['TYPE 1', 'Ketika aturan produksi membutuhkan konteks.'],
  ['TYPE 0', 'Aturan penulisan ulang dan batas komputabilitas.'],
  ['COMPUTABILITY', 'Ikuti perubahan pita, head, dan state mesin.'],
  ['COMPLEXITY', 'Ukur kebutuhan waktu dan ruang algoritma.'],
] as const;

export function ChapterCards() {
  const tr = useTranslation();
  return (
    <div className="module-grid">
      {modules.slice(1).map((module, i) => (
        <a
          className="module-card"
          href={preview('learn/' + module.id)}
          key={module.id}
          style={{ background: module.color }}
        >
          <div className="module-top">
            <span className="module-num">0{i + 1}</span>
            <span className="micro">{chapters[i]?.[0]}</span>
          </div>
          <div className="illustration">
            <img
              width="240"
              height="120"
              src={import.meta.env.BASE_URL + 'art/chapter-' + i + '.svg'}
              alt=""
            />
          </div>
          <div className="module-info">
            <h3>{module.title}</h3>
            <p>
              {tr(
                chapters[i]?.[1] ?? '',
                [
                  'Rules that depend on context.',
                  'String rewriting and the limits of computation.',
                  'Follow the tape, head and machine state.',
                  'Measure the time and space an algorithm needs.',
                ][i]!,
              )}
            </p>
            <div className="module-end">
              <span className="micro">
                {module.topics}
                {tr(' topik', ' topics')}
              </span>
              <span className="arrow">↗</span>
            </div>
          </div>
        </a>
      ))}
    </div>
  );
}

function TapeDemo() {
  const tr = useTranslation();
  const [machine, setMachine] = useState(createDemo);
  return (
    <div className="feature-demo">
      <div className="row between">
        <span className="micro">TM / FLIP BITS</span>
        <span className="micro">STATE {machine.accepted ? 'qaccept' : 'q₀'}</span>
      </div>
      <div className="tape">
        {['□', ...machine.tape, '□'].map((symbol, i) => (
          <span
            key={i}
            className={'cell' + (i === machine.head + 1 ? ' active' : '')}
            aria-label={(i === machine.head + 1 ? 'Head, ' : '') + symbol}
          >
            {symbol}
          </span>
        ))}
      </div>
      <div className="row between">
        <span className="mono" aria-live="polite">
          Step {machine.steps} / 5{machine.accepted && ' · Accepted'}
        </span>
        <div className="row">
          <button
            className="btn"
            aria-label={tr('Reset mesin', 'Reset machine')}
            onClick={() => setMachine(createDemo())}
          >
            ↺
          </button>
          <button className="btn" disabled={machine.accepted} onClick={() => setMachine(stepDemo)}>
            Next step →
          </button>
        </div>
      </div>
    </div>
  );
}

export function Home() {
  const tr = useTranslation();
  return (
    <>
      <section className="hero">
        <div>
          <div className="eyebrow">A visual guide to formal languages / 01</div>
          <h1>
            <span>THINK</span>
            <span className="outline">BEYOND</span>
            <span className="highlight">CODE.</span>
          </h1>
          <p>
            {tr(
              'Jelajahi logika di balik komputasi. Dari aturan grammar, mesin Turing, hingga batas kemampuan komputer — dalam sebuah laboratorium pembelajaran interaktif.',
              'Explore the logic behind computation through grammar rules, Turing machines and experiments at the limits of what computers can solve.',
            )}
          </p>
          <div className="row">
            <a className="btn primary" href={preview('learn')}>
              {tr('Mulai belajar ↗', 'Start learning ↗')}
            </a>
            <a className="btn" href={preview('lab')}>
              {tr('Masuk laboratorium →', 'Enter the laboratory →')}
            </a>
          </div>
        </div>
        <figure className="hero-art">
          <img
            className="hero-poster"
            sizes="(max-width: 768px) 95vw, (max-width: 1360px) 48vw, 640px"
            srcSet={[480, 800, 1233]
              .map(
                (w) =>
                  import.meta.env.BASE_URL +
                  (w === 1233 ? 'art/hero.webp' : 'art/hero-' + w + '.webp') +
                  ' ' +
                  w +
                  'w',
              )
              .join(', ')}
            src={import.meta.env.BASE_URL + 'art/hero.webp'}
            width="1233"
            height="1008"
            fetchPriority="high"
            alt={tr(
              'Komputer retro dengan monitor, keyboard, pembaca pita, dan diagram state.',
              'Retro computer with a monitor, keyboard, tape reader and state diagram.',
            )}
          />
        </figure>
      </section>
      <div className="stripe">
        {[
          '04 Core modules',
          '10 Experiments',
          '64 Topics in syllabus',
          'Browser-based / No login',
        ].map((label) => (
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
              One big question.
            </h2>
          </div>
          <p>
            {tr(
              'Bagaimana bahasa dibentuk, bagaimana mesin mengenalinya, dan seberapa efisien masalah dapat diselesaikan?',
              'How are languages formed, how do machines recognize them, and how efficiently can problems be solved?',
            )}
          </p>
        </div>
        <ChapterCards />
        <div className="row between">
          <span className="micro">
            {tr('Belum memahami dasar grammar?', 'New to formal grammars?')}
          </span>
          <a className="btn" href={preview('learn/foundation')}>
            {tr('Buka Foundations →', 'Open Foundations →')}
          </a>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="feature">
          <div className="feature-text">
            <div className="section-no">02 / THE INTERACTIVE LAB</div>
            <h2>
              Don't just read.
              <br />
              Run the machine.
            </h2>
            <p>
              {tr(
                'Coba satu langkah mesin Turing. Perhatikan perubahan simbol, perpindahan head, dan state mesin secara langsung.',
                'Step through a Turing machine and watch how its tape symbol, head position and state change.',
              )}
            </p>
            <a className="btn primary" href={preview('lab/tm')}>
              {tr('Buka simulator lengkap ↗', 'Open the full simulator ↗')}
            </a>
          </div>
          <TapeDemo />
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
          {[
            [
              'videos',
              '▶',
              'Full video lecture',
              tr(
                'Satu video penjelasan untuk empat modul.',
                'One lecture covering all four modules.',
              ),
            ],
            [
              'practice',
              '✎',
              'Test your logic',
              tr(
                'Latihan interaktif dengan pembahasan.',
                'Interactive exercises with explanations.',
              ),
            ],
            [
              'map',
              '⌘',
              'Computation map',
              tr(
                'Hubungan grammar, mesin, dan kompleksitas.',
                'Connections between grammars, machines and complexity.',
              ),
            ],
          ].map(([route, icon, title, description]) => (
            <a key={route} className="card" href={preview(route!)}>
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
