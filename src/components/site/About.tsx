import Portrait from 'components/site/PortraitBackdrop';

function About() {
  return (
    <section id="about" className="site-section about reveal" aria-labelledby="about-title">
      <Portrait />
      <div className="about-copy">
        <p className="eyebrow">About</p>
        <h2 id="about-title">Remote since 2018, building for the web since 2014.</h2>
        <p>
          I started as a full-stack engineer. Along the way I&apos;ve built analytics apps, a CRM built into
          Google Workspace, and a crypto wallet that 30 million people use every month.
        </p>
        <p>
          I&apos;m from California and have worked remotely since 2018, from more than 40 countries. Away from
          the keyboard you&apos;ll find me doing yoga, hiking, scuba diving, 3D printing, and lately, crocheting.
        </p>
      </div>
    </section>
  );
}

export default About;
