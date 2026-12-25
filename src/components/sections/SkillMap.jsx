import { useState } from 'react';
import { mapProjects, mapSkills } from '../../data/portfolio.js';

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

/** Interactive map linking each project to the technologies it was built with. */
export default function SkillMap() {
  const [selected, setSelected] = useState('athenaeum');
  const linkOn = (skill, projectId) => selected === projectId || selected === skill.label;
  const skillOn = (skill) => selected === skill.label || skill.usedIn.includes(selected);
  const projectOn = (id) =>
    selected === id || mapSkills.some((s) => s.label === selected && s.usedIn.includes(id));

  const events = (key) => ({
    type: 'button',
    'aria-pressed': selected === key,
    onClick: () => setSelected(key),
    onPointerEnter: (e) => e.pointerType === 'mouse' && setSelected(key),
  });

  return (
    <figure className="relative mx-auto w-full max-w-[600px]">
      <div aria-hidden className="absolute inset-x-0 top-0 bottom-0 rounded-t-[300px] rounded-b-[2rem] bg-linear-to-b from-[#e9e2fe] via-[#f3efff] to-white" />
      <div role="group" aria-label="Projects and the technologies behind them" className="relative h-[480px] sm:h-[560px]">
        <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full">
          {mapSkills.flatMap((s) =>
            s.usedIn.map((id) => {
              const p = projectById[id];
              const on = linkOn(s, id);
              return (
                <line key={s.label + id} x1={p.x} y1={p.y} x2={s.x} y2={s.y} vectorEffect="non-scaling-stroke"
                  className="transition-all duration-300"
                  stroke={on ? '#7C65B5' : '#CFC3EE'} strokeWidth={on ? 2 : 1.25} />
              );
            }),
          )}
        </svg>
        {mapProjects.map((p) => (
          <button key={p.id} {...events(p.id)} style={{ left: `${p.x}%`, top: `${p.y}%` }}
            className={`absolute grid size-[104px] -translate-1/2 place-items-center rounded-full p-2 text-center font-display text-[0.95rem] leading-tight font-semibold transition-colors duration-300 sm:size-[136px] sm:text-lg ${
              projectOn(p.id) ? 'bg-deep text-white shadow-lift' : 'border border-[#d6cbf3] bg-white text-ink shadow-card'}`}>
            {p.label}
          </button>
        ))}
        {mapSkills.map((s) => (
          <button key={s.label} {...events(s.label)} style={{ left: `${s.x}%`, top: `${s.y}%` }}
            className={`absolute -translate-1/2 rounded-full border px-2.5 py-1.5 text-[0.8rem] leading-none font-medium whitespace-nowrap transition-colors duration-300 sm:px-3.5 sm:py-2 sm:text-sm ${
              skillOn(s) ? 'border-lavender bg-[#ddd2fd] text-ink' : 'border-line bg-white text-body'}`}>
            {s.label}
          </button>
        ))}
      </div>
      <figcaption aria-live="polite" className="relative mx-auto mt-5 min-h-[5.5rem] max-w-md px-6 text-center text-[0.95rem]">
        {describe(selected)}
      </figcaption>
    </figure>
  );
}
