import { useEffect, useState } from 'react';

import SVGAriellaVu from 'components/svg/ariellavu';
import { IconDownload, IconMenu, IconMoon, IconSun } from 'components/site/icons';
import { useTheme } from 'theme/ThemeProvider';

const RESUME_HREF = '/Resume-Ariella-Vu.pdf';
/** Attach past this scroll offset, and detach only near the top, so the bar can't flicker at one spot. */
const ATTACH_AFTER_PX = 40;
const DETACH_BEFORE_PX = 8;

interface Props {
  /** Prefix for section links: '' on the home page, '/' on other pages. */
  sectionBase?: string;
}

function Header({ sectionBase = '' }: Props) {
  const { theme, setNextTheme } = useTheme();
  const [isAttached, setIsAttached] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsAttached((attached) => (
      attached ? window.scrollY > DETACH_BEFORE_PX : window.scrollY > ATTACH_AFTER_PX
    ));
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const nextName = theme === 'dark' ? 'Light' : 'Dark';
  const links = [
    { href: `${sectionBase}#work`, label: 'Work' },
    { href: `${sectionBase}#about`, label: 'About' },
    { href: `${sectionBase}#contact`, label: 'Contact' },
  ];
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <div className="site-header-wrap" data-attached={String(isAttached)}>
      <header className="site-header glass">
        <a href={sectionBase || '#top'} className="site-logo" aria-label="Ariella Vu, home">
          <SVGAriellaVu />
        </a>

        <nav aria-label="Main" className="site-nav">
          {links.map((link) => (
            <a key={link.label} href={link.href} className="site-nav-link">{link.label}</a>
          ))}
          <a href={RESUME_HREF} download className="pill glass resume-pill" aria-label="Download résumé">
            <IconDownload />
            <span className="resume-label">Résumé</span>
          </a>
          <button
            type="button"
            className="theme-toggle glass"
            onClick={setNextTheme}
            aria-label={`Switch to ${nextName.toLowerCase()} mode`}
          >
            {theme === 'dark' ? <IconSun /> : <IconMoon />}
            <span className="theme-toggle-label" aria-hidden="true">{`${nextName} mode`}</span>
          </button>
          <button
            type="button"
            className="menu-button glass"
            onClick={() => setIsMenuOpen((open) => !open)}
            aria-expanded={isMenuOpen}
            aria-controls="site-menu"
            aria-label="Menu"
          >
            <IconMenu />
          </button>
        </nav>
      </header>

      {isMenuOpen && (
        <nav id="site-menu" aria-label="Menu" className="menu-sheet glass">
          {links.map((link) => (
            <a key={link.label} href={link.href} onClick={closeMenu}>{link.label}</a>
          ))}
        </nav>
      )}
    </div>
  );
}

export default Header;
