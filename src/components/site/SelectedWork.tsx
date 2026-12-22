import Link from 'next/link';

import { WORK_PROJECTS } from 'constants/work';

function SelectedWork() {
  return (
    <section id="work" className="site-section" aria-labelledby="work-title">
      <h2 id="work-title" className="title-xl reveal">Selected work</h2>
      <div className="work-grid">
        {WORK_PROJECTS.map((project) => (
          <Link key={project.slug} href={`/work/${project.slug}`} className="work-panel glass reveal">
            <span className="eyebrow">{project.years}</span>
            <h3>{project.name}</h3>
            <p>{project.summary}</p>
            <span className="work-panel-more" aria-hidden="true">Read the case study →</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default SelectedWork;
