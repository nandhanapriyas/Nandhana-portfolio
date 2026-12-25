import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { navItems, profile } from '../../data/portfolio.js';
import { useActiveSection } from '../../hooks/useActiveSection.js';

const ids = navItems.map((item) => item.id);

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection(ids);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const link = (item, className) => (
    <a href={`#${item.id}`} onClick={() => setOpen(false)}
      aria-current={active === item.id ? 'location' : undefined}
      className={`${className} transition-colors ${active === item.id ? 'bg-[#ede8fe] text-[#5b4790]' : 'text-body hover:text-ink'}`}>
      {item.label}
    </a>
  );

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-white/92 backdrop-blur-md">
      <nav aria-label="Main" className="mx-auto flex h-18 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#home" onClick={() => setOpen(false)} className="font-display text-xl font-semibold text-ink">
          {profile.name}
        </a>
        <ul className="hidden items-center lg:flex">
          {navItems.map((item) => (
            <li key={item.id}>{link(item, 'block rounded-full px-3 py-2 text-[0.9rem] font-medium')}</li>
          ))}
        </ul>
        <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          className="-mr-2 grid size-11 place-items-center rounded-full text-deep hover:bg-mist lg:hidden">
          {open ? <X aria-hidden /> : <Menu aria-hidden />}
        </button>
      </nav>
      <ul id="mobile-menu" hidden={!open}
        className="max-h-[calc(100dvh-72px)] overflow-y-auto border-t border-line bg-white px-3 py-3 shadow-card sm:px-6 lg:hidden">
        {navItems.map((item) => (
          <li key={item.id}>{link(item, 'block rounded-xl px-4 py-3 font-medium')}</li>
        ))}
      </ul>
    </header>
  );
}
