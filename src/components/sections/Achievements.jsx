import { Expand, Trophy, Users, ClipboardList } from 'lucide-react';
import { achievement, leadership } from '../../data/portfolio.js';
import Reveal from '../ui/Reveal.jsx';
import Section from '../ui/Section.jsx';

const leadershipIcons = [ClipboardList, Users];

export default function Achievements({ onView }) {
  const { certificate } = achievement;
  return (
    <Section id="achievements" title="Achievements and leadership" tint>
      <Reveal className="grid gap-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
        <article className="flex flex-col overflow-hidden rounded-3xl border border-line bg-white shadow-card">
          <button type="button" onClick={() => onView(certificate)} aria-label="View the PIXIL 2.0 prize certificate"
            className="group relative block bg-linear-to-br from-[#ddd2fd] to-[#efeaff] px-8 pt-8 -outline-offset-4 sm:px-14 sm:pt-12">
            <img src={certificate.thumb} alt="" width="640" height="452" loading="lazy"
              className="h-auto w-full rounded-t-lg shadow-lift" />
            <span className="absolute right-4 bottom-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-ink shadow-card transition-colors group-hover:text-deep">
              <Expand size={16} aria-hidden /> View certificate
            </span>
          </button>
          <div className="p-6 sm:p-8">
            <h3 className="flex items-center gap-3 text-3xl font-semibold"><Trophy className="shrink-0 text-deep" size={28} strokeWidth={1.75} aria-hidden />{achievement.title}</h3>
            <p className="mt-4">{achievement.text}</p>
            <p className="mt-3 font-medium text-deep">{achievement.date}</p>
          </div>
        </article>
        <div className="grid gap-6">
          {leadership.map((item, i) => {
            const Icon = leadershipIcons[i % leadershipIcons.length];
            return (
              <article key={item.org} className="flex flex-col justify-center rounded-3xl border border-line bg-white p-6 shadow-card sm:p-8">
                <Icon className="text-deep" size={28} strokeWidth={1.75} aria-hidden />
                <h3 className="mt-5 text-2xl font-semibold">{item.role}</h3>
                <p className="mt-1 font-medium text-deep">{item.org}</p>
                <p className="mt-4">{item.text}</p>
              </article>
            );
          })}
        </div>
      </Reveal>
    </Section>
  );
}
