import { useEffect, useRef } from 'react';
import { EASE_OUT_EXPO, EASE_OUT_SMOOTH, MOTION_OK_QUERY, gsap } from '../../lib/gsap.js';

// Small interactive SVG illustrations of what each project does. They contain no invented data.
const text = { fontFamily: 'Inter Variable, sans-serif', fill: '#292536' };

function Athenaeum() {
  const svgRef = useRef(null);
  const books = [
    [44, 118, 34, '#CFC1F7'], [80, 142, 26, '#7C65B5'], [108, 126, 40, '#E3DAFD'], [150, 150, 30, '#A78BFA'],
    [262, 132, 36, '#E3DAFD'], [300, 148, 28, '#7C65B5'], [330, 120, 42, '#CFC1F7'], [374, 140, 28, '#A78BFA'], [404, 124, 34, '#E3DAFD'],
  ];

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return undefined;

    const mm = gsap.matchMedia();
    mm.add(MOTION_OK_QUERY, () => {
      const search = svg.querySelector('[data-search]');
      const shelfBooks = svg.querySelectorAll('[data-book]');
      const heroBook = svg.querySelector('[data-hero-book]');

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: svg,
          start: 'top 84%',
          once: true,
        },
      });
      tl.from(search, { y: -14, opacity: 0, duration: 0.65, ease: EASE_OUT_SMOOTH, clearProps: 'transform,opacity' }, 0)
        .from(
          shelfBooks,
          { y: 18, opacity: 0, duration: 0.6, stagger: { amount: 0.35, from: 'center' }, ease: EASE_OUT_SMOOTH, clearProps: 'transform,opacity' },
          0.12,
        );

      // Scrubbed retrieval lift on the matched book as the user scrolls past
      if (heroBook) {
        gsap.fromTo(
          heroBook,
          { y: 18 },
          {
            y: -14,
            ease: 'none',
            scrollTrigger: {
              trigger: svg,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.5,
            },
          },
        );
      }
    });

    return () => mm.revert();
  }, []);

  return (
    <svg ref={svgRef} viewBox="0 0 480 400" className="size-full" role="img" aria-label="Illustration: a search phrase picks one book out of a shelf">
      <g data-search>
        <rect x="70" y="42" width="340" height="52" rx="26" fill="#fff" stroke="#D6CBF3" />
        <circle cx="98" cy="66" r="7" fill="none" stroke="#7C65B5" strokeWidth="2.5" />
        <path d="m103 71 6 6" stroke="#7C65B5" strokeWidth="2.5" strokeLinecap="round" />
        <text x="122" y="73" fontSize="17" {...text}>a quiet mystery by the sea</text>
      </g>
      <path d="M220 94V150" stroke="#7C65B5" strokeWidth="2" strokeDasharray="3 6" strokeLinecap="round" />
      {books.map(([x, h, w, c]) => (
        <g key={x} data-book>
          <rect x={x} y={340 - h} width={w} height={h} rx="4" fill={c} />
          <path d={`M${x + 7} ${340 - h + 18}h${w - 14}M${x + 7} 322h${w - 14}`} stroke="#fff" strokeOpacity=".8" strokeWidth="2.5" />
        </g>
      ))}
      <g data-hero-book>
        <g className="transition-transform duration-500 group-hover:-translate-y-2.5">
          <rect x="190" y="158" width="62" height="166" rx="5" fill="#5B4790" />
          <path d="M200 180h42M200 302h42" stroke="#CFC1F7" strokeWidth="2.5" />
          <path d="M208 262v-26a13 13 0 0 1 26 0v26z" fill="#CFC1F7" />
        </g>
      </g>
      <rect x="28" y="340" width="424" height="9" rx="4.5" fill="#B9A6EC" />
    </svg>
  );
}

