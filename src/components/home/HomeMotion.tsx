'use client';

import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect } from 'react';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const clips = {
  left: 'inset(0 100% 0 0)',
  right: 'inset(0 0 0 100%)',
  top: 'inset(0 0 100% 0)',
  bottom: 'inset(100% 0 0 0)',
};

export default function HomeMotion() {
  // El relleno de cada fila entra y sale por el lado del cursor.
  useEffect(() => {
    const rows = [...document.querySelectorAll<HTMLElement>('[data-row]')];
    const onPointer = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      const row = event.currentTarget as HTMLElement;
      const fill = row.firstElementChild as HTMLElement;
      const box = row.getBoundingClientRect();
      const distances = {
        left: event.clientX - box.left,
        right: box.right - event.clientX,
        top: event.clientY - box.top,
        bottom: box.bottom - event.clientY,
      };
      const side = (Object.keys(distances) as (keyof typeof distances)[]).sort((a, b) => distances[a] - distances[b])[0];
      if (event.type === 'pointerenter') {
        fill.style.transition = 'none';
        fill.style.clipPath = clips[side];
        void fill.offsetWidth;
        fill.style.transition = '';
        fill.style.clipPath = 'inset(0)';
      } else {
        fill.style.clipPath = clips[side];
      }
    };
    const reset = (event: Event) => (event.currentTarget as HTMLElement).firstElementChild?.removeAttribute('style');
    rows.forEach((row) => {
      row.addEventListener('pointerenter', onPointer);
      row.addEventListener('pointerleave', onPointer);
      row.addEventListener('focus', reset);
    });
    return () => {
      rows.forEach((row) => {
        row.removeEventListener('pointerenter', onPointer);
        row.removeEventListener('pointerleave', onPointer);
        row.removeEventListener('focus', reset);
      });
    };
  }, []);

  useGSAP(() => {
    const media = gsap.matchMedia();

    // Apilado: cada captura se abre ligada al desplazamiento.
    media.add(
      '(max-width: 899px) and (prefers-reduced-motion: no-preference), (max-height: 619px) and (prefers-reduced-motion: no-preference)',
      () => {
        document.querySelectorAll<HTMLElement>('[data-shot]').forEach((shot) => {
          const image = shot.querySelector('img');
          // La transición del hover atrasaría el avance.
          if (image) gsap.set(image, { transition: 'none' });
          const timeline = gsap.timeline({
            defaults: { ease: 'none' },
            scrollTrigger: { trigger: shot, start: 'clamp(top 95%)', end: 'clamp(top 55%)', scrub: true },
          });
          timeline.fromTo(shot, { clipPath: 'inset(14% 14% 14% 14% round 10px)' }, { clipPath: 'inset(0% 0% 0% 0% round 10px)' }, 0);
          if (image) timeline.fromTo(image, { scale: 1.12 }, { scale: 1 }, 0);
        });
      },
    );

    // Sin cursor: la fila en la línea de lectura se rellena, una a la vez.
    media.add('(hover: none) and (prefers-reduced-motion: no-preference)', () => {
      const rows = [...document.querySelectorAll<HTMLElement>('[data-row]')];
      let current: HTMLElement | undefined;
      let lastY = window.scrollY;
      let frame = 0;
      const update = () => {
        frame = 0;
        const down = window.scrollY >= lastY;
        lastY = window.scrollY;
        const line = window.innerHeight * 0.45;
        let next: HTMLElement | undefined;
        // Entre grupos hay un hueco: se admite la fila más cercana hasta esta distancia.
        let best = 48;
        rows.forEach((row) => {
          const box = row.getBoundingClientRect();
          const distance = Math.max(box.top - line, line - box.bottom, 0);
          if (distance < best) {
            best = distance;
            next = row;
          }
        });
        if (next === current) return;
        current?.setAttribute('data-fill', down ? 'below' : 'above');
        if (next) {
          // Se coloca sin transición en el lado de entrada y luego se rellena.
          next.setAttribute('data-instant', '');
          next.setAttribute('data-fill', down ? 'above' : 'below');
          void (next.firstElementChild as HTMLElement).offsetWidth;
          next.removeAttribute('data-instant');
          void (next.firstElementChild as HTMLElement).offsetWidth;
          next.setAttribute('data-fill', 'on');
        }
        current = next;
      };
      const request = () => {
        frame ||= window.requestAnimationFrame(update);
      };
      window.addEventListener('scroll', request, { passive: true });
      window.addEventListener('resize', request);
      request();
      return () => {
        window.cancelAnimationFrame(frame);
        window.removeEventListener('scroll', request);
        window.removeEventListener('resize', request);
        rows.forEach((row) => row.removeAttribute('data-fill'));
      };
    });

    media.add('(prefers-reduced-motion: no-preference)', () => {
      const stairs = document.querySelector('[data-stairs]');
      if (stairs) {
        gsap.fromTo(
          stairs.children,
          { yPercent: 75 },
          { yPercent: 0, ease: 'none', stagger: 0.03, scrollTrigger: { trigger: stairs, start: 'clamp(top bottom)', end: 'clamp(top 35%)', scrub: true } },
        );
      }

      const list = document.querySelector<HTMLElement>('[data-projects]');
      const items = [...document.querySelectorAll<HTMLElement>('[data-project]')];
      list?.setAttribute('data-dim', '');
      items.forEach((item) => {
        ScrollTrigger.create({
          trigger: item,
          start: 'top 62%',
          end: 'bottom 38%',
          onToggle: (self) => {
            if (!self.isActive) return;
            items.forEach((other) => other.toggleAttribute('data-current', other === item));
          },
        });
      });
      items[0]?.setAttribute('data-current', '');

      const lit = document.querySelector('[data-lit]');
      if (lit) {
        gsap.fromTo(
          lit.children,
          { opacity: 0.42 },
          { opacity: 1, ease: 'none', stagger: 0.1, scrollTrigger: { trigger: lit, start: 'clamp(top 90%)', end: 'clamp(top 45%)', scrub: true } },
        );
      }

      return () => {
        list?.removeAttribute('data-dim');
        items.forEach((item) => item.removeAttribute('data-current'));
      };
    });
  });

  return null;
}
