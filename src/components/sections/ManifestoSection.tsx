import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MANIFESTO_DATA } from '../../data/landing';
import { useLenis } from '../../lib/lenis';
import './ManifestoSection.css';

gsap.registerPlugin(ScrollTrigger);

export function ManifestoSection() {
  const { scrollTo } = useLenis();
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Split headline horizontal scroll parallax
      gsap.fromTo(
        '.manifesto__title .row--left',
        { xPercent: -3 },
        {
          xPercent: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: '#manifesto-title',
            start: 'top 90%',
            end: 'bottom 20%',
            scrub: true,
          },
        },
      );

      gsap.fromTo(
        '.manifesto__title .row--right',
        { xPercent: 3 },
        {
          xPercent: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: '#manifesto-title',
            start: 'top 90%',
            end: 'bottom 20%',
            scrub: true,
          },
        },
      );

      // Portrait bottom-to-top clip-path reveal + inner scale
      gsap.to('.manifesto__frame', {
        clipPath: 'inset(0% 0% 0% 0%)',
        duration: 1.25,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: '.manifesto__frame',
          start: 'top 82%',
          once: true,
        },
      });

      gsap.fromTo(
        '.manifesto__img',
        { scale: 1.22, yPercent: -7 },
        {
          scale: 1,
          yPercent: 7,
          ease: 'none',
          scrollTrigger: {
            trigger: '.manifesto__frame',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        },
      );

      // Word-by-word scrubbed opacity reveal
      const words = gsap.utils.toArray<HTMLElement>('.manifesto__lead .w');
      gsap.to(words, {
        opacity: 1,
        stagger: 0.04,
        ease: 'none',
        scrollTrigger: {
          trigger: '.manifesto__lead',
          start: 'top 78%',
          end: 'bottom 45%',
          scrub: true,
        },
      });

      // Body copy fade-in
      gsap.from('.manifesto__body, .manifesto__cta', {
        y: 22,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.manifesto__body',
          start: 'top 88%',
          once: true,
        },
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="manifesto" ref={rootRef} className="manifesto">
      <div className="manifesto__head">
        <span className="chapeau">{MANIFESTO_DATA.leftChapeau}</span>
        <span className="chapeau">{MANIFESTO_DATA.rightChapeau}</span>
      </div>

      <h2 id="manifesto-title" className="title-caps manifesto__title">
        <span className="row row--left">{MANIFESTO_DATA.headlineLine1}</span>
        <span className="row row--right">{MANIFESTO_DATA.headlineLine2}</span>
      </h2>

      <div className="grid-12 manifesto__grid">
        <div className="manifesto__media-col">
          <div className="manifesto__frame">
            <img
              src={MANIFESTO_DATA.portraitSrc}
              alt={MANIFESTO_DATA.portraitAlt}
              className="manifesto__img"
              loading="lazy"
            />
          </div>
          <p className="chapeau manifesto__caption">
            {MANIFESTO_DATA.portraitCaption}
          </p>
        </div>

        <div className="manifesto__copy-col">
          <div className="lead manifesto__lead">
            {MANIFESTO_DATA.leadParagraphs.map((paragraph, pIdx) => (
              <p key={pIdx}>
                {paragraph.split(' ').map((word, wIdx, arr) => (
                  <span key={wIdx}>
                    <span className="w">{word}</span>
                    {wIdx < arr.length - 1 ? ' ' : ''}
                  </span>
                ))}
              </p>
            ))}
          </div>

          <p className="body-copy manifesto__body">
            {MANIFESTO_DATA.bodyCopy}
          </p>

          <a
            href={MANIFESTO_DATA.ctaHref}
            className="pill pill--auto manifesto__cta"
            onClick={(e) => {
              e.preventDefault();
              scrollTo(MANIFESTO_DATA.ctaHref);
            }}
          >
            {MANIFESTO_DATA.ctaLabel}
          </a>
        </div>
      </div>
    </section>
  );
}
