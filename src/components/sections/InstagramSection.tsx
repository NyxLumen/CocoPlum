import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { INSTAGRAM_DATA } from '../../data/landing';
import './InstagramSection.css';

gsap.registerPlugin(ScrollTrigger);

export function InstagramSection() {
  const rootRef = useRef<HTMLElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to('.igsheet__rule', {
        scaleX: 1,
        duration: 1.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.igsheet__head',
          start: 'top 82%',
          once: true,
        },
      });

      gsap.to('.igframe', {
        clipPath: 'inset(0% 0% 0% 0%)',
        duration: 1.15,
        stagger: 0.1,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: '.igsheet__strip',
          start: 'top 82%',
          once: true,
        },
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const activePost = INSTAGRAM_DATA.posts[activeIdx];

  return (
    <section ref={rootRef} className="igsheet">
      <div className="igsheet__head">
        <div className="igsheet__meta">
          <span className="chapeau igsheet__label">
            {INSTAGRAM_DATA.chapeau}
          </span>
          <a
            href={INSTAGRAM_DATA.accountHref}
            target="_blank"
            rel="noreferrer"
            className="igsheet__follow ulink"
          >
            {INSTAGRAM_DATA.followLabel}
          </a>
        </div>

        <a
          href={INSTAGRAM_DATA.accountHref}
          target="_blank"
          rel="noreferrer"
          className="igsheet__handle ulink"
        >
          {INSTAGRAM_DATA.accountHandle}
        </a>
      </div>

      <div className="igsheet__rule" />

      <div className="igsheet__strip">
        {INSTAGRAM_DATA.posts.map((post, idx) => (
          <a
            key={post.id}
            href={post.href}
            target="_blank"
            rel="noreferrer"
            className="igframe"
            onMouseEnter={() => setActiveIdx(idx)}
            onFocus={() => setActiveIdx(idx)}
          >
            <img
              src={post.image}
              alt={post.caption}
              className="igframe__img"
              loading="lazy"
            />
            <div className="igframe__shade" />
            <span className="igframe__num">{post.index}</span>
            {post.isVideo && <span className="igframe__badge">VIDEO</span>}
          </a>
        ))}
      </div>

      <div className="igsheet__legend">
        <p className="igsheet__caption">{activePost.caption}</p>
        <p className="chapeau igsheet__date">{activePost.date}</p>
      </div>
    </section>
  );
}
