import workshopImage from '../assets/workplace/process-workshop.webp';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { servicePath, services } from '../content/services';

export default function FeatureBand() {
  return (
    <section id="consulting-expertise" aria-labelledby="consulting-heading" className="relative w-full overflow-hidden bg-[#0B0F14]">
      <div aria-hidden="true" className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-[#CBEA00]/10 blur-3xl" />
      <div className="relative max-w-7xl mx-auto px-6 py-20 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16 items-center">
          <div>
            <h2 id="consulting-heading" className="text-white text-4xl md:text-5xl font-semibold tracking-tight">
              Consulting expertise
            </h2>
            <ul className="mt-5 divide-y divide-white/15">
              {services.map(({ slug, name }) => (
                <li key={slug} className="py-3">
                  <Link to={servicePath(slug)} className="font-semibold text-lime-300 underline-offset-4 hover:underline">{name}</Link>
                </li>
              ))}
            </ul>
            <Link to="/services" className="mt-5 inline-flex items-center gap-2 rounded-xl border border-lime-400 px-5 py-3 font-semibold text-lime-300 hover:bg-lime-400 hover:text-slate-950">
              Explore consulting services <ArrowRight aria-hidden="true" className="w-4 h-4" />
            </Link>
          </div>
          <img
            src={workshopImage}
            alt="Colleagues reviewing a process map together"
            className="w-full aspect-[4/3] rounded-2xl object-cover shadow-xl border border-white/10"
            width={1200}
            height={675}
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
