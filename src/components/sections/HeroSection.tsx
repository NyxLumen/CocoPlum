import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { HERO_DATA } from '../../data/landing';
import { useLenis } from '../../lib/lenis';
import './HeroSection.css';

interface HeroSectionProps {
  introDone: boolean;
}

export function HeroSection({ introDone }: HeroSectionProps) {
  const { scrollTo } = useLenis();
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!introDone || !rootRef.current) return;

    const ctx = gsap.context(() => {
      const spans = gsap.utils.toArray<HTMLElement>('.hero .line > span');
      gsap.fromTo(
        spans,
        { yPercent: 110, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 1.15,
          stagger: 0.1,
          ease: 'power4.out',
        },
      );
    }, rootRef);

    return () => ctx.revert();
  }, [introDone]);

  return (
    <section
      id="hero"
      ref={rootRef}
      className="hero"
      data-header-tone="light"
    >
      <div className="hero__media">
        <video
          className="hero__video"
          src={HERO_DATA.videoSrc}
          poster={HERO_DATA.posterSrc}
          autoPlay
          muted
          loop
          playsInline
        />
        <div className="hero__shade" />
      </div>

      <div className="hero__content">
        <div>
          <p className="chapeau hero__chapeau line">
            <span>{HERO_DATA.chapeau}</span>
          </p>
          <h1 className="title-caps hero__title">
            <span className="line">
              <span>{HERO_DATA.titleLine1}</span>
            </span>
            <span className="line">
              <span>
                <em className="hero__italic">{HERO_DATA.titleItalicPrefix}</em>
                {HERO_DATA.titleLine2}
              </span>
            </span>
          </h1>
        </div>

        <button
          type="button"
          className="hero__aside"
          onClick={() => scrollTo('#manifesto')}
          aria-label="Scroll to About Us"
        >
          <span className="hero__explore">{HERO_DATA.exploreLabel}</span>
          <span className="scrollcue" aria-hidden="true">
            <i />
          </span>
        </button>
      </div>
    </section>
  );
}
