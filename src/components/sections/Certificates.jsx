import { BadgeCheck, Expand } from 'lucide-react';
import { certificates } from '../../data/portfolio.js';
import Reveal from '../ui/Reveal.jsx';
import Section from '../ui/Section.jsx';

export default function Certificates({ onView }) {
  return (
    <Section id="certificates" title="Certificates" lead="Courses completed on Coursera. Each one can be verified at the source.">
      <Reveal as="ul" className="grid gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {certificates.map((c) => (
          <li key={c.verify} className="flex flex-col">
            <button type="button" onClick={() => onView(c)} aria-label={`View certificate: ${c.title}`}
              className="group relative overflow-hidden rounded-xl border border-line shadow-card transition-shadow hover:shadow-lift">
              <img src={c.thumb} alt="" width="640" height="495" loading="lazy" className="h-auto w-full" />
              <span className="absolute right-3 bottom-3 grid size-10 place-items-center rounded-full bg-white text-deep shadow-card"><Expand size={17} aria-hidden /></span>
            </button>
            <h3 className="mt-5 text-xl font-semibold">{c.title}</h3>
            <p className="mt-2">{c.issuer}</p>
            <p className="text-sm">{c.date}</p>
            <a href={c.verify} target="_blank" rel="noreferrer" aria-label={`Verify ${c.title} on Coursera`}
              className="mt-auto inline-flex min-h-11 items-center gap-2 self-start pt-2 font-medium text-deep underline-offset-4 hover:underline">
              <BadgeCheck size={19} aria-hidden /> Verify on Coursera
            </a>
          </li>
        ))}
      </Reveal>
    </Section>
  );
}
