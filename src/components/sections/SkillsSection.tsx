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
  const bgRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const zCounterRef = useRef(1);
  const lastOriginRef = useRef<Record<string, { x: number; y: number }>>({});
  const activeIdRef = useRef<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  // Preload full-bleed backgrounds so the very first hover reveals instantly
  useEffect(() => {
    SKILLS_DATA.items.forEach((item) => {
      const img = new Image();
      img.src = item.image;
    });
  }, []);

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
    const targetBg = bgRefs.current[id];
    if (!stage || !targetBg) return;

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

    lastOriginRef.current[id] = { x: cx, y: cy };
    activeIdRef.current = id;
    setHoveredId(id);

    // Always place the newly hovered image on top so transitions are
    // symmetrical in every direction (1->2, 2->1, 2->3, 3->2, 1->3, etc.).
    zCounterRef.current += 1;
    targetBg.style.zIndex = String(zCounterRef.current);

    gsap.killTweensOf(targetBg);
    gsap.fromTo(
      targetBg,
      {
        clipPath: `circle(0% at ${cx}% ${cy}%)`,
        scale: 1.07,
      },
      {
        clipPath: `circle(150% at ${cx}% ${cy}%)`,
        scale: 1,
        duration: 1.15,
        ease: 'power3.inOut',
        onComplete: () => {
          // Once fully covered, collapse hidden layers beneath so closing
          // later reveals the clean light canvas instead of a previous photo.
          if (activeIdRef.current !== id) return;
          Object.entries(bgRefs.current).forEach(([otherId, el]) => {
            if (otherId !== id && el) {
              gsap.killTweensOf(el);
              gsap.set(el, {
                clipPath: 'circle(0% at 50% 50%)',
                scale: 1.07,
              });
            }
          });
        },
      },
    );
  };

  const handleLeaveList = () => {
    const closingId = activeIdRef.current;
    activeIdRef.current = null;
    setHoveredId(null);

    if (!closingId) return;
    const closingBg = bgRefs.current[closingId];
    if (!closingBg) return;

    const { x, y } = lastOriginRef.current[closingId] ?? { x: 50, y: 50 };

    // Ensure no stale image peeks out underneath while closing.
    Object.entries(bgRefs.current).forEach(([otherId, el]) => {
      if (otherId !== closingId && el) {
        gsap.killTweensOf(el);
        gsap.set(el, {
          clipPath: 'circle(0% at 50% 50%)',
          scale: 1.07,
        });
      }
    });

    gsap.killTweensOf(closingBg);
    gsap.to(closingBg, {
      clipPath: `circle(0% at ${x}% ${y}%)`,
      scale: 1.04,
      duration: 0.85,
      ease: 'power3.inOut',
    });
  };

  return (
    <section id="skills" ref={rootRef} className="wedo">
      <div
        ref={stageRef}
        className={`wedo__stage${hoveredId ? ' has-hover' : ''}`}
      >
        <div className="wedo__bg-layer">
          {SKILLS_DATA.items.map((item) => (
            <div
              key={item.id}
              ref={(el) => {
                bgRefs.current[item.id] = el;
              }}
              className="wedo__bg"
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
            onMouseLeave={handleLeaveList}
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
                  <span>{item.label}</span>
                  <span className="wedo__thumb" aria-hidden="true">
                    <img src={item.image} alt="" loading="eager" />
                  </span>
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
              className="pill pill--dark"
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
