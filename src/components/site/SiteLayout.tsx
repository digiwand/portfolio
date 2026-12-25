import Head from 'next/head';
import type { ReactNode } from 'react';

import Header from 'components/site/Header';
import SiteFooter from 'components/site/SiteFooter';
import { PAGE_SCROLL_ID } from 'lib/pageScroll';
import { useTheme } from 'theme/ThemeProvider';

const SITE_URL = 'https://ariella.dev';
const DEFAULT_TITLE = 'Ariella Vu · Software engineer';
const DEFAULT_DESCRIPTION = 'Ariella Vu is a software engineer building secure, maintainable web apps, '
  + 'most recently on the MetaMask wallet.';

interface Props {
  children: ReactNode;
  title?: string;
  description?: string;
  /** Path of this page, used for the canonical URL. */
  path?: string;
  /** Prefix for header section links: '' on the home page, '/' elsewhere. */
  sectionBase?: string;
  /** Navbar link to mark on pages without the home page sections. */
  activeSection?: 'work' | 'about' | 'contact';
}

function SiteLayout({
  children,
  title = DEFAULT_TITLE,
  description = DEFAULT_DESCRIPTION,
  path = '',
  sectionBase = '',
  activeSection,
}: Props) {
  const { colors } = useTheme();
  const url = `${SITE_URL}${path}`;

  return (
    <div className="site">
      <Head>
        <title>{title}</title>
        <link rel="icon" href="/favicon.ico" />
        <link rel="canonical" href={url} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="description" content={description} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={url} />
        <meta property="og:image" content={`${SITE_URL}/images/ariella-vu-website-preview.png`} />
        <meta property="og:image:alt" content="Preview of Ariella Vu's website" />
        <meta property="og:image:type" content="image/png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="627" />
        <meta name="theme-color" content={colors.background} />
      </Head>

      <div className="site-bg" aria-hidden="true" />
      <div className="site-orb site-orb-1 parallax parallax-orb-1" aria-hidden="true"><div className="drift" /></div>
      <div className="site-orb site-orb-2 parallax parallax-orb-2" aria-hidden="true"><div className="drift" /></div>

      <Header sectionBase={sectionBase} staticActiveId={activeSection} />
      <div className="site-scroll" id={PAGE_SCROLL_ID}>
        <div className="site-header-spacer" aria-hidden="true" />
        {children}
        <SiteFooter />
      </div>
    </div>
  );
}

export default SiteLayout;
