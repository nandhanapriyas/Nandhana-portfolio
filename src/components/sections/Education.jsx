import { useEffect, useRef } from 'react';
import { education } from '../../data/portfolio.js';
import { EASE_OUT_EXPO, EASE_OUT_SMOOTH, MOTION_OK_QUERY, gsap } from '../../lib/gsap.js';
import Section from '../ui/Section.jsx';

export default function Education() {
  const listRef = useRef(null);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return undefined;

    const mm = gsap.matchMedia();

    mm.add(MOTION_OK_QUERY, () => {
      const rows = list.querySelectorAll('[data-edu-row]');
      const rules = list.querySelectorAll('[data-edu-rule]');
      const counters = list.querySelectorAll('[data-cgpa]');

      gsap.from(rules, {
        scaleX: 0,
        duration: 0.9,
        stagger: 0.14,
        ease: EASE_OUT_EXPO,
        clearProps: 'transform',
        scrollTrigger: {
          trigger: list,
          start: 'top 85%',
          once: true,
        },
      });

      gsap.from(rows, {
        y: 24,
        opacity: 0,
        duration: 0.78,
        stagger: 0.14,
        ease: EASE_OUT_SMOOTH,
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: list,
          start: 'top 85%',
          once: true,
        },
      });

      // Animate verified CGPA counter (e.g. 0.00 -> 9.00)
      counters.forEach((el) => {
        const target = parseFloat(el.dataset.cgpa);
        if (Number.isNaN(target)) return;
        const state = { val: 0 };
        gsap.to(state, {
          val: target,
          duration: 1.4,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
          onUpdate: () => {
            el.textContent = state.val.toFixed(2);
          },
          onComplete: () => {
            el.textContent = el.dataset.cgpa;
          },
        });
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <Section id="education" index="07" eyebrow="Academics" title="Education" tint>
      <div ref={listRef} className="relative">
        <div data-edu-rule aria-hidden className="h-px w-full origin-left bg-[#d6cbf3]" />
        {education.map((e) => (
          <div key={e.school}>
            <article
              data-edu-row
              className="grid gap-6 py-9 md:grid-cols-[minmax(0,1fr)_auto] md:items-center"
            >
              <div>
                <h3 className="max-w-[24em] text-2xl font-semibold sm:text-[1.7rem]">{e.school}</h3>
                <p className="mt-3 text-lg text-ink">{e.course}</p>
                <p className="mt-1">{e.date}</p>
              </div>
              {e.cgpa && (
                <p className="flex items-baseline gap-3 md:flex-col md:items-end md:gap-0">
                  <span
                    data-cgpa={e.cgpa}
                    className="font-display text-6xl leading-none font-semibold text-deep tabular-nums lining-nums"
                  >
                    {e.cgpa}
                  </span>
                  <span className="font-medium text-ink md:mt-2">CGPA</span>
                </p>
              )}
            </article>
            <div data-edu-rule aria-hidden className="h-px w-full origin-left bg-[#d6cbf3]" />
          </div>
        ))}
      </div>
    </Section>
  );
}
