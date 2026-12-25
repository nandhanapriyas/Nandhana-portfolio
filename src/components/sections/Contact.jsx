import { useEffect, useRef } from 'react';
import { Mail, MapPin } from 'lucide-react';
import { profile } from '../../data/portfolio.js';
import { EASE_OUT_EXPO, EASE_OUT_SMOOTH, MOTION_OK_QUERY, gsap } from '../../lib/gsap.js';
import { GitHubIcon, LinkedInIcon } from '../ui/BrandIcons.jsx';
import ContactForm from './ContactForm.jsx';

const strip = (url) => url.replace('https://', '');
const details = [
  { label: 'Email', value: profile.email, href: `mailto:${profile.email}`, Icon: Mail },
  { label: 'Location', value: profile.location, Icon: MapPin },
  { label: 'GitHub', value: strip(profile.github), href: profile.github, Icon: GitHubIcon },
  { label: 'LinkedIn', value: strip(profile.linkedin), href: profile.linkedin, Icon: LinkedInIcon },
];

export default function Contact() {
  const sectionRef = useRef(null);
  const orbRef = useRef(null);
  const infoRef = useRef(null);
  const formWrapRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    const mm = gsap.matchMedia();

    mm.add(MOTION_OK_QUERY, () => {
      if (infoRef.current) {
        const eyebrow = infoRef.current.querySelector('[data-contact-eyebrow]');
        const titleLine = infoRef.current.querySelector('[data-contact-title]');
        const rule = infoRef.current.querySelector('[data-contact-rule]');
        const items = infoRef.current.querySelectorAll('[data-contact-item]');

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            once: true,
          },
        });
        tl.from(eyebrow, { y: 12, opacity: 0, duration: 0.55, ease: EASE_OUT_SMOOTH, clearProps: 'transform,opacity' }, 0)
          .from(titleLine, { yPercent: 105, opacity: 0, duration: 0.85, ease: EASE_OUT_EXPO, clearProps: 'transform,opacity' }, 0.05)
          .from(rule, { scaleX: 0, duration: 0.7, ease: EASE_OUT_EXPO, clearProps: 'transform' }, 0.14)
          .from(items, { y: 18, opacity: 0, duration: 0.7, stagger: 0.07, ease: EASE_OUT_SMOOTH, clearProps: 'transform,opacity' }, 0.18);
      }

      if (formWrapRef.current) {
        gsap.from(formWrapRef.current, {
          y: 36,
          opacity: 0,
          duration: 0.9,
          ease: EASE_OUT_EXPO,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: formWrapRef.current,
            start: 'top 85%',
            once: true,
          },
        });
      }

      if (orbRef.current) {
        gsap.fromTo(
          orbRef.current,
          { yPercent: -18 },
          {
            yPercent: 14,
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
    <section
      ref={sectionRef}
      id="contact"
      aria-labelledby="contact-title"
      className="relative overflow-x-clip bg-linear-to-b from-white via-[#f7f4ff] to-[#ede8fe]"
    >
      <div
        ref={orbRef}
        aria-hidden
        className="parallax-layer pointer-events-none absolute -top-24 right-[-100px] h-[460px] w-[460px] rounded-full bg-radial from-[#dcd0fd]/70 via-[#efeaff]/30 to-transparent blur-3xl"
      />
      <div className="relative mx-auto grid max-w-6xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:gap-16 lg:py-28">
        <div ref={infoRef}>
          <p
            data-contact-eyebrow
            className="mb-3 inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.18em] text-deep uppercase"
          >
            <span className="tabular-nums">08</span>
            <span aria-hidden className="h-px w-6 bg-lavender" />
            <span>Contact</span>
          </p>
          <h2 id="contact-title" className="text-4xl font-semibold tracking-[-0.015em] sm:text-5xl">
            <span className="line-mask">
              <span data-contact-title>Get in touch</span>
            </span>
          </h2>
          <div data-contact-rule aria-hidden className="mt-4 h-px w-16 origin-left bg-lavender" />
          <p data-contact-item className="mt-5 max-w-[42ch] text-lg">
            I&apos;m looking for software engineering and AI internships and fresher roles. Send a message or reach me here.
          </p>
          <dl className="mt-9 space-y-6">
            {details.map(({ label, value, href, Icon }) => (
              <div key={label} data-contact-item className="flex gap-4">
                <span aria-hidden className="grid size-11 shrink-0 place-items-center rounded-full bg-[#ede8fe] text-deep">
                  <Icon size={20} />
                </span>
                <div className="min-w-0">
                  <dt className="text-sm">{label}</dt>
                  <dd className="font-medium break-words text-ink">
                    {href ? (
                      <a
                        href={href}
                        className="underline-offset-4 hover:text-deep hover:underline"
                        {...(href.startsWith('http') && { target: '_blank', rel: 'noreferrer' })}
                      >
                        {value}
                      </a>
                    ) : (
                      value
                    )}
                  </dd>
                </div>
              </div>
            ))}
          </dl>
        </div>
        <div ref={formWrapRef}>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
