import SOCIAL from 'constants/social';

const FOOTER_LINKS = [
  { label: 'LinkedIn', href: SOCIAL.linkedin.url },
  { label: 'GitHub', href: SOCIAL.github.url },
  { label: 'Stack Overflow', href: SOCIAL.stackoverflow.url },
];

function SiteFooter() {
  return (
    <footer className="site-footer">
      <span>
        {`© ${new Date().getFullYear()} Ariella Vu · `}
        <a className="text-link-underline" href="https://github.com/digiwand/portfolio" rel="noopener noreferrer" target="_blank">
          This site is open source
        </a>
      </span>
      <nav aria-label="Social">
        <ul className="dot-list">
          {FOOTER_LINKS.map((link) => (
            <li key={link.label}>
              <a className="text-link-underline" href={link.href} rel="noopener noreferrer" target="_blank">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </footer>
  );
}

export default SiteFooter;
