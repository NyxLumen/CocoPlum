import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CONTACT_DATA } from '../../data/landing';
import './ContactSection.css';

gsap.registerPlugin(ScrollTrigger);

export function ContactSection() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.contact__img',
        { yPercent: -6 },
        {
          yPercent: 6,
          ease: 'none',
          scrollTrigger: {
            trigger: rootRef.current,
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
    <section
      id="contact"
      ref={rootRef}
      className="contact"
      data-theme="dark"
      data-theme-start="top 92%"
    >
      <div className="contact__bg">
        <img
          src={CONTACT_DATA.coverImage}
          alt=""
          className="contact__img"
          loading="lazy"
        />
      </div>
      <div className="contact__veil" />

      <div className="contact__inner">
        <div className="contact__head">
          <div>
            <p className="chapeau contact__chapeau">{CONTACT_DATA.chapeau}</p>
            <a href={`mailto:${CONTACT_DATA.email}`} className="contact__mega">
              <span>
                {CONTACT_DATA.ctaPrefix} <em>{CONTACT_DATA.ctaItalic}</em>
              </span>
              <span className="contact__arrow" aria-hidden="true">
                ↗
              </span>
            </a>
          </div>

          <p className="body-copy contact__intro">{CONTACT_DATA.intro}</p>
        </div>

        <div className="grid-12 contact__grid">
          <div className="contact__col-projects">
            <h3 className="chapeau contact__col-title">NEW PROJECTS</h3>
            <div className="contact__links">
              <a href={`mailto:${CONTACT_DATA.email}`} className="ulink">
                {CONTACT_DATA.email}
              </a>
              <a href={CONTACT_DATA.phoneHref} className="ulink">
                {CONTACT_DATA.phone}
              </a>
            </div>
          </div>

          <div className="contact__col-hq">
            <h3 className="chapeau contact__col-title">HEADQUARTERS</h3>
            <p className="chapeau contact__office-name">
              {CONTACT_DATA.headquarters.title}
            </p>
            <address className="contact__address">
              {CONTACT_DATA.headquarters.addressLine1}
              <br />
              {CONTACT_DATA.headquarters.addressLine2}
            </address>
          </div>

          <div className="contact__col-studios">
            <h3 className="chapeau contact__col-title">STUDIOS</h3>
            <div className="contact__studios-grid">
              {CONTACT_DATA.studios.map((studio) => (
                <div key={studio.title}>
                  <p className="chapeau contact__office-name">{studio.title}</p>
                  <address className="contact__address">
                    {studio.addressLine1}
                    <br />
                    {studio.addressLine2}
                  </address>
                </div>
              ))}
            </div>
          </div>

          <div className="contact__col-cta">
            <a
              href={`mailto:${CONTACT_DATA.email}`}
              className="pill pill--light"
            >
              {CONTACT_DATA.buttonLabel}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
