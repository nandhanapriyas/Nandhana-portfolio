import { useEffect, useRef } from 'react';
import { EASE_OUT_EXPO, EASE_OUT_SMOOTH, MOTION_OK_QUERY, gsap } from '../../lib/gsap.js';

/** Page band with consistent container, spacing, optional index eyebrow, and scroll-linked parallax backdrop. */
export default function Section({ id, index, eyebrow, title, lead, tint = false, backdrop = false, children }) {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const orbRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const header = headerRef.current;
    if (!section || !header) return undefined;

    const mm = gsap.matchMedia();
    mm.add(MOTION_OK_QUERY, () => {
      const eyebrowEl = header.querySelector('[data-section-eyebrow]');
      const titleLine = header.querySelector('[data-section-title]');
      const leadEl = header.querySelector('[data-section-lead]');
      const ruleEl = header.querySelector('[data-section-rule]');

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: header,
          start: 'top 86%',
          once: true,
        },
      });

      if (eyebrowEl) {
        tl.from(eyebrowEl, { y: 12, opacity: 0, duration: 0.55, ease: EASE_OUT_SMOOTH, clearProps: 'transform,opacity' }, 0);
      }
      if (titleLine) {
        tl.from(titleLine, { yPercent: 105, opacity: 0, duration: 0.85, ease: EASE_OUT_EXPO, clearProps: 'transform,opacity' }, 0.05);
      }
      if (ruleEl) {
        tl.from(ruleEl, { scaleX: 0, duration: 0.7, ease: EASE_OUT_EXPO, clearProps: 'transform' }, 0.15);
      }
      if (leadEl) {
        tl.from(leadEl, { y: 16, opacity: 0, duration: 0.7, ease: EASE_OUT_SMOOTH, clearProps: 'transform,opacity' }, 0.18);
      }

      if (orbRef.current) {
        gsap.fromTo(
          orbRef.current,
          { yPercent: -16 },
          {
            yPercent: 16,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.6,
            },
          },
        );
      }
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id={id}
      aria-labelledby={`${id}-title`}
      className={`relative overflow-x-clip ${tint ? 'bg-mist' : 'bg-white'}`}
    >
      {backdrop && (
        <div
          ref={orbRef}
          aria-hidden
          className="parallax-layer pointer-events-none absolute -top-24 -right-24 h-[440px] w-[440px] rounded-full bg-radial from-[#e2d8fe]/55 via-[#efeaff]/25 to-transparent blur-2xl"
        />
      )}
      <div className="relative mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <div ref={headerRef} className="mb-12 max-w-2xl lg:mb-16">
          {(index || eyebrow) && (
            <p
              data-section-eyebrow
              className="mb-3 inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.18em] text-deep uppercase"
            >
              {index && <span className="font-sans tabular-nums">{index}</span>}
              {index && eyebrow && <span aria-hidden className="h-px w-6 bg-lavender" />}
              {eyebrow && <span>{eyebrow}</span>}
            </p>
          )}
          <h2 id={`${id}-title`} className="text-4xl font-semibold tracking-[-0.015em] sm:text-5xl">
            <span className="line-mask">
              <span data-section-title>{title}</span>
            </span>
          </h2>
          <div data-section-rule aria-hidden className="mt-4 h-px w-16 origin-left bg-lavender" />
          {lead && (
            <p data-section-lead className="mt-5 text-lg">
              {lead}
            </p>
          )}
        </div>
        {children}
      </div>
    </section>
  );
}
