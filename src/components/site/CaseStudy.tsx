import Link from 'next/link';
import {
  useCallback, useEffect, useRef, useState, type CSSProperties,
} from 'react';

import TECH from 'constants/tech';
import {
  getNextProject, highlightText, type WorkHighlight, type WorkProject,
} from 'constants/work';

/** A highlight line, with its evidence link when it has one. */
function Highlight({ item }: { item: WorkHighlight }) {
  if (typeof item === 'string') return item;
  return (
    <>
      {item.text}
      {' '}
      <a className="text-link-underline" href={item.link.href} rel="noopener noreferrer" target="_blank">
        {item.link.label}
      </a>
    </>
  );
}

function ArrowButton({ direction, onClick }: { direction: 'prev' | 'next'; onClick: () => void }) {
  return (
    <button
      type="button"
      className={`case-lightbox-arrow is-${direction}`}
      onClick={onClick}
      aria-label={direction === 'prev' ? 'Previous screenshot' : 'Next screenshot'}
    >
      <span className="case-lightbox-aura" aria-hidden="true" />
      <span className="case-lightbox-chev">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d={direction === 'prev' ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'} />
        </svg>
      </span>
    </button>
  );
}

interface Props {
  project: WorkProject;
}

function CaseStudy({ project }: Props) {
  const next = getNextProject(project.slug);
  const { images } = project;
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const open = (index: number) => {
    setOpenIndex(index);
    dialogRef.current?.showModal();
  };
  const close = () => dialogRef.current?.close();
  const step = useCallback((delta: number) => {
    setOpenIndex((i) => (i === null ? i : (i + delta + images.length) % images.length));
  }, [images.length]);

  useEffect(() => {
    if (openIndex === null) return undefined;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') step(1);
      if (event.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [openIndex, step]);

  const current = openIndex === null ? null : images[openIndex];
  const subtitle = project.facts
    .filter((fact) => fact.label === 'Role' || fact.label === 'Focus')
    .map((fact) => fact.value)
    .join(' · ');

  return (
    <main className="case">
      <Link href="/#work" className="case-back">← All work</Link>

      <section className="case-intro rise" aria-labelledby="case-title">
        <p className="eyebrow">{project.dates}</p>
        <h1 id="case-title" className="case-title">{project.name}</h1>
        <p className="case-lede">{project.intro}</p>
        {project.site && (
          <p className="case-lede">
            <a className="text-link-underline" href={project.site.href} rel="noopener noreferrer" target="_blank">
              {project.site.label}
            </a>
          </p>
        )}
        <dl className="case-facts">
          {project.facts.map((fact) => (
            <div key={fact.label}>
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {images.length > 0 && (
        <section className="case-section rise rise-2" aria-labelledby="case-screens">
          <h2 id="case-screens">Screens</h2>
          <ul className="case-thumbs">
            {images.map((image, index) => (
              <li key={image.src} className="case-thumb-slot" style={{ '--i': index } as CSSProperties}>
                <button type="button" className="case-thumb glass" onClick={() => open(index)}>
                  <img src={image.src} alt="" loading={index === 0 ? undefined : 'lazy'} />
                  <span className="case-thumb-caption">{image.alt}</span>
                  <span className="visually-hidden">, view larger</span>
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="case-section reveal" aria-labelledby="case-led">
        <h2 id="case-led">{project.ledHeading}</h2>
        <ul className="case-list">
          {project.led.map((item) => <li key={highlightText(item)}><Highlight item={item} /></li>)}
        </ul>
      </section>

      <section className="case-section reveal" aria-labelledby="case-tools">
        <h2 id="case-tools">Tools</h2>
        <ul className="dot-list case-tools">
          {project.techKeys.map((key) => (
            <li key={key}>
              <a className="text-link-underline" href={TECH[key].href} rel="noopener noreferrer" target="_blank">
                {TECH[key].displayName}
              </a>
            </li>
          ))}
        </ul>
      </section>

      {project.results && (
        <section className="case-section reveal" aria-labelledby="case-results">
          <h2 id="case-results">Results</h2>
          <p className="muted">{project.results}</p>
        </section>
      )}

      <dialog
        ref={dialogRef}
        className="case-lightbox"
        aria-label={`${project.name} screenshots`}
        onClose={() => setOpenIndex(null)}
        onClick={(event) => {
          const target = event.target as HTMLElement;
          if (target === event.currentTarget || target.classList.contains('case-lightbox-stage')) close();
        }}
      >
        {current && openIndex !== null && (
          <div className="case-lightbox-stage">
            <p className="case-lightbox-title">{project.name}</p>
            {subtitle && <p className="case-lightbox-sub">{subtitle}</p>}
            <figure className="case-lightbox-shot">
              <img src={current.src} alt={current.alt} />
            </figure>
            <p className="case-lightbox-caption">{current.alt}</p>
            {images.length > 1 && (
              <div className="case-lightbox-dots">
                {images.map((image, index) => (
                  <button
                    key={image.src}
                    type="button"
                    className={index === openIndex ? 'is-current' : undefined}
                    aria-label={`Show ${image.alt}`}
                    aria-current={index === openIndex ? 'true' : undefined}
                    onClick={() => setOpenIndex(index)}
                  />
                ))}
                <span className="case-lightbox-count">
                  <b>{String(openIndex + 1).padStart(2, '0')}</b>
                  {` / ${String(images.length).padStart(2, '0')}`}
                </span>
              </div>
            )}
          </div>
        )}
        {images.length > 1 && (
          <>
            <ArrowButton direction="prev" onClick={() => step(-1)} />
            <ArrowButton direction="next" onClick={() => step(1)} />
          </>
        )}
        <button type="button" className="case-lightbox-close" onClick={close} aria-label="Close">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </dialog>

      <nav aria-label="Projects" className="case-pager reveal">
        <Link href="/#work">← All work</Link>
        <Link href={`/work/${next.slug}`} className="pill pill-glass glass case-next">
          <span className="muted">Next</span>
          {`${next.name} →`}
        </Link>
      </nav>
    </main>
  );
}

export default CaseStudy;
