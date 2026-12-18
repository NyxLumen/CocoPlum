import { useEffect, useState } from 'react';
import { NAV_ITEMS } from '../../data/landing';
import { useLenis } from '../../lib/lenis';
import './Header.css';

interface HeaderProps {
  introDone: boolean;
}

export function Header({ introDone }: HeaderProps) {
  const { scrollTo } = useLenis();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [lang, setLang] = useState<'FR' | 'EN'>('EN');

  useEffect(() => {
    let lastY = window.scrollY;

    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 60);
      if (y > 140 && y > lastY + 4 && !menuOpen) {
        setHidden(true);
      } else if (y < lastY - 4 || y <= 140) {
        setHidden(false);
      }
      lastY = y;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [menuOpen]);

  const handleNavClick = (href: string | number) => {
    setMenuOpen(false);
    scrollTo(href);
  };

  const useDarkLogo = scrolled || menuOpen;

  return (
    <>
      <header
        className={[
          'header',
          !introDone && 'is-pending',
          scrolled && 'is-scrolled',
          hidden && 'is-hidden',
          menuOpen && 'is-open',
        ]
          .filter(Boolean)
          .join(' ')}
      >
        <a
          href="#hero"
          className="header__logo"
          aria-label="Capezzone Architecture"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick(0);
          }}
        >
          <img
            src={
              useDarkLogo
                ? '/media/logos/capezzone-dark.svg'
                : '/media/logos/capezzone-white.svg'
            }
            alt="Capezzone Architecture"
          />
        </a>

        <button
          type="button"
          className="burger"
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span className="burger__lines">
            <span />
            <span />
          </span>
        </button>

        <nav className="nav nav--desktop" aria-label="Primary navigation">
          <ul className="nav__links">
            {NAV_ITEMS.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className="nav__link ulink"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.href);
                  }}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="nav__lang" aria-label="Language">
            <button
              type="button"
              className={`nav__lang-btn${lang === 'FR' ? ' is-active' : ''}`}
              onClick={() => setLang('FR')}
            >
              FR
            </button>
            <span className="nav__lang-sep" aria-hidden="true">
              |
            </span>
            <button
              type="button"
              className={`nav__lang-btn${lang === 'EN' ? ' is-active' : ''}`}
              onClick={() => setLang('EN')}
            >
              EN
            </button>
          </div>
        </nav>
      </header>

      <nav
        className={`nav nav--mobile${menuOpen ? ' is-open' : ''}`}
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
      >
        <ul className="nav__links">
          {NAV_ITEMS.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                className="nav__link"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="nav__lang" aria-label="Language">
          <button
            type="button"
            className={`nav__lang-btn${lang === 'FR' ? ' is-active' : ''}`}
            onClick={() => setLang('FR')}
          >
            FR
          </button>
          <span className="nav__lang-sep" aria-hidden="true">
            |
          </span>
          <button
            type="button"
            className={`nav__lang-btn${lang === 'EN' ? ' is-active' : ''}`}
            onClick={() => setLang('EN')}
          >
            EN
          </button>
        </div>
      </nav>

      <div
        className={`nav__backdrop${menuOpen ? ' is-open' : ''}`}
        onClick={() => setMenuOpen(false)}
        aria-hidden="true"
      />
    </>
  );
}
