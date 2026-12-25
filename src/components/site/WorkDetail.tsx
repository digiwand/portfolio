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
      className={`work-lightbox-arrow is-${direction}`}
      onClick={onClick}
      aria-label={direction === 'prev' ? 'Previous screenshot' : 'Next screenshot'}
    >
      <span className="work-lightbox-aura" aria-hidden="true" />
      <span className="work-lightbox-chev">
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

function WorkDetail({ project }: Props) {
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
    <main className="work-page">
      <Link href="/#work" className="work-back">← All work</Link>

      <section className="work-intro rise" aria-labelledby="work-page-title">
        <p className="eyebrow">{project.dates}</p>
        <h1 id="work-page-title" className="work-title">{project.name}</h1>
        <p className="work-lede">{project.intro}</p>
        {project.site && (
          <p className="work-lede">
            <a className="text-link-underline" href={project.site.href} rel="noopener noreferrer" target="_blank">
              {project.site.label}
            </a>
          </p>
        )}
        <dl className="work-facts">
          {project.facts.map((fact) => (
            <div key={fact.label}>
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {images.length > 0 && (
        <section className="work-section rise rise-2" aria-labelledby="work-screens-heading">
          <h2 id="work-screens-heading">Screens</h2>
          <ul className="work-thumbs">
            {images.map((image, index) => (
              <li key={image.src} className="work-thumb-slot" style={{ '--i': index } as CSSProperties}>
                <button type="button" className="work-thumb glass" onClick={() => open(index)}>
                  <img src={image.src} alt="" loading={index === 0 ? undefined : 'lazy'} />
                  <span className="work-thumb-caption">{image.alt}</span>
                  <span className="visually-hidden">, view larger</span>
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="work-section reveal" aria-labelledby="work-highlights-heading">
        <h2 id="work-highlights-heading">{project.highlightsHeading}</h2>
        <ul className="work-list">
          {project.highlights.map((item) => <li key={highlightText(item)}><Highlight item={item} /></li>)}
        </ul>
      </section>

      <section className="work-section reveal" aria-labelledby="work-tools-heading">
        <h2 id="work-tools-heading">Tools</h2>
        <ul className="dot-list work-tools">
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
        <section className="work-section reveal" aria-labelledby="work-results-heading">
          <h2 id="work-results-heading">Results</h2>
          <p className="muted">{project.results}</p>
        </section>
      )}

      <dialog
        ref={dialogRef}
        className="work-lightbox"
        aria-label={`${project.name} screenshots`}
        onClose={() => setOpenIndex(null)}
        onClick={(event) => {
          const target = event.target as HTMLElement;
          if (target === event.currentTarget || target.classList.contains('work-lightbox-stage')) close();
        }}
      >
        {current && openIndex !== null && (
          <div className="work-lightbox-stage">
            <p className="work-lightbox-title">{project.name}</p>
            {subtitle && <p className="work-lightbox-sub">{subtitle}</p>}
            <figure className="work-lightbox-shot">
              <img src={current.src} alt={current.alt} />
            </figure>
            <p className="work-lightbox-caption">{current.alt}</p>
            {images.length > 1 && (
              <div className="work-lightbox-dots">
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
                <span className="work-lightbox-count">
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
        <button type="button" className="work-lightbox-close" onClick={close} aria-label="Close">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </dialog>

      <nav aria-label="Projects" className="work-pager reveal">
        <Link href="/#work">← All work</Link>
        <Link href={`/work/${next.slug}`} className="pill pill-glass glass work-next">
          <span className="muted">Next</span>
          {`${next.name} →`}
        </Link>
      </nav>
    </main>
  );
}

export default WorkDetail;
