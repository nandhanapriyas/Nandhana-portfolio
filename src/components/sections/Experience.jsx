import { useEffect, useRef } from 'react';
import { ArrowUpRight, Briefcase } from 'lucide-react';
import { experience } from '../../data/portfolio.js';
import { EASE_OUT_EXPO, EASE_OUT_SMOOTH, MOTION_OK_QUERY, gsap } from '../../lib/gsap.js';
import Section from '../ui/Section.jsx';

export default function Experience() {
  const listRef = useRef(null);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return undefined;

    const mm = gsap.matchMedia();

    mm.add(MOTION_OK_QUERY, () => {
      const items = list.querySelectorAll('[data-exp-item]');
      items.forEach((item) => {
        const line = item.querySelector('[data-exp-line]');
        const node = item.querySelector('[data-exp-node]');
        const period = item.querySelector('[data-exp-period]');
        const parts = item.querySelectorAll('[data-exp-part]');

        if (line) {
          gsap.fromTo(
            line,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: item,
                start: 'top 80%',
                end: 'bottom 60%',
                scrub: 0.45,
              },
            },
          );
        }

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: item,
            start: 'top 82%',
            once: true,
          },
        });
        if (node) {
          tl.from(node, { scale: 0.65, opacity: 0, duration: 0.6, ease: EASE_OUT_EXPO, clearProps: 'transform,opacity' }, 0);
        }
        if (period) {
          tl.from(period, { x: -16, opacity: 0, duration: 0.65, ease: EASE_OUT_SMOOTH, clearProps: 'transform,opacity' }, 0.08);
        }
        if (parts.length > 0) {
          tl.from(parts, { y: 18, opacity: 0, duration: 0.7, stagger: 0.07, ease: EASE_OUT_SMOOTH, clearProps: 'transform,opacity' }, 0.12);
        }
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <Section id="experience" index="04" eyebrow="Career" title="Experience">
      <ol ref={listRef} className="space-y-12">
        {experience.map((job) => (
          <li
            key={job.company}
            data-exp-item
            className="grid gap-x-10 md:grid-cols-[minmax(0,13rem)_minmax(0,1fr)]"
          >
            <p
              data-exp-period
              className="mb-4 pl-16 font-medium text-deep md:mb-0 md:pt-2.5 md:pl-0"
            >
              {job.period}
            </p>
            <div className="relative pb-2 pl-16">
              <span
                data-exp-line
                aria-hidden
                className="absolute top-12 bottom-0 left-[21px] w-0.5 origin-top bg-linear-to-b from-deep via-lavender to-line"
              />
              <span
                data-exp-node
                aria-hidden
                className="absolute top-0 left-0 grid size-11 place-items-center rounded-full bg-deep text-white shadow-card"
              >
                <Briefcase size={20} />
              </span>
              <h3 data-exp-part className="pt-1 text-3xl font-semibold">
                {job.role}
              </h3>
              <p data-exp-part className="mt-1 text-lg font-medium text-ink">
                {job.company}
              </p>
              <ul className="mt-5 max-w-[62ch] list-disc space-y-3 pl-5 marker:text-lavender">
                {job.points.map((point) => (
                  <li key={point} data-exp-part>
                    {point}
                  </li>
                ))}
              </ul>
              {job.projectId && (
                <a
                  data-exp-part
                  href={`#project-${job.projectId}`}
                  className="mt-5 inline-flex min-h-11 items-center gap-1.5 font-medium text-deep underline-offset-4 transition-transform duration-200 hover:translate-x-0.5 hover:underline"
                >
                  See The Sketched Athenaeum <ArrowUpRight size={18} aria-hidden />
                </a>
              )}
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
