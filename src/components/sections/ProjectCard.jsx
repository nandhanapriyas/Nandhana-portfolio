import { ExternalLink } from 'lucide-react';
import { profile } from '../../data/portfolio.js';
import { GitHubIcon } from '../ui/BrandIcons.jsx';
import Reveal from '../ui/Reveal.jsx';
import Tag from '../ui/Tag.jsx';
import ProjectArt from './ProjectArt.jsx';

export default function ProjectCard({ project, featured = false }) {
  const { id, title, subtitle, tech, points, repo } = project;
  return (
    <Reveal as="article" id={`project-${id}`} aria-labelledby={`${id}-title`}
      className={`group flex flex-col overflow-hidden rounded-3xl border border-line bg-white shadow-card hover:shadow-lift ${featured ? 'lg:col-span-2 lg:flex-row' : ''}`}>
      <div className={`bg-linear-to-br from-[#e9e2fe] to-[#f7f5ff] p-4 ${featured ? 'lg:flex lg:w-[46%] lg:shrink-0 lg:items-center' : ''}`}>
        <ProjectArt id={id} />
      </div>
      <div className={`flex flex-1 flex-col p-6 sm:p-8 ${featured ? 'lg:p-11' : ''}`}>
        <h3 id={`${id}-title`} className={`font-semibold ${featured ? 'text-3xl sm:text-4xl' : 'text-[1.7rem]'}`}>{title}</h3>
        {subtitle && <p className="mt-2 font-medium text-deep">{subtitle}</p>}
        <ul className="mt-5 list-disc space-y-2.5 pl-5 marker:text-lavender">
          {points.map((point) => <li key={point}>{point}</li>)}
        </ul>
        <ul aria-label="Technologies" className="mt-6 flex flex-wrap gap-2">
          {tech.map((t) => <Tag key={t}>{t}</Tag>)}
        </ul>
        <div className="mt-auto pt-6">
          <a href={repo ?? profile.github} target="_blank" rel="noreferrer"
            aria-label={repo ? `View ${title} code on GitHub` : "View Nandhana's GitHub profile"}
            className="inline-flex min-h-11 items-center gap-2 font-medium text-deep underline-offset-4 hover:underline">
            <GitHubIcon /> {repo ? 'View code on GitHub' : 'View GitHub profile'} <ExternalLink size={16} aria-hidden />
          </a>
        </div>
      </div>
    </Reveal>
  );
}
