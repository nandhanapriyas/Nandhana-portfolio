import { useEffect, useRef } from 'react';
import { BrainCircuit, CodeXml, Database, Languages, PanelsTopLeft, Server, Wrench } from 'lucide-react';
import { skillGroups } from '../../data/portfolio.js';
import { DESKTOP_MOTION_QUERY, EASE_OUT_SMOOTH, MOTION_OK_QUERY, gsap } from '../../lib/gsap.js';
import Section from '../ui/Section.jsx';

const layout = {
  ai: { Icon: BrainCircuit, span: 'sm:col-span-2 lg:col-span-5', drift: -14 },
  frontend: { Icon: PanelsTopLeft, span: 'lg:col-span-4', drift: 10 },
  programming: { Icon: CodeXml, span: 'lg:col-span-3', drift: -10 },
  backend: { Icon: Server, span: 'lg:col-span-3', drift: 12 },
  databases: { Icon: Database, span: 'lg:col-span-3', drift: -8 },
  tools: { Icon: Wrench, span: 'lg:col-span-3', drift: 12 },
  languages: { Icon: Languages, span: 'sm:col-span-2 lg:col-span-3', drift: -8 },
};

export default function Skills() {
  const gridRef = useRef(null);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return undefined;

    const mm = gsap.matchMedia();

    mm.add(MOTION_OK_QUERY, () => {
      const cards = grid.querySelectorAll('[data-skill-card]');
      gsap.from(cards, {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.06,
        ease: EASE_OUT_SMOOTH,
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: grid,
          start: 'top 84%',
          once: true,
        },
      });
    });

    mm.add(DESKTOP_MOTION_QUERY, () => {
      // Subtle counter-drift parallax across bento cards as you scroll through the band
      const wrappers = grid.querySelectorAll('[data-skill-drift]');
      wrappers.forEach((el) => {
        const amount = Number(el.dataset.skillDrift) || 0;
        gsap.fromTo(
          el,
          { y: -amount },
          {
            y: amount,
            ease: 'none',
            scrollTrigger: {
              trigger: grid,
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
    <Section id="skills" index="02" eyebrow="Capabilities" title="Technical skills" backdrop>
      <div ref={gridRef} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:gap-5">
        {skillGroups.map(({ id, title, items }) => {
          const { Icon, span, drift } = layout[id];
          const featured = id === 'ai';
          return (
            <div key={id} data-skill-drift={drift} className={`parallax-layer flex ${span}`}>
              <article
                data-skill-card
                className={`card-interactive flex w-full flex-col rounded-2xl border border-line p-6 shadow-card ${
                  featured ? 'bg-linear-to-br from-[#e6defe] via-[#f1ecff] to-mist' : 'bg-white'
                }`}
              >
                <h3 className="flex items-center gap-3 text-xl font-semibold">
                  <span className={`grid size-9 shrink-0 place-items-center rounded-xl ${featured ? 'bg-white/80' : 'bg-mist'}`}>
                    <Icon className="text-deep" size={19} strokeWidth={1.85} aria-hidden />
                  </span>
                  {title}
                </h3>
                <ul className={`mt-4 flex flex-wrap gap-x-6 text-ink sm:block ${featured ? 'space-y-1.5 text-lg' : 'space-y-1'}`}>
                  {items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
