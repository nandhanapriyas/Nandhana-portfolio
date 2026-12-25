import { useEffect, useRef, useState } from 'react';
import { mapProjects, mapSkills } from '../../data/portfolio.js';
import { DESKTOP_MOTION_QUERY, EASE_OUT_EXPO, MOTION_OK_QUERY, gsap } from '../../lib/gsap.js';

const projectById = Object.fromEntries(mapProjects.map((p) => [p.id, p]));
const listFormat = new Intl.ListFormat('en', { type: 'conjunction' });

function describe(selected) {
  const project = projectById[selected];
  if (project) {
    const skills = mapSkills.filter((s) => s.usedIn.includes(project.id)).map((s) => s.label);
    return `${project.label} uses ${listFormat.format(skills)}.`;
  }
  const skill = mapSkills.find((s) => s.label === selected);
  return `${skill.label} is used in ${listFormat.format(skill.usedIn.map((id) => projectById[id].label))}.`;
}

/** Interactive parallax map linking each project to the technologies it was built with. */
export default function SkillMap() {
  const [selected, setSelected] = useState('athenaeum');
  const rootRef = useRef(null);
  const archRef = useRef(null);
  const projectsLayerRef = useRef(null);
  const skillsLayerRef = useRef(null);
  const linesLayerRef = useRef(null);

  const linkOn = (skill, projectId) => selected === projectId || selected === skill.label;
  const skillOn = (skill) => selected === skill.label || skill.usedIn.includes(selected);
  const projectOn = (id) =>
    selected === id || mapSkills.some((s) => s.label === selected && s.usedIn.includes(id));

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    const mm = gsap.matchMedia();

    mm.add(MOTION_OK_QUERY, () => {
      const nodes = root.querySelectorAll('[data-map-node]');
      const pills = root.querySelectorAll('[data-map-pill]');
      gsap.from(nodes, {
        scale: 0.78,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        delay: 0.25,
        ease: EASE_OUT_EXPO,
        clearProps: 'opacity,scale',
      });
      gsap.from(pills, {
        scale: 0.85,
        opacity: 0,
        duration: 0.55,
        stagger: { amount: 0.45, from: 'center' },
        delay: 0.4,
        ease: 'power2.out',
        clearProps: 'opacity,scale',
      });
    });

    mm.add(DESKTOP_MOTION_QUERY, () => {
      // Multi-layer scroll parallax separation across arch, projects, lines, and skill pills
      const st = {
        trigger: '#home',
        start: 'top top',
        end: 'bottom top',
        scrub: 0.6,
      };
      if (archRef.current) {
        gsap.to(archRef.current, { y: 54, ease: 'none', scrollTrigger: st });
      }
      if (linesLayerRef.current) {
        gsap.to(linesLayerRef.current, { y: -12, ease: 'none', scrollTrigger: st });
      }
      if (projectsLayerRef.current) {
        gsap.to(projectsLayerRef.current, { y: -26, ease: 'none', scrollTrigger: st });
      }
      if (skillsLayerRef.current) {
        gsap.to(skillsLayerRef.current, { y: -46, ease: 'none', scrollTrigger: st });
      }

      // Smooth pointer micro-parallax (GPU-composited via quickTo, zero React re-renders)
      const qArchX = gsap.quickTo(archRef.current, 'x', { duration: 0.8, ease: 'power3.out' });
      const qArchY = gsap.quickTo(archRef.current, 'yPercent', { duration: 0.8, ease: 'power3.out' });
      const qProjX = gsap.quickTo(projectsLayerRef.current, 'x', { duration: 0.65, ease: 'power3.out' });
      const qProjY = gsap.quickTo(projectsLayerRef.current, 'yPercent', { duration: 0.65, ease: 'power3.out' });
      const qSkillX = gsap.quickTo(skillsLayerRef.current, 'x', { duration: 0.5, ease: 'power3.out' });
      const qSkillY = gsap.quickTo(skillsLayerRef.current, 'yPercent', { duration: 0.5, ease: 'power3.out' });
      const qLineX = gsap.quickTo(linesLayerRef.current, 'x', { duration: 0.65, ease: 'power3.out' });
      const qLineY = gsap.quickTo(linesLayerRef.current, 'yPercent', { duration: 0.65, ease: 'power3.out' });

      const onMove = (e) => {
        if (e.pointerType !== 'mouse') return;
        const rect = root.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        qArchX(nx * -10);
        qArchY(ny * -1.8);
        qLineX(nx * 8);
        qLineY(ny * 1.4);
        qProjX(nx * 14);
        qProjY(ny * 2.2);
        qSkillX(nx * 22);
        qSkillY(ny * 3.4);
      };

      const onLeave = () => {
        qArchX(0); qArchY(0);
        qLineX(0); qLineY(0);
        qProjX(0); qProjY(0);
        qSkillX(0); qSkillY(0);
      };

      root.addEventListener('pointermove', onMove);
      root.addEventListener('pointerleave', onLeave);
      return () => {
        root.removeEventListener('pointermove', onMove);
        root.removeEventListener('pointerleave', onLeave);
      };
    });

    return () => mm.revert();
  }, []);

  const events = (key) => ({
    type: 'button',
    'aria-pressed': selected === key,
    onClick: () => setSelected(key),
    onPointerEnter: (e) => e.pointerType === 'mouse' && setSelected(key),
  });

  return (
    <figure ref={rootRef} className="relative mx-auto w-full max-w-[600px]">
      <div
        ref={archRef}
        aria-hidden
        className="parallax-layer absolute inset-x-0 top-0 bottom-0 rounded-t-[300px] rounded-b-[2rem] border border-white/80 bg-linear-to-b from-[#e9e2fe] via-[#f3efff] to-white shadow-[0_30px_80px_-38px_rgb(124_101_181_/_0.38)]"
      />
      <div
        role="group"
        aria-label="Projects and the technologies behind them"
        className="relative h-[480px] sm:h-[560px]"
      >
        <div ref={linesLayerRef} className="parallax-layer absolute inset-0">
          <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full">
            {mapSkills.flatMap((s) =>
              s.usedIn.map((id) => {
                const p = projectById[id];
                const on = linkOn(s, id);
                return (
                  <line
                    key={s.label + id}
                    x1={p.x}
                    y1={p.y}
                    x2={s.x}
                    y2={s.y}
                    vectorEffect="non-scaling-stroke"
                    className="transition-all duration-300"
                    stroke={on ? '#7C65B5' : '#D2C7F0'}
                    strokeOpacity={on ? 0.95 : 0.6}
                    strokeWidth={on ? 2 : 1.15}
                  />
                );
              }),
            )}
          </svg>
        </div>

        <div ref={projectsLayerRef} className="parallax-layer pointer-events-none absolute inset-0">
          {mapProjects.map((p) => (
            <button
              key={p.id}
              data-map-node
              {...events(p.id)}
              style={{ left: `${p.x}%`, top: `${p.y}%` }}
              className={`pointer-events-auto absolute grid size-[104px] -translate-1/2 place-items-center rounded-full p-2 text-center font-display text-[0.95rem] leading-tight font-semibold transition-[background-color,color,box-shadow,border-color] duration-300 sm:size-[136px] sm:text-lg ${
                projectOn(p.id)
                  ? 'bg-deep text-white shadow-lift'
                  : 'border border-[#d6cbf3] bg-white text-ink shadow-card hover:border-lavender'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>

        <div ref={skillsLayerRef} className="parallax-layer pointer-events-none absolute inset-0">
          {mapSkills.map((s) => (
            <button
              key={s.label}
              data-map-pill
              {...events(s.label)}
              style={{ left: `${s.x}%`, top: `${s.y}%` }}
              className={`pointer-events-auto absolute -translate-1/2 rounded-full border px-2.5 py-1.5 text-[0.8rem] leading-none font-medium whitespace-nowrap transition-[background-color,color,border-color,box-shadow] duration-300 sm:px-3.5 sm:py-2 sm:text-sm ${
                skillOn(s)
                  ? 'border-lavender bg-[#ddd2fd] text-ink shadow-[0_6px_18px_-8px_rgb(124_101_181_/_0.45)]'
                  : 'border-line bg-white/95 text-body hover:border-lavender/70 hover:text-ink'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      <figcaption
        aria-live="polite"
        className="relative mx-auto mt-5 min-h-[5.5rem] max-w-md px-6 text-center text-[0.95rem]"
      >
        {describe(selected)}
      </figcaption>
    </figure>
  );
}
