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

const featureSlug = 'ai-and-intelligent-automation';
const orderedServices = [
  ...services.filter(({ slug }) => slug === featureSlug),
  ...services.filter(({ slug }) => slug !== featureSlug),
];

export default function FeatureBand() {
  return (
    <section id="consulting-expertise" aria-labelledby="consulting-heading" className="bg-white text-[#20192b]">
      <div className="mx-auto max-w-7xl px-6 py-14 sm:px-10 sm:py-20">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-2 border-b border-purple-200 pb-5">
          <SectionHeading id="consulting-heading">Consulting expertise</SectionHeading>
          <HomeAction to="/services" tone="text">Explore consulting services</HomeAction>
        </div>
        <nav aria-label="Consulting capabilities" className="mt-6">
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[minmax(18rem,1fr)_1fr_1fr]">
            {orderedServices.map(({ slug, name, image }) => {
              const featured = slug === featureSlug;
              return (
                <li key={slug} className={featured ? 'sm:col-span-2 lg:col-span-1 lg:row-span-3' : 'sm:last:col-span-2'}>
                  <Link
                    to={servicePath(slug)}
                    className={`group relative flex h-full flex-col justify-between gap-2 overflow-hidden border p-5 focus-visible:z-10 sm:p-6 ${featured ? 'min-h-60 border-[#25163c] bg-[#25163c] text-white xl:min-h-96' : 'border-purple-200 bg-[#faf9f6] hover:border-purple-500 hover:bg-purple-50'}`}
                  >
                    {featured && (
                      <>
                        <img src={image} alt="" width={1200} height={675} loading="lazy" className="absolute inset-0 h-full w-full object-cover object-[45%_center] opacity-45 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-105" />
                        <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#130d1e] from-10% to-transparent" />
                      </>
                    )}
                    <div className={featured ? 'relative mt-auto' : 'relative'}>
                      <h3 className={`font-bold leading-tight tracking-tight ${featured ? 'max-w-xs text-2xl text-lime-300 sm:text-3xl' : 'text-lg group-hover:text-purple-800'}`}>{name}</h3>
                      <p className={`mt-2 text-sm leading-relaxed ${featured ? 'text-white' : 'text-slate-700'}`}>{scopeByService[slug]}</p>
                    </div>
                    <ArrowUpRight className={`relative h-5 w-5 shrink-0 self-end motion-safe:transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5 ${featured ? 'text-lime-300' : 'text-purple-800'}`} aria-hidden="true" />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </section>
  );
}
