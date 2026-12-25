import { useEffect, useRef } from 'react';
import { EASE_OUT_SMOOTH, MOTION_OK_QUERY, gsap } from '../../lib/gsap.js';

/**
 * Scroll-triggered GSAP entrance wrapper.
 * Supports either animating the container itself or staggering direct children.
 */
export default function Reveal({
  as: Tag = 'div',
  className = '',
  children,
  y = 26,
  duration = 0.85,
  delay = 0,
  stagger = 0,
  start = 'top 86%',
  ...rest
}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    const mm = gsap.matchMedia();
    mm.add(MOTION_OK_QUERY, () => {
      const targets = stagger > 0 ? Array.from(el.children) : el;
      if (stagger > 0 && targets.length === 0) return;

      gsap.from(targets, {
        y,
        opacity: 0,
        duration,
        delay,
        stagger: stagger > 0 ? stagger : undefined,
        ease: EASE_OUT_SMOOTH,
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: el,
          start,
          once: true,
        },
      });
    });

    return () => mm.revert();
  }, [y, duration, delay, stagger, start]);

  return (
    <Tag ref={ref} className={className} {...rest}>
      {children}
    </Tag>
  );
}
