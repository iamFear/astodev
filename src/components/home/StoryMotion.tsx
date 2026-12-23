'use client';

import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { CustomEase } from 'gsap/CustomEase';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';
import { mountStage } from '../../lib/moduleStage';

gsap.registerPlugin(useGSAP, ScrollTrigger, CustomEase);

export default function StoryMotion() {
  const anchor = useRef<HTMLSpanElement>(null);

  useGSAP(() => {
    const story = anchor.current?.closest<HTMLElement>('[data-story]');
    if (!story) return;
    CustomEase.create('astodev', '0.16,1,0.3,1');
    const media = gsap.matchMedia();
    media.add(
      {
        motion: '(prefers-reduced-motion: no-preference)',
        scene: '(min-width: 900px) and (min-height: 620px)',
        wide: '(min-width: 900px)',
        all: '(min-width: 1px)',
      },
      (context) => {
        const { motion, scene, wide } = context.conditions as Record<string, boolean>;
        if (!motion) return undefined;
        return mountStage(story, { scene, wide });
      },
    );
  });

  return <span ref={anchor} hidden />;
}
