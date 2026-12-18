import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FOOTER_DATA } from '../../data/landing';
import { useLenis } from '../../lib/lenis';
import './Footer.css';

gsap.registerPlugin(ScrollTrigger);

function ArrowIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="button-040__icon"
    >
      <path
        d="M14 19L21 12L14 5"
        stroke="currentColor"
        strokeWidth="2"
        strokeMiterlimit="10"
      />
      <path
        d="M21 12H2"
        stroke="currentColor"
        strokeWidth="2"
        strokeMiterlimit="10"
      />
    </svg>
  );
}

export function Footer() {
  const { scrollTo } = useLenis();
  const rootRef = useRef<HTMLElement>(null);
  const [lineInView, setLineInView] = useState(false);
  const [wordmarkSvg, setWordmarkSvg] = useState<string>('');
  const [socialSvgs, setSocialSvgs] = useState<string[]>([]);

  useEffect(() => {
    // Load exact extracted SVGs so currentColor inheritance works cleanly
    fetch('/media/logos/mejuma-wordmark.svg')
      .then((r) => r.text())
      .then(setWordmarkSvg)
      .catch(() => {});

    Promise.all(
      FOOTER_DATA.socials.map((s) =>
        fetch(s.icon)
          .then((r) => r.text())
          .catch(() => ''),
      ),
    ).then(setSocialSvgs);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: '.mejuma-footer__divider-wrap',
        start: 'top 90%',
        once: true,
        onEnter: () => setLineInView(true),
      });

      gsap.fromTo(
        '.mejuma-footer__img',
        { yPercent: -5 },
        {
          yPercent: 5,
          ease: 'none',
          scrollTrigger: {
            trigger: '.mejuma-footer__image-wrap',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        },
      );
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer id="contact" ref={rootRef} className="mejuma-footer">
      <div className="mejuma-footer__divider-wrap">
        <div className={`mejuma-footer__line${lineInView ? ' in-view' : ''}`} />
      </div>

      <div className="mejuma-footer__wrap">
        <div className="mejuma-footer__col">
          <div className="mejuma-footer__image-wrap">
            <img
              src={FOOTER_DATA.image}
              alt="Mejuma Tuscany"
              className="mejuma-footer__img"
              loading="lazy"
            />
            <a
              href={FOOTER_DATA.ctaHref}
              className="button-040"
              onClick={(e) => {
                e.preventDefault();
                scrollTo(FOOTER_DATA.ctaHref);
              }}
            >
              <span className="button-040__icon-wrap">
                <ArrowIcon />
              </span>
              <span className="button-040__text-wrap">
                <span className="button-040__text">{FOOTER_DATA.ctaLabel}</span>
              </span>
              <span className="button-040__icon-wrap is--duplicate">
                <ArrowIcon />
              </span>
            </a>
          </div>

          <div className="mejuma-footer__links-col">
            <div className="mejuma-footer__stack">
              <h6>Links</h6>
              {FOOTER_DATA.links.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="mejuma-footer__link-wrap"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo(item.href);
                  }}
                >
                  <span className="mejuma-footer__hover-dot" />
                  <span className="mejuma-footer__link">{item.label}</span>
                </a>
              ))}
            </div>

            <div className="mejuma-footer__socials">
              <div className="mejuma-footer__stack">
                <h6>Phone</h6>
                <a
                  href={FOOTER_DATA.phoneHref}
                  className="mejuma-footer__link-wrap"
                >
                  <span className="mejuma-footer__hover-dot" />
                  <span className="mejuma-footer__link is-huge">
                    {FOOTER_DATA.phone}
                  </span>
                </a>
              </div>

              <div className="mejuma-footer__stack">
                <h6>Mail</h6>
                <a
                  href={`mailto:${FOOTER_DATA.email}`}
                  className="mejuma-footer__link-wrap"
                >
                  <span className="mejuma-footer__hover-dot" />
                  <span className="mejuma-footer__link is-huge">
                    {FOOTER_DATA.email}
                  </span>
                </a>
              </div>

              <div className="mejuma-footer__stack">
                <h6>Socials</h6>
                <div className="mejuma-footer__social-row">
                  {FOOTER_DATA.socials.map((social, idx) => (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={social.name}
                      className="mejuma-footer__social-link"
                      dangerouslySetInnerHTML={{
                        __html: socialSvgs[idx] || '',
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div
          className="mejuma-footer__wordmark"
          aria-label="mejuma tuscany"
          dangerouslySetInnerHTML={{ __html: wordmarkSvg }}
        />

        <div className="mejuma-footer__end">
          <h6>{FOOTER_DATA.locationYear}</h6>
          <div className="mejuma-footer__legal">
            {FOOTER_DATA.legalLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="mejuma-footer__link is-small"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(link.href);
                }}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
