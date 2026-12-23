'use client';

// Marca los [data-reveal] para que su animación ocurra una sola vez al entrar en pantalla.
// Sin JavaScript o con movimiento reducido no se marca nada y se ve el estado final.
import { useEffect } from 'react';

export default function Reveal() {
  useEffect(() => {
    if (!window.matchMedia('(prefers-reduced-motion: no-preference)').matches) return undefined;
    const waiting = [...document.querySelectorAll<HTMLElement>('[data-reveal]')].filter((element) => {
      const box = element.getBoundingClientRect();
      return box.top > window.innerHeight * 0.95 || box.bottom < 0;
    });
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.removeAttribute('data-wait');
          entry.target.setAttribute('data-play', '');
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: '0px 0px -5% 0px' },
    );
    waiting.forEach((element) => {
      element.setAttribute('data-wait', '');
      observer.observe(element);
    });
    return () => {
      observer.disconnect();
      waiting.forEach((element) => element.removeAttribute('data-wait'));
    };
  }, []);

  return null;
}
