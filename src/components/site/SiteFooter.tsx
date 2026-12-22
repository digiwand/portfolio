import SOCIAL from 'constants/social';

const FOOTER_LINKS = [
  { label: 'LinkedIn', href: SOCIAL.linkedin.url },
  { label: 'GitHub', href: SOCIAL.github.url },
  { label: 'Stack Overflow', href: SOCIAL.stackoverflow.url },
  { label: 'CodePen', href: SOCIAL.codepen.url },
  { label: 'Replit', href: SOCIAL.replit.url },
  { label: 'JSFiddle', href: SOCIAL.jsfiddle.url },
  { label: 'Instagram', href: SOCIAL.instagram.url },
  { label: 'Twitter', href: SOCIAL.twitter.url },
  { label: 'Nomad List', href: SOCIAL.nomadlist.url },
];

function SiteFooter() {
  return (
    <footer className="site-footer">
      <span>{`© ${new Date().getFullYear()} Ariella Vu`}</span>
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
