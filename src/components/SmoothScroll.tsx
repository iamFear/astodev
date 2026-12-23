'use client';

import { useEffect } from 'react';

// Lenis solo en escritorio con puntero fino y sin movimiento reducido; se carga después de la página.
export default function SmoothScroll() {
  useEffect(() => {
    const query = window.matchMedia('(pointer: fine) and (min-width: 900px) and (prefers-reduced-motion: no-preference)');
    let destroy: (() => void) | undefined;
    let cancelled = false;
    let run = 0;

    const stop = () => {
      run += 1;
      destroy?.();
      destroy = undefined;
    };

    const start = async () => {
      stop();
      if (!query.matches) return;
      const ticket = run;
      const [{ default: Lenis }, { gsap }, { ScrollTrigger }] = await Promise.all([
        import('lenis'),
        import('gsap'),
        import('gsap/ScrollTrigger'),
      ]);
      if (cancelled || ticket !== run) return;
      gsap.registerPlugin(ScrollTrigger);
      const lenis = new Lenis({ anchors: true, autoRaf: false });
      const tick = (time: number) => lenis.raf(time * 1000);
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      destroy = () => {
        gsap.ticker.remove(tick);
        lenis.destroy();
        gsap.ticker.lagSmoothing(500, 33);
      };
    };

    const later = () => window.setTimeout(start, 200);
    if (document.readyState === 'complete') later();
    else window.addEventListener('load', later, { once: true });
    query.addEventListener('change', start);
    return () => {
      cancelled = true;
      window.removeEventListener('load', later);
      query.removeEventListener('change', start);
      stop();
    };
  }, []);

  return null;
}
