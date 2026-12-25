import { useEffect, useRef } from 'react';
import { ExternalLink } from 'lucide-react';
import { profile } from '../../data/portfolio.js';
import { EASE_OUT_EXPO, MOTION_OK_QUERY, gsap } from '../../lib/gsap.js';
import { GitHubIcon } from '../ui/BrandIcons.jsx';
import Tag from '../ui/Tag.jsx';
import ProjectArt from './ProjectArt.jsx';

export default function ProjectCard({ project, index = 1, featured = false }) {
  const { id, title, subtitle, tech, points, repo } = project;
  const cardRef = useRef(null);
  const artRef = useRef(null);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return undefined;

    const mm = gsap.matchMedia();

    mm.add(MOTION_OK_QUERY, () => {
      gsap.from(card, {
        y: 38,
        opacity: 0,
        duration: 0.9,
        ease: EASE_OUT_EXPO,
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: card,
          start: 'top 85%',
          once: true,
        },
      });

      // Scroll-scrubbed parallax drift on the project visual stage
      if (artRef.current) {
        gsap.fromTo(
          artRef.current,
          { yPercent: -5 },
          {
            yPercent: 5,
            ease: 'none',
            scrollTrigger: {
              trigger: card,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.55,
            },
          },
        );
      }
    });

    return () => mm.revert();
  }, []);

  const padded = String(index).padStart(2, '0');

  return (
    <article
      ref={cardRef}
      id={`project-${id}`}
      aria-labelledby={`${id}-title`}
      className={`card-interactive group flex flex-col overflow-hidden rounded-3xl border border-line bg-white shadow-card ${
        featured ? 'lg:col-span-2 lg:flex-row' : ''
      }`}
    >
      <div
        className={`relative overflow-hidden bg-linear-to-br from-[#e9e2fe] via-[#f3efff] to-[#f7f5ff] p-4 ${
          featured ? 'lg:flex lg:w-[46%] lg:shrink-0 lg:items-center lg:p-6' : ''
        }`}
      >
        <div
          aria-hidden
          className="bg-dot-matrix pointer-events-none absolute inset-0 opacity-45"
        />
        <div ref={artRef} className="parallax-layer relative w-full">
          <ProjectArt id={id} />
        </div>
      </div>

      <div className={`flex flex-1 flex-col p-6 sm:p-8 ${featured ? 'lg:p-11' : ''}`}>
        <p className="mb-3 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-deep uppercase">
          <span className="tabular-nums">Case Study {padded}</span>
          {featured && (
            <>
              <span aria-hidden className="h-px w-4 bg-lavender" />
              <span>Featured</span>
            </>
          )}
        </p>
        <h3 id={`${id}-title`} className={`font-semibold ${featured ? 'text-3xl sm:text-4xl' : 'text-[1.7rem]'}`}>
          {title}
        </h3>
        {subtitle && <p className="mt-2 font-medium text-deep">{subtitle}</p>}
        <ul className="mt-5 list-disc space-y-2.5 pl-5 marker:text-lavender">
          {points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
        <ul aria-label="Technologies" className="mt-6 flex flex-wrap gap-2">
          {tech.map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </ul>
        <div className="mt-auto pt-6">
          <a
            href={repo ?? profile.github}
            target="_blank"
            rel="noreferrer"
            aria-label={repo ? `View ${title} code on GitHub` : "View Nandhana's GitHub profile"}
            className="inline-flex min-h-11 items-center gap-2 font-medium text-deep underline-offset-4 transition-transform duration-200 hover:translate-x-0.5 hover:underline"
          >
            <GitHubIcon /> {repo ? 'View code on GitHub' : 'View GitHub profile'}{' '}
            <ExternalLink size={16} aria-hidden />
          </a>
        </div>
      </div>
    </article>
  );
}
