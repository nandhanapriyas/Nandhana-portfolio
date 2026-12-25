import { Mail, MapPin } from 'lucide-react';
import { profile } from '../../data/portfolio.js';
import { GitHubIcon, LinkedInIcon } from '../ui/BrandIcons.jsx';
import Reveal from '../ui/Reveal.jsx';
import ContactForm from './ContactForm.jsx';

const strip = (url) => url.replace('https://', '');
const details = [
  { label: 'Email', value: profile.email, href: `mailto:${profile.email}`, Icon: Mail },
  { label: 'Location', value: profile.location, Icon: MapPin },
  { label: 'GitHub', value: strip(profile.github), href: profile.github, Icon: GitHubIcon },
  { label: 'LinkedIn', value: strip(profile.linkedin), href: profile.linkedin, Icon: LinkedInIcon },
];

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-linear-to-b from-white to-[#ede8fe]">
      <Reveal className="mx-auto grid max-w-6xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:gap-16 lg:py-28">
        <div>
          <h2 id="contact-title" className="text-4xl font-semibold sm:text-5xl">Get in touch</h2>
          <p className="mt-4 max-w-[42ch] text-lg">I'm looking for software engineering and AI internships and fresher roles. Send a message or reach me here.</p>
          <dl className="mt-9 space-y-6">
            {details.map(({ label, value, href, Icon }) => (
              <div key={label} className="flex gap-4">
                <span aria-hidden className="grid size-11 shrink-0 place-items-center rounded-full bg-[#ede8fe] text-deep"><Icon size={20} /></span>
                <div className="min-w-0">
                  <dt className="text-sm">{label}</dt>
                  <dd className="font-medium break-words text-ink">
                    {href ? (
                      <a href={href} className="underline-offset-4 hover:text-deep hover:underline" {...(href.startsWith('http') && { target: '_blank', rel: 'noreferrer' })}>{value}</a>
                    ) : value}
                  </dd>
                </div>
              </div>
            ))}
          </dl>
        </div>
        <ContactForm />
      </Reveal>
    </section>
  );
}
