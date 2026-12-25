import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

ScrollTrigger.config({
  ignoreMobileResize: true,
});

export const MOTION_OK_QUERY = '(prefers-reduced-motion: no-preference)';
export const DESKTOP_MOTION_QUERY = '(min-width: 1024px) and (prefers-reduced-motion: no-preference)';
export const TABLET_MOTION_QUERY = '(min-width: 768px) and (prefers-reduced-motion: no-preference)';

export const EASE_OUT_EXPO = 'power4.out';
export const EASE_OUT_SMOOTH = 'power3.out';

export { gsap, ScrollTrigger };
