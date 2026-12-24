import Link from 'next/link';
import type { CSSProperties } from 'react';

import { WORK_PROJECTS } from 'constants/work';

/** Headline lines; each letter gets its own place in the one-time iris wash on load. */
const HEADLINE = ['Secure systems,', 'performant solutions.'];

function letterOffset(lineIndex: number) {
  return HEADLINE.slice(0, lineIndex).reduce((total, line) => total + line.length, 0);
}

const HERO_CARDS = WORK_PROJECTS.filter((project) => project.heroCard).slice(0, 3);

function Hero() {
  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="hero-intro parallax parallax-intro">
        <div>
          <p className="hero-eyebrow rise">Software engineer</p>
          <h1 id="hero-title" className="hero-title rise rise-2" aria-label={HEADLINE.join(' ')}>
            {HEADLINE.map((line, lineIndex) => (
              <span key={line} className="hero-title-line" aria-hidden="true">
                {[...line].map((char, charIndex) => (
                  <span
                    key={charIndex}
                    className="iris-letter"
                    style={{ '--n': letterOffset(lineIndex) + charIndex } as CSSProperties}
                  >
                    {char}
                  </span>
                ))}
              </span>
            ))}
          </h1>
          <p className="hero-lede rise rise-3">
            I&apos;m Ariella, a software engineer with eleven years building on the web, most recently developing
            secure wallet transaction flows at MetaMask. My latest project is
            {' '}
            <a href="https://tide.ariella.dev" className="text-link-underline" rel="noopener noreferrer" target="_blank">
              Tide Timers
            </a>
            , a customizable timer app.
          </p>
          <div className="button-row rise rise-4">
            <a href="#work" className="pill pill-solid glow-ring">See my work</a>
            <a href="#contact" className="pill pill-glass glass">Get in touch</a>
          </div>
        </div>
      </div>

      <div className="hero-cards" aria-hidden="true">
        {HERO_CARDS.map((project, index) => (
          <div key={project.slug} className={`hero-card-slot hero-card-slot-${index + 1}`}>
            <Link
              href={`/work/${project.slug}`}
              tabIndex={-1}
              className={`hero-card hero-card-${index + 1} glass parallax parallax-card-${index + 1}`}
            >
              <span className="eyebrow">{project.heroCard?.eyebrow}</span>
              <span className="hero-card-name">{project.name}</span>
              <span className="hero-card-blurb">{project.heroCard?.blurb}</span>
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Hero;
