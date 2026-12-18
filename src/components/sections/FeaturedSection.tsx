import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FEATURED_INTRO, FEATURED_PROJECTS } from '../../data/landing';
import { useLenis } from '../../lib/lenis';
import './FeaturedSection.css';

gsap.registerPlugin(ScrollTrigger);

export function FeaturedSection() {
  const { scrollTo } = useLenis();
  const rootRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const slides = gsap.utils.toArray<HTMLElement>('.fslide');
      const total = slides.length;
      if (total <= 1 || !stageRef.current) return;

      // Stack slides: slide 0 visible, slides 1..N clipped below
      slides.forEach((slide, i) => {
        gsap.set(slide, {
          zIndex: i + 1,
          clipPath: i === 0 ? 'inset(0% 0% 0% 0%)' : 'inset(100% 0% 0% 0%)',
        });
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: stageRef.current,
          start: 'top top',
          end: `+=${(total - 1) * 100}%`,
          pin: true,
          scrub: true,
          onUpdate: (self) => {
            const idx = Math.min(
              total - 1,
              Math.floor(self.progress * (total - 0.001)),
            );
            setActiveIndex(idx);
            if (barRef.current) {
              const scale = (1 + self.progress * (total - 1)) / total;
              gsap.set(barRef.current, { scaleX: scale });
            }
          },
        },
      });

      slides.forEach((slide, i) => {
        if (i === 0) return;
        const media = slide.querySelector('.fslide__media');
        tl.to(
          slide,
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            ease: 'none',
            duration: 1,
          },
          i - 1,
        );
        if (media) {
          tl.fromTo(
            media,
            { yPercent: 6, scale: 1.06 },
            { yPercent: -4, scale: 1, ease: 'none', duration: 1 },
            i - 1,
          );
        }
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const formattedCounter = `${String(activeIndex + 1).padStart(2, '0')} / ${String(
    FEATURED_PROJECTS.length,
  ).padStart(2, '0')}`;

  return (
    <section
      id="featured"
      ref={rootRef}
      className="featured"
      data-theme="dark"
      data-theme-start="top 92%"
    >
      <div className="grid-12 featured__intro">
        <div className="featured__intro-left">
          <p className="chapeau featured__chapeau">{FEATURED_INTRO.chapeau}</p>
          <h2 className="title-caps featured__h2">{FEATURED_INTRO.heading}</h2>
        </div>

        <p className="body-copy featured__intro-right">
          {FEATURED_INTRO.body}
        </p>
      </div>

      <div ref={stageRef} className="featured__stage">
        <div className="featured__hud">
          <span className="featured__counter">{formattedCounter}</span>
          <div className="featured__bar">
            <div ref={barRef} className="featured__bar-fill" />
          </div>
        </div>

        {FEATURED_PROJECTS.map((project) => (
          <article key={project.id} className="fslide">
            {project.video ? (
              <video
                className="fslide__media"
                src={project.video}
                poster={project.image}
                autoPlay
                muted
                loop
                playsInline
              />
            ) : (
              <img
                src={project.image}
                alt={project.title}
                className="fslide__media"
                loading="lazy"
              />
            )}
            <div className="fslide__shade" />

            <div className="fslide__content">
              <div>
                <p className="chapeau fslide__loc">{project.location}</p>
                <h3 className="title-caps fslide__title">{project.title}</h3>
              </div>

              <a
                href={project.href}
                className="pill pill--light"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(project.href);
                }}
              >
                VIEW PROJECT
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
