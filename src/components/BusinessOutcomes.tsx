import { Briefcase, Gauge, Users } from 'lucide-react';
import { SectionHeading } from './HomepageEditorial';

const outcomes = [
  { label: 'Add specialist capacity for a project', supporting: 'Bring in expertise where your team needs it', icon: Users },
  { label: 'Reduce time spent on repetitive work', supporting: 'Free up staff time for customers and complex work', icon: Briefcase },
  { label: 'Make better-informed technology investment decisions', supporting: 'Compare options against business needs, costs and delivery risks', icon: Gauge },
];

export default function BusinessOutcomes() {
  return (
    <section aria-labelledby="business-outcomes" className="bg-[#F3F6FA]">
      <div className="mx-auto max-w-7xl px-6 py-14 sm:px-10 sm:py-20">
        <div className="grid gap-5 lg:grid-cols-2 lg:items-end lg:gap-10">
          <SectionHeading id="business-outcomes">Business outcomes</SectionHeading>
          <p className="max-w-xl leading-relaxed text-slate-700">Depending on your priorities, we can help you strengthen your team, make day-to-day work more efficient and decide where technology can support growth.</p>
        </div>
        <ul className="mt-8 grid gap-x-8 sm:mt-10 md:grid-cols-3">
          {outcomes.map(({ label, supporting, icon: Icon }) => (
            <li key={label} className="grid grid-cols-[auto_1fr] items-start gap-4 border-t border-ice py-5">
              <Icon className="mt-1 h-6 w-6 shrink-0 text-cobalt" aria-hidden="true" />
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
