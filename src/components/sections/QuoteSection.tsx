import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { QUOTE_DATA } from '../../data/landing';
import './QuoteSection.css';

gsap.registerPlugin(ScrollTrigger);

export function QuoteSection() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.quote__img',
        { yPercent: -8 },
        {
          yPercent: 8,
          ease: 'none',
          scrollTrigger: {
            trigger: rootRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        },
      );

      gsap.from('.quote .line > span', {
        yPercent: 110,
        opacity: 0,
        duration: 1.05,
        stagger: 0.1,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: '.quote__body',
          start: 'top 78%',
          once: true,
        },
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={rootRef} className="quote" data-header-tone="light">
      <div className="quote__media">
        <img
          src={QUOTE_DATA.image}
          alt={QUOTE_DATA.caption}
          className="quote__img"
          loading="lazy"
        />
      </div>
      <div className="quote__shade" />

      <blockquote className="quote__body">
        <p className="title-caps quote__text">
          {QUOTE_DATA.lines.map((line, i) => (
            <span key={i} className="line">
              <span>{line}</span>
            </span>
          ))}
        </p>
        <span className="line quote__italic">
          <span>{QUOTE_DATA.italicLine}</span>
        </span>
      </blockquote>

      <p className="chapeau quote__caption">{QUOTE_DATA.caption}</p>
    </section>
  );
}
