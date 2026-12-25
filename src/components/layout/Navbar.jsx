import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { navItems, profile } from '../../data/portfolio.js';
import { useActiveSection } from '../../hooks/useActiveSection.js';
import { MOTION_OK_QUERY, gsap } from '../../lib/gsap.js';

const ids = navItems.map((item) => item.id);

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection(ids);
  const progressRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const bar = progressRef.current;
    if (!bar) return undefined;

    const mm = gsap.matchMedia();
    mm.add(MOTION_OK_QUERY, () => {
      gsap.fromTo(
        bar,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: document.documentElement,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.15,
          },
        },
      );
    });

    return () => mm.revert();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const link = (item, className) => (
    <a
      href={`#${item.id}`}
      onClick={() => setOpen(false)}
      aria-current={active === item.id ? 'location' : undefined}
      className={`${className} transition-all duration-200 ${
        active === item.id
          ? 'bg-[#ede8fe] text-[#5b4790]'
          : 'text-body hover:bg-mist/80 hover:text-ink'
      }`}
    >
      {item.label}
    </a>
  );

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,box-shadow] duration-300 backdrop-blur-md ${
        scrolled
          ? 'border-line bg-white/88 shadow-[0_6px_24px_-16px_rgb(124_101_181_/_0.3)]'
          : 'border-transparent bg-white/75'
      }`}
    >
      <div
        ref={progressRef}
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left bg-linear-to-r from-lavender via-deep to-[#5b4790]"
        style={{ transform: 'scaleX(0)' }}
      />
      <nav aria-label="Main" className="mx-auto flex h-18 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a
          href="#home"
          onClick={() => setOpen(false)}
          className="group inline-flex items-center gap-2.5 font-display text-xl font-semibold text-ink transition-colors hover:text-deep"
        >
          <span>{profile.name}</span>
        </a>
        <ul className="hidden items-center gap-0.5 lg:flex">
          {navItems.map((item) => (
            <li key={item.id}>{link(item, 'block rounded-full px-3 py-1.5 text-[0.875rem] font-medium')}</li>
          ))}
        </ul>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          className="-mr-2 grid size-11 place-items-center rounded-full text-deep transition-colors hover:bg-mist lg:hidden"
        >
          {open ? <X aria-hidden /> : <Menu aria-hidden />}
        </button>
      </nav>
      <ul
        id="mobile-menu"
        hidden={!open}
        className="max-h-[calc(100dvh-72px)] overflow-y-auto border-t border-line bg-white px-3 py-3 shadow-card sm:px-6 lg:hidden"
      >
        {navItems.map((item) => (
          <li key={item.id}>{link(item, 'block rounded-xl px-4 py-3 font-medium')}</li>
        ))}
      </ul>
    </header>
  );
}
