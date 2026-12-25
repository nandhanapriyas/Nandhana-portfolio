import { projects } from '../../data/portfolio.js';
import Section from '../ui/Section.jsx';
import ProjectCard from './ProjectCard.jsx';

export default function Projects() {
  return (
    <Section
      id="projects"
      index="03"
      eyebrow="Selected Work"
      title="Projects"
      tint
      backdrop
      lead="An AI book discovery platform, a legal awareness tool and an AI personal finance manager."
    >
      <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
        {projects.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i + 1} featured={i === 0} />
        ))}
      </div>
    </Section>
  );
}
