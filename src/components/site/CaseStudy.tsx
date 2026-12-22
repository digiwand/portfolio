import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';

import TECH from 'constants/tech';
import { getNextProject, type WorkProject } from 'constants/work';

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
              <li key={image.src}>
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
          {project.led.map((item) => <li key={item}>{item}</li>)}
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
        aria-label="Screenshot"
        onClose={() => setOpenIndex(null)}
        onClick={(event) => { if (event.target === event.currentTarget) close(); }}
      >
        {current && (
          <figure className="glass">
            <img src={current.src} alt={current.alt} />
            <figcaption>
              <span>{current.alt}</span>
              {images.length > 1 && (
                <span className="case-lightbox-nav">
                  <button type="button" onClick={() => step(-1)} aria-label="Previous screenshot">←</button>
                  <span className="muted">{`${(openIndex ?? 0) + 1} / ${images.length}`}</span>
                  <button type="button" onClick={() => step(1)} aria-label="Next screenshot">→</button>
                </span>
              )}
              <button type="button" className="case-lightbox-close" onClick={close} aria-label="Close">×</button>
            </figcaption>
          </figure>
        )}
      </dialog>

      <nav aria-label="Projects" className="case-pager reveal">
        <Link href="/#work">← All work</Link>
        <Link href={`/work/${next.slug}`} className="pill glass case-next">
          <span className="muted">Next</span>
          {`${next.name} →`}
        </Link>
      </nav>
    </main>
  );
}

export default CaseStudy;
