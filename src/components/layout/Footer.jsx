import { ArrowUp } from 'lucide-react';
import { profile } from '../../data/portfolio.js';
import SocialLinks from '../ui/SocialLinks.jsx';

export default function Footer() {
  return (
    <footer className="border-t border-line bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-12 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-display text-2xl font-semibold text-ink">{profile.name}</p>
          <p className="mt-1">{profile.tagline}</p>
          <p className="mt-4 text-sm">© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
        </div>
        <div className="flex items-center gap-3">
          <SocialLinks />
          <a href="#home" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#ede8fe] px-5 font-medium text-[#5b4790] transition-colors hover:bg-[#e0d7fd]">
            <ArrowUp size={18} aria-hidden /> Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
