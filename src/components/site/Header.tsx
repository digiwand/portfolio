import {
  useCallback, useEffect, useLayoutEffect, useRef, useState,
} from 'react';

import SVGAriellaVu from 'components/svg/ariellavu';
import { IconDownload, IconMenu, IconMoon, IconSun } from 'components/site/icons';
import { useTheme } from 'theme/ThemeProvider';

const RESUME_HREF = '/Resume-Ariella-Vu.pdf';
/** Attach past this scroll offset, and detach only near the top, so the bar can't flicker at one spot. */
const ATTACH_AFTER_PX = 40;
const DETACH_BEFORE_PX = 8;

const SECTIONS = [
  { id: 'work', label: 'Work' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
] as const;

type SectionId = (typeof SECTIONS)[number]['id'];
type Underline = { left: number; width: number; visible: boolean };

interface Props {
  /** Prefix for section links: '' on the home page, '/' on other pages. */
  sectionBase?: string;
  /** Section to mark on pages without sections to watch, such as Work on a case study. */
  staticActiveId?: SectionId;
}

/** Index of the section crossing the middle of the viewport, or -1 above the first one. */
function useSectionInView(enabled: boolean) {
  const [activeIndex, setActiveIndex] = useState(-1);

  useEffect(() => {
    if (!enabled) return undefined;
    const visible = new Set<string>();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) visible.add(entry.target.id);
        else visible.delete(entry.target.id);
      });
      setActiveIndex(SECTIONS.findIndex((section) => visible.has(section.id)));
    }, { rootMargin: '-45% 0px -50% 0px' });

    SECTIONS.forEach((section) => {
      const element = document.getElementById(section.id);
      if (element) observer.observe(element);
    });
    return () => observer.disconnect();
  }, [enabled]);

  return activeIndex;
}

function Header({ sectionBase = '', staticActiveId }: Props) {
  const { theme, setNextTheme } = useTheme();
  const [isAttached, setIsAttached] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [hoverIndex, setHoverIndex] = useState(-1);
  const [underline, setUnderline] = useState<Underline>({ left: 0, width: 0, visible: false });
  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([]);

  const watchedIndex = useSectionInView(!staticActiveId);
  const activeIndex = staticActiveId
    ? SECTIONS.findIndex((section) => section.id === staticActiveId)
    : watchedIndex;
  // The underline sits under the section in view and glides to whichever link is hovered.
  const markedIndex = hoverIndex >= 0 ? hoverIndex : activeIndex;

  useEffect(() => {
    const onScroll = () => setIsAttached((attached) => (
      attached ? window.scrollY > DETACH_BEFORE_PX : window.scrollY > ATTACH_AFTER_PX
    ));
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const measure = useCallback(() => {
    const link = markedIndex >= 0 ? linkRefs.current[markedIndex] : null;
    if (!link) {
      setUnderline((current) => ({ ...current, visible: false }));
      return;
    }
    const inset = 4;
    setUnderline({ left: link.offsetLeft + inset, width: link.offsetWidth - inset * 2, visible: true });
  }, [markedIndex]);

  // Positions come from the DOM, so they are read after layout and before paint.
  useLayoutEffect(measure, [measure]);

  useEffect(() => {
    window.addEventListener('resize', measure);
    document.fonts?.ready.then(measure).catch(() => {});
    return () => window.removeEventListener('resize', measure);
  }, [measure]);

  const nextName = theme === 'dark' ? 'Light' : 'Dark';
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <div className="site-header-wrap" data-attached={String(isAttached)}>
      <header className="site-header">
        <a href={sectionBase || '#top'} className="site-logo" aria-label="Ariella Vu, home">
          <SVGAriellaVu />
        </a>

        <nav aria-label="Main" className="site-nav">
          <div className="site-nav-links" onMouseLeave={() => setHoverIndex(-1)}>
            <span
              className="site-nav-underline"
              aria-hidden="true"
              data-visible={String(underline.visible)}
              style={{ transform: `translateX(${underline.left}px)`, width: underline.width }}
            />
            {SECTIONS.map((section, index) => (
              <a
                key={section.id}
                ref={(element) => { linkRefs.current[index] = element; }}
                href={`${sectionBase}#${section.id}`}
                className="site-nav-link"
                aria-current={index === activeIndex ? 'location' : undefined}
                onMouseEnter={() => setHoverIndex(index)}
                onFocus={() => setHoverIndex(index)}
                onBlur={() => setHoverIndex(-1)}
              >
                {section.label}
              </a>
            ))}
          </div>
          <a href={RESUME_HREF} download className="pill nav-outline resume-pill" aria-label="Download résumé">
            <IconDownload />
            <span className="resume-label">Résumé</span>
          </a>
          <button
            type="button"
            className="theme-toggle nav-outline"
            onClick={setNextTheme}
            aria-label={`Switch to ${nextName.toLowerCase()} mode`}
          >
            {theme === 'dark' ? <IconSun /> : <IconMoon />}
            <span className="theme-toggle-label" aria-hidden="true">{`${nextName} mode`}</span>
          </button>
          <button
            type="button"
            className="menu-button nav-outline"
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
        <nav id="site-menu" aria-label="Menu" className="menu-sheet">
          {SECTIONS.map((section) => (
            <a key={section.id} href={`${sectionBase}#${section.id}`} onClick={closeMenu}>{section.label}</a>
          ))}
        </nav>
      )}
    </div>
  );
}

export default Header;
