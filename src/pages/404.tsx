import Link from 'next/link';

import SiteLayout from 'components/site/SiteLayout';

function Custom404() {
  return (
    <SiteLayout title="Page not found · Ariella Vu" sectionBase="/">
      <main className="not-found">
        <h1 className="title-xl">This page wandered off.</h1>
        <p className="muted">Even nomads get lost sometimes.</p>
        <Link href="/" className="pill glass">Head back home →</Link>
      </main>
    </SiteLayout>
  );
}

export default Custom404;
