import { useEffect, useRef } from 'react';
import { Expand, Trophy, Users, ClipboardList } from 'lucide-react';
import { achievement, leadership } from '../../data/portfolio.js';
import { DESKTOP_MOTION_QUERY, EASE_OUT_EXPO, MOTION_OK_QUERY, gsap } from '../../lib/gsap.js';
import Section from '../ui/Section.jsx';

const leadershipIcons = [ClipboardList, Users];

export default function Achievements({ onView }) {
  const { certificate } = achievement;
  const gridRef = useRef(null);
  const certImgRef = useRef(null);
  const leaderColRef = useRef(null);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return undefined;

    const mm = gsap.matchMedia();

    mm.add(MOTION_OK_QUERY, () => {
      const cards = grid.querySelectorAll('[data-ach-card]');
      gsap.from(cards, {
        y: 34,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: EASE_OUT_EXPO,
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: grid,
          start: 'top 84%',
          once: true,
        },
      });

      if (certImgRef.current) {
        gsap.fromTo(
          certImgRef.current,
          { y: 20, scale: 1.03 },
          {
            y: -14,
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: grid,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.55,
            },
          },
        );
      }
    });

    mm.add(DESKTOP_MOTION_QUERY, () => {
      if (leaderColRef.current) {
        gsap.fromTo(
          leaderColRef.current,
          { y: 22 },
          {
            y: -22,
            ease: 'none',
            scrollTrigger: {
              trigger: grid,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.7,
            },
          },
        );
      }
    });

    return () => mm.revert();
  }, []);

  return (
    <Section id="achievements" index="05" eyebrow="Recognition & Leadership" title="Achievements and leadership" tint backdrop>
      <div ref={gridRef} className="grid gap-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
        <article data-ach-card className="card-interactive flex flex-col overflow-hidden rounded-3xl border border-line bg-white shadow-card">
          <button
            type="button"
            onClick={() => onView(certificate)}
            aria-label="View the PIXIL 2.0 prize certificate"
            className="group relative block overflow-hidden bg-linear-to-br from-[#ddd2fd] via-[#e9e2fe] to-[#efeaff] px-8 pt-10 -outline-offset-4 sm:px-14 sm:pt-14"
          >
            <img
              ref={certImgRef}
              src={certificate.thumb}
              alt=""
              width="640"
              height="452"
              loading="lazy"
              className="parallax-layer h-auto w-full rounded-t-lg shadow-lift transition-transform duration-500 group-hover:-translate-y-1.5"
            />
            <span className="absolute right-4 bottom-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-ink shadow-card transition-colors group-hover:text-deep">
              <Expand size={16} aria-hidden /> View certificate
            </span>
          </button>
          <div className="p-6 sm:p-8">
            <h3 className="flex items-center gap-3 text-3xl font-semibold">
              <Trophy className="shrink-0 text-deep" size={28} strokeWidth={1.75} aria-hidden />
              {achievement.title}
            </h3>
            <p className="mt-4">{achievement.text}</p>
            <p className="mt-3 font-medium text-deep">{achievement.date}</p>
          </div>
        </article>

        <div ref={leaderColRef} className="parallax-layer grid gap-6">
          {leadership.map((item, i) => {
            const Icon = leadershipIcons[i % leadershipIcons.length];
            return (
              <article
                key={item.org}
                data-ach-card
                className="card-interactive flex flex-col justify-center rounded-3xl border border-line bg-white p-6 shadow-card sm:p-8"
              >
                <span className="grid size-12 place-items-center rounded-2xl bg-mist">
                  <Icon className="text-deep" size={24} strokeWidth={1.8} aria-hidden />
                </span>
                <h3 className="mt-5 text-2xl font-semibold">{item.role}</h3>
                <p className="mt-1 font-medium text-deep">{item.org}</p>
                <p className="mt-4">{item.text}</p>
              </article>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
