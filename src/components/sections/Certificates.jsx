import { useEffect, useRef } from 'react';
import { BadgeCheck, Expand } from 'lucide-react';
import { certificates } from '../../data/portfolio.js';
import { DESKTOP_MOTION_QUERY, EASE_OUT_SMOOTH, MOTION_OK_QUERY, gsap } from '../../lib/gsap.js';
import Section from '../ui/Section.jsx';

const drifts = [-12, 0, 12];

export default function Certificates({ onView }) {
  const listRef = useRef(null);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return undefined;

    const mm = gsap.matchMedia();

    mm.add(MOTION_OK_QUERY, () => {
      const items = list.querySelectorAll('[data-cert-item]');
      gsap.from(items, {
        y: 30,
        opacity: 0,
        duration: 0.78,
        stagger: 0.1,
        ease: EASE_OUT_SMOOTH,
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: list,
          start: 'top 84%',
          once: true,
        },
      });
    });

    mm.add(DESKTOP_MOTION_QUERY, () => {
      const cols = list.querySelectorAll('[data-cert-drift]');
      cols.forEach((col) => {
        const d = Number(col.dataset.certDrift) || 0;
        if (d === 0) return;
        gsap.fromTo(
          col,
          { y: -d },
          {
            y: d,
            ease: 'none',
            scrollTrigger: {
              trigger: list,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.6,
            },
          },
        );
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <Section
      id="certificates"
      index="06"
      eyebrow="Credentials"
      title="Certificates"
      lead="Courses completed on Coursera. Each one can be verified at the source."
    >
      <ul ref={listRef} className="grid gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {certificates.map((c, i) => (
          <li key={c.verify} data-cert-drift={drifts[i % drifts.length]} className="parallax-layer flex">
            <div data-cert-item className="flex w-full flex-col">
              <button
                type="button"
                onClick={() => onView(c)}
                aria-label={`View certificate: ${c.title}`}
                className="group relative overflow-hidden rounded-xl border border-line bg-mist shadow-card transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-lavender/70 hover:shadow-lift"
              >
                <img
                  src={c.thumb}
                  alt=""
                  width="640"
                  height="495"
                  loading="lazy"
                  className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <span className="absolute right-3 bottom-3 grid size-10 place-items-center rounded-full bg-white text-deep shadow-card transition-transform duration-300 group-hover:scale-105">
                  <Expand size={17} aria-hidden />
                </span>
              </button>
              <h3 className="mt-5 text-xl font-semibold">{c.title}</h3>
              <p className="mt-2">{c.issuer}</p>
              <p className="text-sm">{c.date}</p>
              <a
                href={c.verify}
                target="_blank"
                rel="noreferrer"
                aria-label={`Verify ${c.title} on Coursera`}
                className="mt-auto inline-flex min-h-11 items-center gap-2 self-start pt-2 font-medium text-deep underline-offset-4 hover:underline"
              >
                <BadgeCheck size={19} aria-hidden /> Verify on Coursera
              </a>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
