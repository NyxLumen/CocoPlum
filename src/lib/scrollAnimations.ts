import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Toggles `body.theme-dark` whenever any `[data-theme="dark"]` section
 * crosses its `data-theme-start` trigger (defaults to "top 92%").
 */
export function setupThemeTriggers(): () => void {
  const darkSections = gsap.utils.toArray<HTMLElement>('[data-theme="dark"]');
  const triggers: ScrollTrigger[] = [];

  const syncTheme = () => {
    const anyActive = triggers.some((t) => t.isActive);
    document.body.classList.toggle('theme-dark', anyActive);
  };

  darkSections.forEach((section) => {
    const start = section.dataset.themeStart || 'top 92%';
    const st = ScrollTrigger.create({
      trigger: section,
      start,
      end: 'bottom 10%',
      onToggle: syncTheme,
    });
    triggers.push(st);
  });

  syncTheme();

  return () => {
    triggers.forEach((t) => t.kill());
    document.body.classList.remove('theme-dark');
  };
}
