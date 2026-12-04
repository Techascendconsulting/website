import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { EditorialAction, EditorialBody, EditorialHero, EditorialLinks } from '../components/Editorial';
import { Breadcrumbs, InteriorEndcap, InteriorSection, TextLink } from '../components/InteriorEditorial';
import EditorialTabs from '../components/EditorialTabs';
import { editorial } from '../content/editorial';
import { consultingDetails, type ConsultingDetail } from '../content/consulting';
import { industryLink, industries } from '../content/industries';
import { servicePath, services } from '../content/services';
import { creativeAssets } from '../content/creativeAssets';
import ServiceVisual from '../components/ServiceVisual';

const consulting = { label: 'Business & Technology Consulting', to: '/services' };

export function Consulting() {
  const content = editorial.consulting;
  return (
    <main className="pt-20">
      <Breadcrumbs current={consulting.label} />
      <EditorialHero title={consulting.label} image={creativeAssets.operations}>
        <p className="mt-4 text-xl font-semibold text-lime-300">Strengthen delivery capacity and make technology work for the business.</p>
        <p className="mt-4 max-w-2xl leading-relaxed text-slate-200">{content?.introduction ?? 'The starting point may be a service that is slowing down, a platform that no longer fits or a team that needs specialist capability. We help clarify the decision, shape the work and support delivery.'}</p>
        <EditorialAction to="/contact">Discuss your business requirements</EditorialAction>
      </EditorialHero>
      <InteriorSection title="Choose the support that fits your challenge" id="service-directory">
        <ul className="mt-6 divide-y divide-purple-200 border-y border-purple-200">
          {services.map(({ slug, name }) => (
            <li key={slug}>
              <Link to={servicePath(slug)} className="group grid items-center gap-2 py-5 hover:text-purple-800 sm:grid-cols-[2fr_3fr_auto] sm:gap-6">
                <span className="flex items-start justify-between gap-3 text-xl font-bold">{name}<ArrowUpRight aria-hidden="true" className="h-5 w-5 shrink-0 text-purple-800 sm:hidden" /></span>
                <span className="leading-relaxed text-slate-700">{consultingDetails[slug].introduction}</span>
                <ArrowUpRight aria-hidden="true" className="hidden h-5 w-5 text-purple-800 sm:block" />
              </Link>
            </li>
          ))}
        </ul>
      </InteriorSection>
      <InteriorSection title="Bring the right capabilities together" id="combined-support" variant="lilac">
        <p className="mt-4 max-w-3xl text-lg leading-relaxed">A new system may also need clearer requirements, a simpler process and a team ready to take ownership. A process problem may call for better hand-offs before it calls for technology. Start with the business outcome and agree which disciplines are needed for the work.</p>
        <div className="mt-5"><TextLink to="/industries">See illustrative industry applications</TextLink></div>
      </InteriorSection>
      <EditorialBody content={content} />
      <InteriorEndcap title="What would you like to change?" to="/contact" label="Make a business enquiry" />
    </main>
  );
}

function EngagementApproach({ approach, vertical }: { approach: ConsultingDetail['approach']; vertical: boolean }) {
  return (
    <ol className={`mt-6 grid gap-5 ${vertical ? '' : 'md:grid-cols-3'}`}>
      {approach.map(({ title, detail }, index) => (
        <li key={title} className={`border-t border-purple-300 pt-4 ${vertical ? 'grid grid-cols-[auto_minmax(0,1fr)] gap-x-4' : ''}`}>
          <span className="mb-2 inline-block font-bold text-purple-800 tabular-nums">{String(index + 1).padStart(2, '0')}.</span>
          <div><h3 className="text-xl font-bold">{title}</h3><p className="mt-2 leading-relaxed text-slate-700">{detail}</p></div>
        </li>
      ))}
    </ol>
  );
}

function ServiceOutput({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h3 className="text-xl font-bold">{title}</h3>
      <ul className="mt-4 divide-y divide-purple-200 border-y border-purple-200">
        {items.map((item) => <li key={item} className="py-3 leading-relaxed text-slate-700">{item}</li>)}
      </ul>
    </div>
  );
}

