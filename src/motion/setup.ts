'use client';

import { gsap } from 'gsap';
import { ease, onPage, onScroll, prefersReducedMotion, setLoaderExit, setLoaderFormat, setTransition } from '@/engine';

export function setupMotion() {
  // Optical counter: reads like a calibrated frame / aperture meter (000 -> 100%)
  setLoaderFormat((p) => `${String(Math.round(p)).padStart(3, '0')}%`);

  setLoaderExit((root) =>
    gsap
      .timeline()
      .to(root.querySelectorAll('[data-loader-out]'), {
        yPercent: -115,
        duration: 0.6,
        ease: ease.inOut,
        stagger: 0.04,
      })
      .to(
        root,
        {
          clipPath: 'inset(0% 0% 100% 0%)',
          duration: 0.85,
          ease: ease.inOut,
        },
        '-=0.25'
      )
  );

  // Leaf-shutter vertical wipe curtain for route transitions
  setTransition({
    leave: (c) =>
      gsap
        .timeline()
        .set(c, { autoAlpha: 1 })
        .fromTo(c.querySelector('.curtain__panel'), { yPercent: 100 }, { yPercent: 0, duration: 0.7, ease: ease.inOut }),
    enter: (c) =>
      gsap
        .timeline()
        .to(c.querySelector('.curtain__panel'), { yPercent: -100, duration: 0.8, ease: ease.inOut })
        .set(c, { autoAlpha: 0 }),
  });

  // Single-clock optical driver: drives scroll progress meter & idle safelight pulse
  onPage(() => {
    if (prefersReducedMotion()) return;

    const meterBar = document.querySelector<HTMLElement>('[data-exposure-bar]');
    const meterReadout = document.querySelector<HTMLElement>('[data-exposure-readout]');
    const idleReticle = document.querySelector<HTMLElement>('[data-idle-reticle]');

    const stops = ['f/1.4', 'f/2.0', 'f/2.8', 'f/4.0', 'f/5.6', 'f/8.0', 'f/11'];

    const offScroll = onScroll(({ progress }) => {
      if (meterBar) {
        meterBar.style.transform = `scaleX(${Math.max(0.04, Math.min(1, progress))})`;
      }
      if (meterReadout) {
        const idx = Math.min(stops.length - 1, Math.floor(progress * stops.length));
        meterReadout.textContent = `${stops[idx]} · ${String(Math.round(progress * 100)).padStart(2, '0')}%`;
      }
    });

    // Subtle idle breathing on the viewfinder reticle so the studio feels live at rest
    let idleTween: gsap.core.Tween | null = null;
    if (idleReticle) {
      idleTween = gsap.to(idleReticle, {
        scale: 1.18,
        opacity: 0.55,
        duration: 2.2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    }

    return () => {
      offScroll();
      idleTween?.kill();
    };
  });
}
