import { profile } from '../../data/portfolio.js';
import { GitHubIcon, LinkedInIcon } from './BrandIcons.jsx';

const links = [
  { href: profile.github, label: 'GitHub', Icon: GitHubIcon },
  { href: profile.linkedin, label: 'LinkedIn', Icon: LinkedInIcon },
];

export default function SocialLinks() {
  return (
    <ul className="flex gap-3">
      {links.map(({ href, label, Icon }) => (
        <li key={label}>
          <a href={href} target="_blank" rel="noreferrer" aria-label={`${label} profile`} title={label}
            className="grid size-12 place-items-center rounded-full border border-line bg-white text-deep transition-colors hover:border-lavender hover:bg-mist">
            <Icon />
          </a>
        </li>
      ))}
    </ul>
  );
}