function RightsGuide() {
  const svgRef = useRef(null);
  const steps = ['Classify the issue', 'Analyze legal rights', 'Plan the action'];

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return undefined;

    const mm = gsap.matchMedia();
    mm.add(MOTION_OK_QUERY, () => {
      const stepEls = svg.querySelectorAll('[data-step]');
      const docEl = svg.querySelector('[data-doc]');

      gsap.from(stepEls, {
        x: -20,
        opacity: 0,
        duration: 0.65,
        stagger: 0.12,
        ease: EASE_OUT_SMOOTH,
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: svg,
          start: 'top 84%',
          once: true,
        },
      });

      if (docEl) {
        gsap.fromTo(
          docEl,
          { y: 16 },
          {
            y: -12,
            ease: 'none',
            scrollTrigger: {
              trigger: svg,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.5,
            },
          },
        );
      }
    });

    return () => mm.revert();
  }, []);

  return (
    <svg ref={svgRef} viewBox="0 0 480 260" className="size-full" role="img" aria-label="Illustration: classify the issue, analyze legal rights, plan the action, then export a complaint document">
      {steps.map((s, i) => (
        <g key={s} data-step>
          {i > 0 && <path d={`M60 ${i * 68 + 14}v20`} stroke="#A78BFA" strokeWidth="2" />}
          <rect x="32" y={34 + i * 68} width="214" height="48" rx="12" fill="#fff" stroke="#D6CBF3" />
          <circle cx="60" cy={58 + i * 68} r="9" fill={['#CFC1F7', '#A78BFA', '#7C65B5'][i]} />
          <text x="82" y={63.5 + i * 68} fontSize="16" {...text}>{s}</text>
        </g>
      ))}
      <path d="M246 126h46" stroke="#7C65B5" strokeWidth="2" strokeDasharray="3 6" strokeLinecap="round" />
      <g data-doc>
        <g className="transition-transform duration-500 group-hover:-translate-y-1.5">
          <path d="M304 34h92l40 40v144a8 8 0 0 1-8 8H304a8 8 0 0 1-8-8V42a8 8 0 0 1 8-8z" fill="#fff" stroke="#B9A6EC" />
          <path d="M396 34v32a8 8 0 0 0 8 8h32z" fill="#DDD2FD" />
          <path d="M316 92h100M316 110h100M316 128h70" stroke="#CFC1F7" strokeWidth="5" strokeLinecap="round" />
          <rect x="314" y="172" width="48" height="30" rx="8" fill="#7C65B5" />
          <text x="338" y="192" fontSize="14" fontWeight="600" textAnchor="middle" {...text} fill="#fff">PDF</text>
          <rect x="368" y="172" width="54" height="30" rx="8" fill="#DDD2FD" />
          <text x="395" y="192" fontSize="14" fontWeight="600" textAnchor="middle" {...text}>Word</text>
        </g>
      </g>
    </svg>
  );
}

function MoneyMate() {
  const svgRef = useRef(null);
  const bars = [[62, '#7C65B5'], [40, '#A78BFA'], [52, '#CFC1F7'], [26, '#A78BFA']];

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return undefined;

    const mm = gsap.matchMedia();
    mm.add(MOTION_OK_QUERY, () => {
      const bubble = svg.querySelector('[data-bubble]');
      const barEls = svg.querySelectorAll('[data-bar]');
      const trendLine = svg.querySelector('[data-trend]');
      const dot = svg.querySelector('[data-dot]');
      const chartsGroup = svg.querySelector('[data-charts]');

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: svg,
          start: 'top 84%',
          once: true,
        },
      });

      if (bubble) {
        tl.from(bubble, { y: -12, opacity: 0, duration: 0.6, ease: EASE_OUT_SMOOTH, clearProps: 'transform,opacity' }, 0);
      }
      if (barEls.length > 0) {
        tl.from(
          barEls,
          { scaleY: 0, transformOrigin: 'bottom center', duration: 0.65, stagger: 0.08, ease: EASE_OUT_EXPO, clearProps: 'transform' },
          0.18,
        );
      }
      if (trendLine) {
        const len = trendLine.getTotalLength();
        gsap.set(trendLine, { strokeDasharray: len, strokeDashoffset: len });
        tl.to(trendLine, { strokeDashoffset: 0, duration: 1, ease: EASE_OUT_SMOOTH }, 0.25);
      }
      if (dot) {
        tl.from(dot, { scale: 0, transformOrigin: 'center center', duration: 0.4, ease: 'back.out(2)', clearProps: 'transform' }, 1.1);
      }

      if (chartsGroup) {
        gsap.fromTo(
          chartsGroup,
          { y: 12 },
          {
            y: -10,
            ease: 'none',
            scrollTrigger: {
              trigger: svg,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.5,
            },
          },
        );
      }
    });

    return () => mm.revert();
  }, []);

  return (
    <svg ref={svgRef} viewBox="0 0 480 260" className="size-full" role="img" aria-label="Illustration: a question about spending asked in plain language, answered with a spending chart and an investment trend">
      <g data-bubble>
        <path d="M40 24h276a14 14 0 0 1 14 14v24a14 14 0 0 1-14 14H56l-16 14V76a14 14 0 0 1-12-14V38a14 14 0 0 1 12-14z" fill="#7C65B5" />
        <text x="48" y="56" fontSize="16" {...text} fill="#fff">Where did I spend the most?</text>
      </g>
      <g data-charts>
        <g className="transition-transform duration-500 group-hover:-translate-y-1.5">
          <rect x="68" y="104" width="180" height="128" rx="14" fill="#fff" stroke="#D6CBF3" />
          {bars.map(([h, c], i) => (
            <rect key={i} data-bar x={90 + i * 36} y={206 - h} width="24" height={h} rx="5" fill={c} />
          ))}
          <path d="M86 214h144" stroke="#D6CBF3" strokeWidth="2" strokeLinecap="round" />
          <rect x="264" y="104" width="188" height="128" rx="14" fill="#fff" stroke="#D6CBF3" />
          <path d="M282 196 318 178 350 186 388 152 434 136V214H282z" fill="#EDE8FE" />
          <path data-trend d="M282 196 318 178 350 186 388 152 434 136" fill="none" stroke="#7C65B5" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <circle data-dot cx="434" cy="136" r="5.5" fill="#7C65B5" />
        </g>
      </g>
    </svg>
  );
}

const art = { athenaeum: Athenaeum, rightsguide: RightsGuide, moneymate: MoneyMate };

export default function ProjectArt({ id }) {
  const Art = art[id];
  return <Art />;
}
