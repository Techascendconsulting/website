import { Briefcase, BarChart3, Coins, Gauge, Settings, Users } from 'lucide-react';
import { businesses } from '../content/homepage';
import { SectionHeading } from './HomepageEditorial';

const outcomes = [
  { label: 'Access to skilled talent', icon: Users },
  { label: 'Lower permanent staffing costs', icon: Coins },
  { label: 'Increased project delivery capacity', icon: Briefcase },
  { label: 'Improved operational efficiency', icon: Settings },
  { label: 'Support for business growth', icon: BarChart3 },
  { label: 'Greater value from technology investments', icon: Gauge },
];

export default function BusinessOutcomes() {
  return (
    <section aria-labelledby="business-outcomes" className="bg-[#eee8f7] px-6 py-14 sm:py-20">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[2fr_3fr] lg:gap-16">
        <div>
          <SectionHeading id="business-outcomes">Business outcomes</SectionHeading>
          <p className="mt-4 max-w-md text-lg leading-relaxed">{businesses.paragraphs[businesses.paragraphs.length - 1]}</p>
        </div>
        <ul className="grid gap-x-8 sm:grid-cols-2">
          {outcomes.map(({ label, icon: Icon }) => (
            <li key={label} className="flex items-center gap-3 border-t border-purple-300 py-4 font-semibold">
              <Icon className="h-5 w-5 shrink-0 text-purple-800" aria-hidden="true" />{label}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
