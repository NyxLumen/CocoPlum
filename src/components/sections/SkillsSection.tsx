import { useEffect, useRef, useState, type MouseEvent } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SKILLS_DATA } from '../../data/landing';
import { useLenis } from '../../lib/lenis';
import './SkillsSection.css';

gsap.registerPlugin(ScrollTrigger);

export function SkillsSection() {
  const { scrollTo } = useLenis();
  const rootRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [origin, setOrigin] = useState<{ x: number; y: number }>({
    x: 50,
    y: 50,
  });

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!stageRef.current) return;

      ScrollTrigger.create({
        trigger: stageRef.current,
        start: 'top top',
        end: '+=150%',
        pin: true,
        scrub: true,
      });

      gsap.fromTo(
        '.wedo__word--1',
        { xPercent: 18, opacity: 0.14 },
        {
          xPercent: 0,
          opacity: 0.32,
          duration: 1.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: stageRef.current,
            start: 'top 75%',
            once: true,
          },
        },
      );

      gsap.fromTo(
        '.wedo__word--2',
        { xPercent: -18, opacity: 0.14 },
        {
          xPercent: 0,
          opacity: 0.32,
          duration: 1.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: stageRef.current,
            start: 'top 75%',
            once: true,
          },
        },
      );
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const handleEnter = (id: string, e: MouseEvent<HTMLLIElement>) => {
    const stage = stageRef.current;
    if (stage) {
      const stageRect = stage.getBoundingClientRect();
      const itemRect = e.currentTarget.getBoundingClientRect();
      const cx =
        ((itemRect.left + itemRect.width / 2 - stageRect.left) /
          stageRect.width) *
        100;
      const cy =
        ((itemRect.top + itemRect.height / 2 - stageRect.top) /
          stageRect.height) *
        100;
      setOrigin({ x: cx, y: cy });
    }
    setHoveredId(id);
  };

  return (
    <section
      id="skills"
      ref={rootRef}
      className="wedo"
      data-theme="dark"
      data-theme-start="top 92%"
    >
      <div ref={stageRef} className="wedo__stage">
        <div
          className="wedo__bg-layer"
          style={
            {
              '--cx': `${origin.x}%`,
              '--cy': `${origin.y}%`,
            } as React.CSSProperties
          }
        >
          {SKILLS_DATA.items.map((item) => (
            <div
              key={item.id}
              className={`wedo__bg${hoveredId === item.id ? ' is-active' : ''}`}
              style={{ backgroundImage: `url(${item.image})` }}
            />
          ))}
        </div>

        <div className="wedo__veil" />

        <div className="wedo__inner">
          <span className="wedo__word wedo__word--1">
            {SKILLS_DATA.wordLeft}
          </span>

          <ul
            className={`wedo__list${hoveredId ? ' has-hover' : ''}`}
            onMouseLeave={() => setHoveredId(null)}
          >
            {SKILLS_DATA.items.map((item) => (
              <li
                key={item.id}
                className={`wedo__item${
                  hoveredId === item.id ? ' is-hovered' : ''
                }`}
                onMouseEnter={(e) => handleEnter(item.id, e)}
              >
                <a
                  href={item.href}
                  className="wedo__link"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo(item.href);
                  }}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <span className="wedo__word wedo__word--2">
            {SKILLS_DATA.wordRight}
          </span>

          <div className="wedo__cta-row">
            <a
              href={SKILLS_DATA.ctaHref}
              className="pill pill--light"
              onClick={(e) => {
                e.preventDefault();
                scrollTo(SKILLS_DATA.ctaHref);
              }}
            >
              {SKILLS_DATA.ctaLabel}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
