import { FOOTER_DATA } from '../../data/landing';
import './Footer.css';

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__logos">
          <img
            src="/media/logos/capezzone-white.svg"
            alt="Capezzone Architecture"
            className="footer__logo-main"
          />
          <img
            src="/media/logos/kdeko.svg"
            alt="KDEKO"
            className="footer__logo-partner"
          />
        </div>

        <div className="footer__legal">
          <span>{FOOTER_DATA.copyright}</span>
          <span className="footer__sep" aria-hidden="true">
            |
          </span>
          <a href="#contact" className="ulink">
            {FOOTER_DATA.legalLabel}
          </a>
        </div>
      </div>
    </footer>
  );
}
