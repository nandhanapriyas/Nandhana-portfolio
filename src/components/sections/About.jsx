import { useEffect, useRef } from 'react';
import { GraduationCap, MapPin } from 'lucide-react';
import { profile } from '../../data/portfolio.js';
import { DESKTOP_MOTION_QUERY, EASE_OUT_EXPO, EASE_OUT_SMOOTH, MOTION_OK_QUERY, gsap } from '../../lib/gsap.js';

export default function About() {
  const sectionRef = useRef(null);
  const portraitWrapRef = useRef(null);
  const portraitImgRef = useRef(null);
  const frameRingRef = useRef(null);
  const dotBgRef = useRef(null);
  const textColRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    const mm = gsap.matchMedia();

    mm.add(MOTION_OK_QUERY, () => {
      // Reveal copy column with masked display headline
      const textCol = textColRef.current;
      if (textCol) {
        const eyebrow = textCol.querySelector('[data-about-eyebrow]');
        const titleLine = textCol.querySelector('[data-about-title]');
        const rule = textCol.querySelector('[data-about-rule]');
        const items = textCol.querySelectorAll('[data-about-item]');

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top 78%',
            once: true,
          },
        });
        tl.from(eyebrow, { y: 12, opacity: 0, duration: 0.55, ease: EASE_OUT_SMOOTH, clearProps: 'transform,opacity' }, 0)
          .from(titleLine, { yPercent: 105, opacity: 0, duration: 0.85, ease: EASE_OUT_EXPO, clearProps: 'transform,opacity' }, 0.05)
          .from(rule, { scaleX: 0, duration: 0.7, ease: EASE_OUT_EXPO, clearProps: 'transform' }, 0.14)
          .from(items, { y: 20, opacity: 0, duration: 0.75, stagger: 0.09, ease: EASE_OUT_SMOOTH, clearProps: 'transform,opacity' }, 0.18);
      }

      if (portraitWrapRef.current) {
        gsap.from(portraitWrapRef.current, {
          y: 36,
          opacity: 0,
          duration: 0.95,
          ease: EASE_OUT_EXPO,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: portraitWrapRef.current,
            start: 'top 84%',
            once: true,
          },
        });
      }

      // Inner image parallax inside arched mask
      if (portraitImgRef.current && portraitWrapRef.current) {
        gsap.fromTo(
          portraitImgRef.current,
          { yPercent: -6, scale: 1.1 },
          {
            yPercent: 6,
            scale: 1.1,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.5,
            },
          },
        );
      }

      if (dotBgRef.current) {
        gsap.fromTo(
          dotBgRef.current,
          { yPercent: -12 },
          {
            yPercent: 12,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          },
        );
      }
    });

    mm.add(DESKTOP_MOTION_QUERY, () => {
      if (frameRingRef.current) {
        gsap.fromTo(
          frameRingRef.current,
          { y: -24 },
          {
            y: 32,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.7,
            },
          },
        );
      }
    });

    return () => mm.revert();
  }, []);

  return (
    <section ref={sectionRef} id="about" aria-labelledby="about-title" className="relative overflow-x-clip bg-mist">
      <div
        ref={dotBgRef}
        aria-hidden
        className="bg-dot-matrix parallax-layer pointer-events-none absolute inset-y-[-10%] left-0 w-[44%] opacity-55 mask-[radial-gradient(ellipse_at_left,black_20%,transparent_75%)]"
      />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 sm:px-8 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-20 lg:py-28">
        {/* Arched portrait with inner parallax and floating architectural ring */}
        <div className="relative mx-auto w-full max-w-[300px] md:max-w-[400px]">
          <div
            ref={frameRingRef}
            aria-hidden
            className="parallax-layer pointer-events-none absolute -top-4 -right-4 -bottom-4 -left-4 hidden rounded-t-[216px] rounded-b-[2.5rem] border border-lavender/35 md:block"
          />
          <div
            ref={portraitWrapRef}
            className="relative overflow-hidden rounded-t-[200px] rounded-b-[2rem] border border-white/80 bg-linear-to-b from-[#cbbbf8] to-[#ece6fe] pt-8 shadow-lift"
          >
            <img
              ref={portraitImgRef}
              src={profile.portrait}
              alt="Nandhana Priya S"
              width="880"
              height="1100"
              className="parallax-layer block h-auto w-full origin-bottom"
            />
          </div>
        </div>

        <div ref={textColRef} className="max-w-[62ch]">
          <p
            data-about-eyebrow
            className="mb-3 inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.18em] text-deep uppercase"
          >
            <span className="tabular-nums">01</span>
            <span aria-hidden className="h-px w-6 bg-lavender" />
            <span>About</span>
          </p>
          <h2 id="about-title" className="text-4xl font-semibold tracking-[-0.015em] sm:text-5xl">
            <span className="line-mask">
              <span data-about-title>About me</span>
            </span>
          </h2>
          <div data-about-rule aria-hidden className="mt-4 h-px w-16 origin-left bg-lavender" />
          <p data-about-item className="mt-6 font-display text-2xl leading-snug text-ink lg:text-[1.8rem]">
            I&apos;m a B.Tech Computer Science and Engineering student interested in software engineering,
            full-stack development and applied AI.
          </p>
          <p data-about-item className="mt-6 text-lg">
            I&apos;ve developed AI-powered applications using Python, React, FastAPI, Retrieval-Augmented
            Generation and vector databases, with hands-on work in semantic search and API integration.
          </p>
          <p data-about-item className="mt-4 text-lg">
            I&apos;m passionate about building practical applications that solve real-world problems:
            helping someone find the right book, understand their legal rights or manage their money.
          </p>
          <ul data-about-item className="mt-7 flex flex-wrap gap-x-8 gap-y-3 text-ink">
            <li className="flex gap-3">
              <GraduationCap className="mt-0.5 shrink-0 text-deep" size={22} aria-hidden />
              B.Tech Computer Science and Engineering
            </li>
            <li className="flex gap-3">
              <MapPin className="mt-0.5 shrink-0 text-deep" size={22} aria-hidden />
              {profile.location}
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
