import { Briefcase, Gauge, Users } from 'lucide-react';
import { businesses } from '../content/homepage';
import { SectionHeading } from './HomepageEditorial';

const outcomes = [
  { label: 'Access to skilled talent', supporting: 'Lower permanent staffing costs', icon: Users },
  { label: 'Increased project delivery capacity', supporting: 'Improved operational efficiency', icon: Briefcase },
  { label: 'Greater value from technology investments', supporting: 'Support for business growth', icon: Gauge },
];

export default function BusinessOutcomes() {
  return (
    <section aria-labelledby="business-outcomes" className="bg-[#eee8f7]">
      <div className="mx-auto max-w-7xl px-6 py-14 sm:px-10 sm:py-20">
        <div className="grid gap-5 lg:grid-cols-2 lg:items-end lg:gap-10">
          <SectionHeading id="business-outcomes">Business outcomes</SectionHeading>
          <p className="max-w-xl leading-relaxed text-slate-700">{businesses.paragraphs[businesses.paragraphs.length - 1]}</p>
        </div>
        <ul className="mt-8 grid gap-x-8 sm:mt-10 md:grid-cols-3">
          {outcomes.map(({ label, supporting, icon: Icon }) => (
            <li key={label} className="grid grid-cols-[auto_1fr] items-start gap-4 border-t border-purple-300 py-5">
              <Icon className="mt-1 h-6 w-6 shrink-0 text-purple-800" aria-hidden="true" />
              <div>
                <h3 className="text-xl font-bold leading-tight tracking-tight">{label}</h3>
                <p className="mt-2 text-slate-700">{supporting}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
