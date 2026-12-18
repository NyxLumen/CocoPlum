import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { KEY_FIGURES_DATA } from '../../data/landing';
import './FiguresSection.css';

gsap.registerPlugin(ScrollTrigger);

const DIGITS = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];

export function FiguresSection() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate odometer digit strips
      const strips = gsap.utils.toArray<HTMLElement>('.odo__strip');
      strips.forEach((strip, idx) => {
        const target = Number(strip.dataset.target || '0');
        gsap.fromTo(
          strip,
          { yPercent: 0 },
          {
            yPercent: -(target * 10),
            duration: 1.35,
            delay: idx * 0.05,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: '.figures__list',
              start: 'top 80%',
              once: true,
            },
          },
        );
      });

      // Animate horizontal rules
      gsap.to('.figure__rule', {
        scaleX: 1,
        duration: 1.1,
        stagger: 0.14,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.figures__list',
          start: 'top 80%',
          once: true,
        },
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="figures"
      ref={rootRef}
      className="figures"
      data-theme="dark"
      data-theme-start="top 92%"
    >
      <div className="grid-12 figures__head">
        <p className="chapeau figures__chapeau">{KEY_FIGURES_DATA.chapeau}</p>
        <p className="lead figures__lead">{KEY_FIGURES_DATA.lead}</p>
      </div>

      <div className="figures__list">
        {KEY_FIGURES_DATA.items.map((item) => (
          <article key={item.id} className="figure">
            <div className="figure__value">
              <span className="odo" aria-label={item.digits}>
                {item.digits.split('').map((char, cIdx) => {
                  if (char === ' ') {
                    return <span key={cIdx} className="odo__space" />;
                  }
                  return (
                    <span key={cIdx} className="odo__col">
                      <span className="odo__strip" data-target={char}>
                        {DIGITS.map((d) => (
                          <span key={d} className="odo__digit">
                            {d}
                          </span>
                        ))}
                      </span>
                    </span>
                  );
                })}
              </span>
              {item.unit && <span className="figure__unit">{item.unit}</span>}
            </div>

            <div className="figure__rule" />
            <h3 className="chapeau figure__label">{item.label}</h3>
            <p className="body-copy figure__desc">{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
