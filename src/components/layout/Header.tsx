import { useEffect, useState } from 'react';
import { NAV_ITEMS } from '../../data/landing';
import { useLenis } from '../../lib/lenis';
import './Header.css';

interface HeaderProps {
  introDone: boolean;
}

function toTitleCase(label: string) {
  return label.charAt(0).toUpperCase() + label.slice(1).toLowerCase();
}

const PRIMARY_LINKS = NAV_ITEMS.filter((i) => i.href !== '#contact');
const CONTACT_LINK = NAV_ITEMS.find((i) => i.href === '#contact') ?? {
  label: 'CONTACT',
  href: '#contact',
};

function isOverDarkMedia(): boolean {
  const probeY = 38;
  const candidates = document.querySelectorAll<HTMLElement>(
    '[data-header-tone="light"], .wedo__stage.has-hover',
  );
  for (const el of candidates) {
    const rect = el.getBoundingClientRect();
    if (rect.top <= probeY && rect.bottom >= probeY) {
      return true;
    }
  }
  return false;
}

export function Header({ introDone }: HeaderProps) {
  const { scrollTo } = useLenis();
  const [overDark, setOverDark] = useState(true);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string>('#manifesto');

  useEffect(() => {
    let lastY = window.scrollY;
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const y = window.scrollY;
      setOverDark(isOverDarkMedia());

      if (y > 180 && y > lastY + 6 && !menuOpen) {
        setHidden(true);
      } else if (y < lastY - 4 || y <= 180) {
        setHidden(false);
      }
      lastY = y;
    };

    const scheduleUpdate = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);
    // Re-check when hovering/leaving SkillsSection full-bleed photo reveal
    const observer = new MutationObserver(scheduleUpdate);
    const skillsStage = document.querySelector('.wedo__stage');
    if (skillsStage) {
      observer.observe(skillsStage, {
        attributes: true,
        attributeFilter: ['class'],
      });
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      observer.disconnect();
    };
  }, [menuOpen]);

  useEffect(() => {
    const sections = ['#manifesto', '#featured', '#skills', '#contact']
      .map((sel) => document.querySelector<HTMLElement>(sel))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveHref(`#${visible[0].target.id}`);
        }
      },
      { threshold: [0.2, 0.45, 0.7] },
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    document.body.classList.add('is-locked');
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.classList.remove('is-locked');
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const handleNavClick = (href: string | number) => {
    setMenuOpen(false);
    scrollTo(href);
  };

  const useDarkInk = menuOpen || !overDark;

  const headerClass = [
    'hdr',
    useDarkInk ? 'hdr--on-light' : 'hdr--on-dark',
    !introDone && 'is-pending',
    hidden && 'is-hidden',
    menuOpen && 'is-open',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <>
      <header className={headerClass}>
        <div className="hdr__inner">
          <a
            href="#hero"
            className="hdr__logo"
            aria-label="Home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick(0);
            }}
          >
            <img
              src={
                useDarkInk
                  ? '/media/logos/capezzone-dark.svg'
                  : '/media/logos/capezzone-white.svg'
              }
              alt="Capezzone Architecture"
            />
          </a>

          <nav className="hdr__nav" aria-label="Primary">
            <ul className="hdr__links">
              {PRIMARY_LINKS.map((item) => {
                const isActive = activeHref === item.href && !overDark;
                return (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className={`hdr__link${isActive ? ' is-active' : ''}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(item.href);
                      }}
                    >
                      <span>{toTitleCase(item.label)}</span>
                      <span className="hdr__active-dot" aria-hidden="true" />
                    </a>
                  </li>
                );
              })}
            </ul>

            <a
              href={CONTACT_LINK.href}
              className="hdr__outline-cta"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(CONTACT_LINK.href);
              }}
            >
              {toTitleCase(CONTACT_LINK.label)}
            </a>
          </nav>

          <button
            type="button"
            className="hdr__burger"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span className="hdr__burger-lines">
              <span />
              <span />
            </span>
          </button>
        </div>
      </header>

      <nav
        className={`hdr-mobile${menuOpen ? ' is-open' : ''}`}
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
      >
        {NAV_ITEMS.map((item) => (
          <a
            key={item.label}
            href={item.href}
            className="hdr-mobile__link"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick(item.href);
            }}
          >
            {toTitleCase(item.label)}
          </a>
        ))}
      </nav>

      <div
        className={`hdr__backdrop${menuOpen ? ' is-open' : ''}`}
        onClick={() => setMenuOpen(false)}
        aria-hidden="true"
      />
    </>
  );
}