export function ConsultingService() {
  const { serviceSlug } = useParams();
  const service = services.find(({ slug }) => slug === serviceSlug);
  if (!service) return <Navigate to="/services" replace />;

  const { name, slug, layout, related } = service;
  const image = slug === 'business-analysis' ? creativeAssets.analyst
    : slug === 'digital-transformation' || slug === 'ai-and-intelligent-automation' ? creativeAssets.lead
    : creativeAssets.operations;
  const detail = consultingDetails[slug];
  const contextualEnquiry = `/contact?service=${slug}`;
  const relatedLinks = services.filter((item) => related.includes(item.slug)).map((item) => ({
    label: item.name,
    to: servicePath(item.slug),
  }));

  return (
    <main className="pt-20" data-practice={slug}>
      <Breadcrumbs current={name} parents={[consulting]} />
      <EditorialHero title={name} layout={layout} image={image}>
        <p className={`mt-4 max-w-3xl text-xl font-semibold sm:text-2xl ${layout === 'editorial' ? 'text-purple-800' : 'text-lime-300'}`}>{detail.headline}</p>
        <p className="mt-3 max-w-2xl leading-relaxed">{detail.introduction}</p>
        <EditorialAction to={contextualEnquiry}>Make a business enquiry</EditorialAction>
      </EditorialHero>

      <InteriorSection title="The business context" id="service-context">
        <div className="service-context">
          <p className="max-w-3xl text-lg leading-relaxed text-slate-700">{detail.context}</p>
          <ServiceVisual key={slug} slug={slug} />
        </div>
      </InteriorSection>

      <InteriorSection title="Where organisations get stuck" id="service-challenges" variant={layout === 'feature' ? 'dark' : 'lilac'}>
        <div className={`mt-6 grid gap-5 ${layout === 'feature' ? 'lg:grid-cols-3' : ''}`}>
          {detail.challenges.map(({ title, impact, response }) => (
            <article key={title} className={`border-t py-4 ${layout === 'feature' ? 'border-purple-300/40' : 'border-purple-300 md:grid md:grid-cols-[1fr_2fr] md:gap-6'}`}>
              <h3 className="text-xl font-bold leading-tight">{title}</h3>
              <div className={`mt-3 space-y-3 leading-relaxed ${layout === 'feature' ? '' : 'md:mt-0'}`}>
                <p>{impact}</p>
                <p><strong>How we can help:</strong> {response}</p>
              </div>
            </article>
          ))}
        </div>
      </InteriorSection>

      <InteriorSection title="Capabilities and approach" id="service-approach">
        <div className={layout === 'split' ? 'grid gap-8 lg:grid-cols-[2fr_3fr] lg:gap-12' : ''}>
          <ul className={`mt-6 list-disc space-y-2 pl-5 text-slate-700 marker:text-purple-700 ${layout === 'split' ? '' : 'sm:grid sm:grid-cols-2 sm:gap-x-10 sm:gap-y-2 sm:space-y-0'}`}>
            {detail.capabilities.map((capability) => <li key={capability}>{capability}</li>)}
          </ul>
          <EngagementApproach approach={detail.approach} vertical={layout === 'split'} />
        </div>
      </InteriorSection>

      <InteriorSection title="What the work can produce" id="service-outputs" variant="lilac">
        <div className="mt-6 grid gap-8 md:grid-cols-2">
          <ServiceOutput title="Potential deliverables" items={detail.deliverables} />
          <ServiceOutput title="Potential business outcomes" items={detail.outcomes} />
        </div>
      </InteriorSection>

      <InteriorSection title="Illustrative industry applications" id="service-examples">
        <p className="mb-6 mt-3 max-w-2xl text-slate-700">These scenarios show how the service can be applied. They are examples, not client case studies.</p>
        <EditorialTabs labelledBy="service-examples" items={detail.examples.map((example) => ({
          label: industries.find(({ id }) => id === example.industry)?.name ?? example.industry,
          content: (
            <article className="border-l-4 border-purple-600 bg-white p-5 sm:p-7">
              <h3 className="text-xl font-bold">{example.title}</h3>
              <p className="mt-3 leading-relaxed text-slate-700">{example.detail}</p>
              <div className="mt-4"><TextLink to={industryLink(example.industry)}>Explore this industry</TextLink></div>
            </article>
          ),
        }))} />
      </InteriorSection>
      <EditorialLinks heading="Related consulting services" links={relatedLinks} />
      <InteriorEndcap title={`Discuss your ${name.toLowerCase()} needs`} to={contextualEnquiry} label="Make a business enquiry" />
    </main>
  );
}
