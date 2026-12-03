import workshopImage from '../assets/workplace/process-workshop.webp';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const capabilities = [
  { id: 'business-analysis', title: 'Business analysis', description: 'Understand the problem, involve stakeholders and turn their needs into clear requirements.' },
  { id: 'digital-transformation', title: 'Digital transformation', description: 'Understand what needs to improve and define how technology could support better services and ways of working.' },
  { id: 'process-improvement', title: 'Process improvement', description: 'Map how work happens today, identify delays and manual effort, and help teams assess practical improvements.' },
  { id: 'product-and-project-delivery', title: 'Product and project delivery', description: 'Clarify scope, agree priorities and support teams with discovery, delivery coordination and business readiness.' },
];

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
            <dl className="mt-5 divide-y divide-white/15">
              {capabilities.map(({ id, title, description }) => (
                <div key={id} id={id} className="py-4">
                  <dt className="font-semibold text-lime-300">{title}</dt>
                  <dd className="mt-1 text-slate-300">{description}</dd>
                </div>
              ))}
            </dl>
            <Link to="/contact" className="mt-5 inline-flex items-center gap-2 rounded-xl border border-lime-400 px-5 py-3 font-semibold text-lime-300 hover:bg-lime-400 hover:text-slate-950">
              Make a business enquiry <ArrowRight aria-hidden="true" className="w-4 h-4" />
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
