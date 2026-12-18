import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { BRAND_MARQUEE_DATA } from '../../data/landing';
import './BrandMarqueeSection.css';

export function BrandMarqueeSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (prefersReduced) return;

    const tween = gsap.to(track, {
      xPercent: -50,
      duration: 38,
      ease: 'none',
      repeat: -1,
    });
    tweenRef.current = tween;

    return () => {
      tween.kill();
      tweenRef.current = null;
    };
  }, []);

  const handleEnter = () => {
    if (!tweenRef.current) return;
    gsap.to(tweenRef.current, {
      timeScale: 0.22,
      duration: 0.75,
      ease: 'power2.out',
      overwrite: 'auto',
    });
  };

  const handleLeave = () => {
    if (!tweenRef.current) return;
    gsap.to(tweenRef.current, {
      timeScale: 1,
      duration: 0.75,
      ease: 'power2.out',
      overwrite: 'auto',
    });
  };

  return (
    <section
      id="brands"
      className="brands"
      aria-label="Global hospitality brand experience"
    >
      <div className="brands__head">
        <p className="chapeau brands__chapeau">{BRAND_MARQUEE_DATA.chapeau}</p>
        <p className="brands__subtitle">{BRAND_MARQUEE_DATA.subtitle}</p>
      </div>

      <div
        className="brands__viewport"
        onMouseEnter={handleEnter}
        onMouseLeave={handleLeave}
      >
        <div ref={trackRef} className="brands__track">
          {[0, 1].map((dup) => (
            <div
              key={dup}
              className="brands__group"
              aria-hidden={dup === 1 ? true : undefined}
            >
              {BRAND_MARQUEE_DATA.logos.map((logo) => (
                <div key={`${dup}-${logo.id}`} className="brands__item">
                  <img
                    src={logo.src}
                    alt={dup === 0 ? logo.name : ''}
                    className={`brands__logo brands__logo--${logo.id}`}
                    loading="eager"
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
