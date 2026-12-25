import { GraduationCap, MapPin } from 'lucide-react';
import { profile } from '../../data/portfolio.js';
import Reveal from '../ui/Reveal.jsx';

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="bg-mist">
      <Reveal className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-20 sm:px-8 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-20 lg:py-28">
        {/* The portrait has a transparent background, so the arch from the hero shows through. */}
        <div className="mx-auto w-full max-w-[300px] overflow-hidden rounded-t-[200px] rounded-b-[2rem] bg-linear-to-b from-[#cbbbf8] to-[#ece6fe] pt-8 shadow-card md:max-w-[400px]">
          <img src={profile.portrait} alt="Nandhana Priya S" width="880" height="1100" className="block h-auto w-full" />
        </div>
        <div className="max-w-[62ch]">
          <h2 id="about-title" className="text-4xl font-semibold sm:text-5xl">About me</h2>
          <p className="mt-6 font-display text-2xl leading-snug text-ink lg:text-[1.8rem]">
            I'm a B.Tech Computer Science and Engineering student interested in software engineering,
            full-stack development and applied AI.
          </p>
          <p className="mt-6 text-lg">
            I've developed AI-powered applications using Python, React, FastAPI, Retrieval-Augmented
            Generation and vector databases, with hands-on work in semantic search and API integration.
          </p>
          <p className="mt-4 text-lg">
            I'm passionate about building practical applications that solve real-world problems:
            helping someone find the right book, understand their legal rights or manage their money.
          </p>
          <ul className="mt-7 flex flex-wrap gap-x-8 gap-y-3 text-ink">
            <li className="flex gap-3"><GraduationCap className="mt-0.5 shrink-0 text-deep" size={22} aria-hidden />B.Tech Computer Science and Engineering</li>
            <li className="flex gap-3"><MapPin className="mt-0.5 shrink-0 text-deep" size={22} aria-hidden />{profile.location}</li>
          </ul>
        </div>
      </Reveal>
    </section>
  );
}
