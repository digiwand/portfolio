import About from 'components/site/About';
import ContactForm from 'components/site/ContactForm';
import Hero from 'components/site/Hero';
import SelectedWork from 'components/site/SelectedWork';
import SiteLayout from 'components/site/SiteLayout';

function Home() {
  return (
    <SiteLayout>
      <Hero />
      <main className="site-main">
        <SelectedWork />
        <About />
        <ContactForm />
      </main>
    </SiteLayout>
  );
}

export default Home;
