import Portrait from 'components/site/PortraitBackdrop';

function About() {
  return (
    <section id="about" className="site-section about reveal" aria-labelledby="about-title">
      <Portrait />
      <div className="about-copy">
        <p className="eyebrow">About</p>
        <h2 id="about-title">Remote since 2018, building for the web since 2014.</h2>
        <p>
          I started as a full-stack developer and grew into front-end and security work: analytics apps,
          a CRM built for Google Workspace, and a crypto wallet used by more than 30 million people a month.
        </p>
        <p>
          I&apos;m a California native without a home base, and remote work has taken me to more than 40
          countries. Away from the keyboard: yoga, hiking, scuba diving, 3D printing and long philosophical
          conversations.
        </p>
      </div>
    </section>
  );
}

export default About;
