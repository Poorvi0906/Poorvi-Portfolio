import { ArrowUp } from 'lucide-react';
import { navLinks, profile } from '../data/portfolioData';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <span className="footer__name">{profile.name}</span>
          <span className="footer__tagline">
            Software Development · Mobile Applications · Python Data Analysis
          </span>
        </div>

        <nav className="footer__links" aria-label="Footer Navigation">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="footer__link">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="footer__bottom">
          <p className="footer__copy">
            &copy; {new Date().getFullYear()} {profile.name}. Built with React &amp; Vite.
          </p>
          <a href="#top" className="footer__top-btn" aria-label="Back to top">
            <ArrowUp size={16} />
            <span>Top</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
