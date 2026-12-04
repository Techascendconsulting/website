import workshopImage from '../assets/workplace/process-workshop.webp';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { servicePath, services } from '../content/services';
import { HomeAction, SectionHeading } from './HomepageEditorial';

const scopeByService: Record<string, string> = {
  'business-analysis': 'Business problems, stakeholder needs and requirements',
  'business-transformation': 'Operating models, organisational change and adoption',
  'business-process-improvement': 'Manual work, hand-offs and operational performance',
  'digital-transformation': 'Technology change, systems implementation and integration',
  'ai-and-intelligent-automation': 'Automation opportunities and business suitability for AI',
  'product-and-delivery-consulting': 'Product discovery, prioritisation and project delivery',
};

export default function FeatureBand() {
  return (
    <section id="consulting-expertise" aria-labelledby="consulting-heading" className="bg-[#130d1e] text-white">
      <div className="mx-auto grid max-w-7xl gap-9 px-6 py-16 sm:py-24 lg:grid-cols-[2fr_3fr] lg:gap-14">
        <div>
          <SectionHeading id="consulting-heading">Consulting expertise</SectionHeading>
          <img src={workshopImage} alt="Colleagues reviewing a process map together" width={1200} height={675} loading="lazy" className="mt-6 aspect-[16/10] w-full object-cover" />
          <div className="mt-5"><HomeAction to="/services" tone="inverse">Explore consulting services</HomeAction></div>
        </div>
        <nav aria-label="Consulting capabilities">
          <ul className="divide-y divide-white/20 border-y border-white/20">
            {services.map(({ slug, name }) => (
              <li key={slug}>
                <Link to={servicePath(slug)} className="group flex items-center justify-between gap-4 py-4 hover:text-lime-300">
                  <span>
                    <span className="block text-lg font-semibold">{name}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-slate-300">{scopeByService[slug]}</span>
                  </span>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-lime-300 group-hover:text-white" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
