import { education } from '../../data/portfolio.js';
import Reveal from '../ui/Reveal.jsx';
import Section from '../ui/Section.jsx';

export default function Education() {
  return (
    <Section id="education" title="Education" tint>
      <Reveal className="divide-y divide-[#d6cbf3] border-y border-[#d6cbf3]">
        {education.map((e) => (
          <article key={e.school} className="grid gap-6 py-9 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
            <div>
              <h3 className="max-w-[24em] text-2xl font-semibold sm:text-[1.7rem]">{e.school}</h3>
              <p className="mt-3 text-lg text-ink">{e.course}</p>
              <p className="mt-1">{e.date}</p>
            </div>
            {e.cgpa && (
              <p className="flex items-baseline gap-3 md:flex-col md:items-end md:gap-0">
                <span className="font-display text-6xl leading-none font-semibold text-deep lining-nums">{e.cgpa}</span>
                <span className="font-medium text-ink md:mt-2">CGPA</span>
              </p>
            )}
          </article>
        ))}
      </Reveal>
    </Section>
  );
}
