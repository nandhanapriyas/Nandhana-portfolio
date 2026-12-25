import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import { gsap, ScrollTrigger, MOTION_OK_QUERY } from '../lib/gsap.js';

/**
 * Enables silky inertial scrolling synced with GSAP ScrollTrigger.
 * Automatically disables itself under prefers-reduced-motion and pauses
 * while a modal dialog (e.g. CertificateDialog) is open.
 */
export function useSmoothScroll({ paused = false } = {}) {
  const lenisRef = useRef(null);

  useEffect(() => {
    const mm = window.matchMedia(MOTION_OK_QUERY);
    if (!mm.matches) return undefined;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.2,
    });
    lenisRef.current = lenis;
    document.documentElement.classList.add('lenis-active');

    const onScroll = () => ScrollTrigger.update();
    lenis.on('scroll', onScroll);

    const raf = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    // Route same-page anchor links through Lenis so ScrollTrigger stays in sync.
    const onAnchorClick = (event) => {
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const anchor = event.target.closest?.('a[href^="#"]');
      if (!anchor) return;
      const hash = anchor.getAttribute('href');
      if (!hash || hash === '#') return;
      const target = document.getElementById(hash.slice(1));
      if (!target) return;
      event.preventDefault();
      lenis.scrollTo(target, {
        offset: hash === '#home' ? 0 : -72,
        duration: 1.05,
        onComplete: () => {
          if (hash !== '#home') {
            target.setAttribute('tabindex', '-1');
            target.focus({ preventScroll: true });
          }
        },
      });
      history.replaceState(null, '', hash);
    };

    document.addEventListener('click', onAnchorClick);

    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready?.then(refresh);

    const onMotionChange = (e) => {
      if (!e.matches) {
        lenis.destroy();
        lenisRef.current = null;
        document.documentElement.classList.remove('lenis-active');
      }
    };
    mm.addEventListener?.('change', onMotionChange);

    return () => {
      document.removeEventListener('click', onAnchorClick);
      mm.removeEventListener?.('change', onMotionChange);
      gsap.ticker.remove(raf);
      lenis.off('scroll', onScroll);
      lenis.destroy();
      lenisRef.current = null;
      document.documentElement.classList.remove('lenis-active');
    };
  }, []);

  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (paused) lenis.stop();
    else lenis.start();
  }, [paused]);
}
