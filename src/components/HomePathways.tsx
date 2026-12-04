import { ArrowDown, ArrowUpRight, Briefcase, Cpu, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

const pathways = [
  { label: 'Talent development', href: '#professionals', icon: Users },
  { label: 'Business consulting', href: '#consulting-expertise', icon: Briefcase },
  { label: 'Technology transformation', href: '/services/digital-transformation', icon: Cpu },
];

export default function HomePathways() {
  return (
    <nav aria-label="Explore Tech Ascend’s capabilities" className="bg-[#211432] text-white">
      <ul className="mx-auto grid max-w-7xl px-6 sm:grid-cols-3 sm:px-10">
        {pathways.map(({ label, href, icon: Icon }) => {
          const Arrow = href.startsWith('#') ? ArrowDown : ArrowUpRight;
          const content = <><Icon className="h-5 w-5 shrink-0 text-lime-300" aria-hidden="true" /><span>{label}</span><Arrow className="ml-auto h-4 w-4 shrink-0 text-lime-300" aria-hidden="true" /></>;
          const className = 'flex min-h-14 items-center gap-3 border-b border-white/15 py-3 text-sm font-semibold hover:text-lime-300 focus-visible:outline-lime-300 sm:min-h-20 sm:border-b-0 sm:pr-4';
          return (
            <li key={href} className="last:[&_a]:border-b-0 sm:border-l sm:border-white/15 sm:pl-4 sm:first:border-l-0 sm:first:pl-0">
              {href.startsWith('#') ? <a href={href} className={className}>{content}</a> : <Link to={href} className={className}>{content}</Link>}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
