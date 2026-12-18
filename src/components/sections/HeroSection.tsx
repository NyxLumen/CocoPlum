import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HERO_DATA } from '../../data/landing';
import { useLenis } from '../../lib/lenis';
import './HeroSection.css';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  introDone: boolean;
}

const SLIDE_DURATION_MS = 5500;

// Alternate pan directions so consecutive slides never feel repetitive
const DRIFT_VECTORS = [
  { xFrom: -1.2, xTo: 1.0, yFrom: 0.6, yTo: -0.8 },
  { xFrom: 1.2, xTo: -1.0, yFrom: -0.6, yTo: 0.8 },
  { xFrom: -0.8, xTo: 1.2, yFrom: -0.8, yTo: 0.6 },
  { xFrom: 1.0, xTo: -1.2, yFrom: 0.8, yTo: -0.6 },
];

export function HeroSection({ introDone }: HeroSectionProps) {
  const { scrollTo } = useLenis();
  const rootRef = useRef<HTMLElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const imgRefs = useRef<(HTMLImageElement | null)[]>([]);
  const zCounterRef = useRef(2);
  const prevSlideRef = useRef(0);
  const [activeSlide, setActiveSlide] = useState(0);

  // Masked headline reveal after preloader finishes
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

  // Subtle scroll-linked parallax on the hero backdrop
  useEffect(() => {
    if (!rootRef.current || !mediaRef.current) return;
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.to(mediaRef.current, {
        yPercent: 14,
        ease: 'none',
        scrollTrigger: {
          trigger: rootRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  // Initialize slide stack and start gentle Ken Burns drift on slide 0
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    slideRefs.current.forEach((el, idx) => {
      if (!el) return;
      gsap.set(el, {
        zIndex: idx === 0 ? 2 : 1,
        clipPath:
          idx === 0 ? 'circle(155% at 50% 50%)' : 'circle(0% at 12.5% 92%)',
      });
    });

    const firstImg = imgRefs.current[0];
    if (firstImg && !prefersReduced) {
      const d = DRIFT_VECTORS[0];
      gsap.fromTo(
        firstImg,
        { scale: 1.03, xPercent: d.xFrom, yPercent: d.yFrom },
        {
          scale: 1.09,
          xPercent: d.xTo,
          yPercent: d.yTo,
          duration: 6.8,
          ease: 'sine.out',
        },
      );
    }
  }, []);

  // Auto-advance slideshow
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (prefersReduced || HERO_DATA.slides.length <= 1) return;

    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_DATA.slides.length);
    }, SLIDE_DURATION_MS);

    return () => window.clearInterval(timer);
  }, [activeSlide]);

  // Circular Iris reveal + alternating Ken Burns drift on slide change
  useEffect(() => {
    const prevIdx = prevSlideRef.current;
    if (prevIdx === activeSlide) return;
    prevSlideRef.current = activeSlide;

    const incoming = slideRefs.current[activeSlide];
    const outgoing = slideRefs.current[prevIdx];
    const incomingImg = imgRefs.current[activeSlide];
    if (!incoming || !outgoing) return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (prefersReduced) {
      slideRefs.current.forEach((el, idx) => {
        if (!el) return;
        gsap.set(el, {
          zIndex: idx === activeSlide ? 2 : 1,
          clipPath:
            idx === activeSlide
              ? 'circle(155% at 50% 50%)'
              : 'circle(0% at 50% 50%)',
        });
      });
      return;
    }

    zCounterRef.current += 1;
    const topZ = zCounterRef.current;
    const total = HERO_DATA.slides.length;
    const ox = ((activeSlide + 0.5) / total) * 100;
    const oy = 92;

    gsap.killTweensOf([incoming, outgoing]);
    if (incomingImg) gsap.killTweensOf(incomingImg);

    gsap.set(incoming, { zIndex: topZ });
    gsap.fromTo(
      incoming,
      { clipPath: `circle(0% at ${ox}% ${oy}%)` },
      {
        clipPath: `circle(155% at ${ox}% ${oy}%)`,
        duration: 1.3,
        ease: 'power3.inOut',
        onComplete: () => {
          if (prevSlideRef.current === activeSlide) {
            gsap.set(outgoing, {
              clipPath: `circle(0% at ${ox}% ${oy}%)`,
              zIndex: 1,
            });
          }
        },
      },
    );

    // Continuous Ken Burns drift spanning the reveal and resting dwell
    if (incomingImg) {
      const d = DRIFT_VECTORS[activeSlide % DRIFT_VECTORS.length];
      gsap.fromTo(
        incomingImg,
        { scale: 1.03, xPercent: d.xFrom, yPercent: d.yFrom },
        {
          scale: 1.09,
          xPercent: d.xTo,
          yPercent: d.yTo,
          duration: 6.8,
          ease: 'sine.out',
        },
      );
    }
  }, [activeSlide]);

  return (
    <section
      id="hero"
      ref={rootRef}
      className="hero"
      data-header-tone="light"
    >
      <div ref={mediaRef} className="hero__media">
        {HERO_DATA.slides.map((slide, idx) => (
          <div
            key={slide.src}
            ref={(el) => {
              slideRefs.current[idx] = el;
            }}
            className="hero__slide"
          >
            <img
              ref={(el) => {
                imgRefs.current[idx] = el;
              }}
              className="hero__slide-img"
              src={slide.src}
              alt={slide.alt}
              loading={idx === 0 ? 'eager' : 'lazy'}
            />
          </div>
        ))}
      </div>

      {/* #4 Ambient warm sunbeam / daylight drift */}
      <div className="hero__sunbeam" aria-hidden="true" />
      {/* #5 Subtle tactile film grain overlay */}
      <div className="hero__grain" aria-hidden="true" />
      <div className="hero__shade" />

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
          onClick={() => scrollTo('#brands')}
          aria-label="Scroll to next section"
        >
          <span className="hero__explore">{HERO_DATA.exploreLabel}</span>
          <span className="scrollcue" aria-hidden="true">
            <i />
          </span>
        </button>
      </div>

      <div className="hero__progress" aria-label="Hero slides">
        {HERO_DATA.slides.map((slide, idx) => (
          <button
            key={slide.src}
            type="button"
            className={`hero__progress-seg${idx === activeSlide ? ' is-active' : ''}`}
            aria-label={`Show slide ${idx + 1}`}
            onClick={() => setActiveSlide(idx)}
          >
            <span key={idx === activeSlide ? `run-${activeSlide}` : 'idle'} />
          </button>
        ))}
      </div>
    </section>
  );
}
