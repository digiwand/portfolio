import Link from 'next/link';

import { WORK_PROJECTS } from 'constants/work';

const HERO_CARDS = WORK_PROJECTS.filter((project) => project.heroCard).slice(0, 3);

function Hero() {
  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="hero-intro parallax parallax-intro">
        <div className="rise">
          <p className="hero-eyebrow">Software engineer</p>
          <h1 id="hero-title" className="hero-title">Secure systems, performant solutions.</h1>
          <p className="hero-lede">
            I&apos;m Ariella. Eleven years building for the web, most recently secure transaction confirmations
            at MetaMask. Check out my latest project,
            {' '}
            <a href="https://tide.ariella.dev" className="text-link-underline" rel="noopener noreferrer" target="_blank">
              Tide Timers
            </a>
            , a PWA.
          </p>
          <div className="button-row">
            <a href="#work" className="pill pill-solid glow-ring">See my work</a>
            <a href="#contact" className="pill pill-glass glass">Get in touch</a>
          </div>
        </div>
      </div>

      <div className="hero-cards" aria-hidden="true">
        {HERO_CARDS.map((project, index) => (
          <Link
            key={project.slug}
            href={`/work/${project.slug}`}
            tabIndex={-1}
            className={`hero-card hero-card-${index + 1} glass parallax parallax-card-${index + 1}`}
          >
            <span className="eyebrow">{project.heroCard?.eyebrow}</span>
            <span className="hero-card-name">{project.name}</span>
            <span className="hero-card-blurb">{project.heroCard?.blurb}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default Hero;
