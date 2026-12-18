import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import './Preloader.css';

interface PreloaderProps {
  onComplete: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const [done, setDone] = useState(false);
  const barRef = useRef<HTMLDivElement>(null);
  const completedRef = useRef(false);

  const finish = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    setDone(true);
    onComplete();
  };

  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;

    const tween = gsap.to(bar, {
      scaleX: 1,
      duration: 1.55,
      ease: 'power2.inOut',
      onComplete: finish,
    });

    return () => {
      tween.kill();
    };
  }, []);

  return (
    <div
      className={`intro${done ? ' is-done' : ''}`}
      aria-hidden={done}
    >
      <img
        src="/media/logos/capezzone-white.svg"
        alt="Capezzone Architecture"
        className="intro__logo"
      />
      <button
        type="button"
        className="intro__skip"
        onClick={finish}
      >
        SKIP INTRO
      </button>
      <div className="intro__progress">
        <div ref={barRef} className="intro__progress-bar" />
      </div>
    </div>
  );
}
