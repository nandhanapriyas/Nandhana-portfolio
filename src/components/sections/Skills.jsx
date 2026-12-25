import { BrainCircuit, CodeXml, Database, Languages, PanelsTopLeft, Server, Wrench } from 'lucide-react';
import { skillGroups } from '../../data/portfolio.js';
import Reveal from '../ui/Reveal.jsx';
import Section from '../ui/Section.jsx';

const layout = {
  ai: { Icon: BrainCircuit, span: 'sm:col-span-2 lg:col-span-5' },
  frontend: { Icon: PanelsTopLeft, span: 'lg:col-span-4' },
  programming: { Icon: CodeXml, span: 'lg:col-span-3' },
  backend: { Icon: Server, span: 'lg:col-span-3' },
  databases: { Icon: Database, span: 'lg:col-span-3' },
  tools: { Icon: Wrench, span: 'lg:col-span-3' },
  languages: { Icon: Languages, span: 'sm:col-span-2 lg:col-span-3' },
};

export default function Skills() {
  return (
    <Section id="skills" title="Technical skills">
      <Reveal className="grid gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:gap-5">
        {skillGroups.map(({ id, title, items }) => {
          const { Icon, span } = layout[id];
          const featured = id === 'ai';
          return (
            <article key={id} className={`rounded-2xl border border-line p-6 shadow-card ${span} ${featured ? 'bg-linear-to-br from-[#e6defe] to-mist' : 'bg-white'}`}>
              <h3 className="flex items-center gap-3 text-xl font-semibold">
                <Icon className="shrink-0 text-deep" size={22} strokeWidth={1.75} aria-hidden /> {title}
              </h3>
              <ul className={`mt-4 flex flex-wrap gap-x-6 text-ink sm:block ${featured ? 'space-y-1.5 text-lg' : 'space-y-1'}`}>
                {items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </article>
          );
        })}
      </Reveal>
    </Section>
  );
}
