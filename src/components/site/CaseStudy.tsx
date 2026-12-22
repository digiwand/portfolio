import Link from 'next/link';

import TECH from 'constants/tech';
import { getNextProject, type WorkProject } from 'constants/work';

interface Props {
  project: WorkProject;
}

function CaseStudy({ project }: Props) {
  const next = getNextProject(project.slug);
  const [leadImage, ...moreImages] = project.images;

  return (
    <main className="case">
      <Link href="/#work" className="case-back">← All work</Link>

      <section className="case-intro rise" aria-labelledby="case-title">
        <div>
          <p className="eyebrow">{`Case study · ${project.dates}`}</p>
          <h1 id="case-title" className="case-title">{project.name}</h1>
          <p className="case-lede">{project.intro}</p>
          {project.site && (
            <p className="case-lede">
              <a className="text-link-underline" href={project.site.href} rel="noopener noreferrer" target="_blank">
                {project.site.label}
              </a>
            </p>
          )}
        </div>
        <dl className="case-facts">
          {project.facts.map((fact) => (
            <div key={fact.label} className="glass">
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {leadImage && (
        <figure className="case-figure case-figure-wide glass rise rise-2">
          <img src={leadImage.src} alt={leadImage.alt} />
          <figcaption>{leadImage.alt}</figcaption>
        </figure>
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

      {moreImages.length > 0 && (
        <div className="case-figures">
          {moreImages.map((image) => (
            <figure key={image.src} className="case-figure glass reveal">
              <img src={image.src} alt={image.alt} loading="lazy" />
              <figcaption>{image.alt}</figcaption>
            </figure>
          ))}
        </div>
      )}

      {project.results && (
        <section className="case-section reveal" aria-labelledby="case-results">
          <h2 id="case-results">Results</h2>
          <p className="muted">{project.results}</p>
        </section>
      )}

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
