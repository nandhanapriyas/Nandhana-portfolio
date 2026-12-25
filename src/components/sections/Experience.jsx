import { ArrowUpRight, Briefcase } from 'lucide-react';
import { experience } from '../../data/portfolio.js';
import Reveal from '../ui/Reveal.jsx';
import Section from '../ui/Section.jsx';

export default function Experience() {
  return (
    <Section id="experience" title="Experience">
      <ol>
        {experience.map((job) => (
          <Reveal as="li" key={job.company} className="grid gap-x-10 md:grid-cols-[minmax(0,13rem)_minmax(0,1fr)]">
            <p className="mb-4 pl-16 font-medium text-deep md:mb-0 md:pt-2.5 md:pl-0">{job.period}</p>
            <div className="relative pb-2 pl-16">
              <span aria-hidden className="absolute top-12 bottom-0 left-[21px] w-0.5 bg-linear-to-b from-lavender to-line" />
              <span aria-hidden className="absolute top-0 left-0 grid size-11 place-items-center rounded-full bg-deep text-white"><Briefcase size={20} /></span>
              <h3 className="pt-1 text-3xl font-semibold">{job.role}</h3>
              <p className="mt-1 text-lg font-medium text-ink">{job.company}</p>
              <ul className="mt-5 max-w-[62ch] list-disc space-y-3 pl-5 marker:text-lavender">
                {job.points.map((point) => <li key={point}>{point}</li>)}
              </ul>
              {job.projectId && (
                <a href={`#project-${job.projectId}`} className="mt-5 inline-flex min-h-11 items-center gap-1.5 font-medium text-deep underline-offset-4 hover:underline">
                  See The Sketched Athenaeum <ArrowUpRight size={18} aria-hidden />
                </a>
              )}
            </div>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
