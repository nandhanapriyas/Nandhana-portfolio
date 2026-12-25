import { ArrowDown, Download } from 'lucide-react';
import { profile } from '../../data/portfolio.js';
import Button from '../ui/Button.jsx';
import SocialLinks from '../ui/SocialLinks.jsx';
import SkillMap from './SkillMap.jsx';

export default function Hero() {
  return (
    <section id="home" aria-labelledby="home-title" className="bg-white">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pt-28 pb-12 sm:px-8 lg:min-h-dvh lg:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)] lg:gap-10 lg:pt-24">
        <div>
          <h1 id="home-title" className="text-[clamp(2.9rem,6.2vw,4.75rem)] leading-[1.04] font-semibold tracking-[-0.015em]">
            Hi, I'm Nandhana Priya&nbsp;S
          </h1>
          <p className="mt-6 text-lg font-medium text-deep">{profile.role}</p>
          <p className="mt-4 max-w-[46ch] text-lg">{profile.intro}</p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Button href="#projects">View Projects <ArrowDown size={18} aria-hidden /></Button>
            <Button href={profile.resume} download data-resume variant="secondary">
              <Download size={18} aria-hidden /> Download Resume
            </Button>
            <SocialLinks />
          </div>
        </div>
        <SkillMap />
      </div>
    </section>
  );
}
