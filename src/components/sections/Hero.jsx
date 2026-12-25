import { useEffect, useRef } from 'react';
import { ArrowDown, Download } from 'lucide-react';
import { profile } from '../../data/portfolio.js';
import { DESKTOP_MOTION_QUERY, EASE_OUT_EXPO, EASE_OUT_SMOOTH, MOTION_OK_QUERY, gsap } from '../../lib/gsap.js';
import Button from '../ui/Button.jsx';
import SocialLinks from '../ui/SocialLinks.jsx';
import SkillMap from './SkillMap.jsx';

export default function Hero() {
  const sectionRef = useRef(null);
  const copyRef = useRef(null);
  const mapWrapRef = useRef(null);
  const gridRef = useRef(null);
  const glowLeftRef = useRef(null);
  const glowRightRef = useRef(null);
  const cueRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    const mm = gsap.matchMedia();

    mm.add(MOTION_OK_QUERY, () => {
      const badge = section.querySelector('[data-hero-badge]');
      const lines = section.querySelectorAll('[data-hero-line]');
      const items = section.querySelectorAll('[data-hero-item]');
      const mapEl = mapWrapRef.current;

      const tl = gsap.timeline({ defaults: { ease: EASE_OUT_EXPO } });
      if (badge) {
        tl.from(badge, { y: 14, opacity: 0, duration: 0.6, ease: EASE_OUT_SMOOTH, clearProps: 'transform,opacity' }, 0.05);
      }
      tl.from(lines, { yPercent: 112, opacity: 0, duration: 0.9, stagger: 0.1, clearProps: 'transform,opacity' }, 0.12)
        .from(items, { y: 20, opacity: 0, duration: 0.7, stagger: 0.09, ease: EASE_OUT_SMOOTH, clearProps: 'transform,opacity' }, 0.34);

      if (mapEl) {
        tl.from(mapEl, { scale: 0.95, y: 28, opacity: 0, duration: 0.95, clearProps: 'transform,opacity' }, 0.22);
      }

      if (cueRef.current) {
        tl.from(cueRef.current, { opacity: 0, y: 10, duration: 0.6, clearProps: 'transform,opacity' }, 0.75);
      }

      // Soft ambient parallax for decorative grid & radial glows
      if (gridRef.current) {
        gsap.to(gridRef.current, {
          yPercent: 18,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
      if (glowLeftRef.current) {
        gsap.to(glowLeftRef.current, {
          y: -90,
          x: -24,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.6,
          },
        });
      }
      if (glowRightRef.current) {
        gsap.to(glowRightRef.current, {
          y: 110,
          x: 20,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.6,
          },
        });
      }

      if (cueRef.current) {
        gsap.to(cueRef.current, {
          opacity: 0,
          y: -12,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: '20% top',
            scrub: true,
          },
        });
      }
    });

    // Desktop-only scroll depth separation between editorial copy and interactive map
    mm.add(DESKTOP_MOTION_QUERY, () => {
      if (copyRef.current) {
        gsap.to(copyRef.current, {
          y: -58,
          opacity: 0.3,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
      if (mapWrapRef.current) {
        gsap.to(mapWrapRef.current, {
          y: 44,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="home"
      aria-labelledby="home-title"
      className="relative overflow-x-clip bg-white"
    >
      {/* Parallax atmospheric depth layers */}
      <div
        ref={gridRef}
        aria-hidden
        className="bg-grid-faint parallax-layer pointer-events-none absolute inset-0 mask-[linear-gradient(to_bottom,black_30%,transparent_96%)]"
      />
      <div
        ref={glowLeftRef}
        aria-hidden
        className="parallax-layer pointer-events-none absolute -top-28 -left-32 h-[420px] w-[420px] rounded-full bg-radial from-[#e5dcfe]/75 via-[#f3efff]/35 to-transparent blur-2xl"
      />
      <div
        ref={glowRightRef}
        aria-hidden
        className="parallax-layer pointer-events-none absolute right-[-120px] bottom-8 h-[460px] w-[460px] rounded-full bg-radial from-[#dfd3fd]/60 via-[#f2edff]/30 to-transparent blur-3xl"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 pt-28 pb-16 sm:px-8 lg:min-h-dvh lg:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)] lg:gap-10 lg:pt-24 lg:pb-20">
        <div ref={copyRef} className="parallax-layer">
          <p
            data-hero-badge
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-line bg-white/90 px-4 py-1.5 text-xs font-semibold tracking-[0.06em] text-[#5b4790] shadow-[0_2px_10px_-4px_rgb(124_101_181_/_0.2)] backdrop-blur-sm"
          >
            <span aria-hidden className="status-dot size-2 rounded-full bg-deep" />
            Open to Software &amp; AI Roles · Chennai
          </p>

          <h1
            id="home-title"
            className="text-[clamp(2.9rem,6.2vw,4.75rem)] leading-[1.03] font-semibold tracking-[-0.02em]"
          >
            <span className="line-mask">
              <span data-hero-line>Hi, I&apos;m</span>
            </span>
            <br />
            <span className="line-mask">
              <span data-hero-line className="text-ink">
                Nandhana Priya&nbsp;S
              </span>
            </span>
          </h1>

          <p data-hero-item className="mt-6 text-lg font-medium text-deep">
            {profile.role}
          </p>
          <p data-hero-item className="mt-4 max-w-[46ch] text-lg">
            {profile.intro}
          </p>
          <div data-hero-item className="mt-9 flex flex-wrap items-center gap-3">
            <Button href="#projects">
              View Projects <ArrowDown size={18} aria-hidden />
            </Button>
            <Button href={profile.resume} download data-resume variant="secondary">
              <Download size={18} aria-hidden /> Download Resume
            </Button>
            <SocialLinks />
          </div>
        </div>

        <div ref={mapWrapRef} className="parallax-layer">
          <SkillMap />
        </div>
      </div>

      {/* Subtle scroll cue on desktop */}
      <div
        ref={cueRef}
        aria-hidden
        className="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1.5 text-[0.72rem] font-medium tracking-[0.14em] text-deep/80 uppercase lg:flex"
      >
        <span>Scroll</span>
        <ArrowDown size={14} className="scroll-cue-icon" />
      </div>
    </section>
  );
}
