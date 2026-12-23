'use client';

// El cuadrado morado de la oferta crece hasta llenar la sección, ligado al scroll.
import { useEffect, useRef } from 'react';

export default function OfferExpand() {
  const anchor = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const fill = anchor.current?.parentElement?.querySelector<HTMLElement>('[data-expand]');
    if (!fill) return undefined;
    let revert: (() => void) | undefined;
    let cancelled = false;

    (async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import('gsap'), import('gsap/ScrollTrigger')]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      const media = gsap.matchMedia();
      media.add('(prefers-reduced-motion: no-preference)', () => {
        // El cuadrado nace donde está la vista al entrar, no en el centro de un bloque más alto que la pantalla.
        const square = () => {
          const { offsetWidth: w, offsetHeight: h } = fill;
          const visible = Math.min(h, window.innerHeight);
          const side = Math.min(w, visible) * 0.55;
          const top = (visible - side) / 2;
          return `inset(${top}px ${(w - side) / 2}px ${h - top - side}px ${(w - side) / 2}px round 10px)`;
        };
        gsap.fromTo(
          fill,
          { clipPath: square },
          {
            clipPath: 'inset(0px 0px 0px 0px round 0px)',
            ease: 'none',
            scrollTrigger: { trigger: fill.parentElement, start: 'clamp(top 90%)', end: 'clamp(top 15%)', scrub: true, invalidateOnRefresh: true },
          },
        );
      });
      revert = () => media.revert();
    })();

    return () => {
      cancelled = true;
      revert?.();
    };
  }, []);

  return <span ref={anchor} hidden />;
}
