import { lazy, Suspense } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowDown, ArrowUpRight, Blocks, Bot, Boxes, ClipboardList, GitBranch, Workflow } from 'lucide-react';
import { EditorialAction, EditorialBody, EditorialHero, EditorialLinks } from '../components/Editorial';
import { Breadcrumbs, InteriorEndcap, InteriorSection, TextLink } from '../components/InteriorEditorial';
import { HomeAction } from '../components/HomepageEditorial';
import EditorialTabs from '../components/EditorialTabs';
import { editorial } from '../content/editorial';
import { consultingDetails, type ConsultingDetail } from '../content/consulting';
import { industryLink, industries } from '../content/industries';
import { servicePath, services } from '../content/services';
import { creativeAssets } from '../content/creativeAssets';
import ServiceVisual from '../components/ServiceVisual';
import consultingSession from '../assets/workplace/consulting-meeting.webp';
import processWorkshop from '../assets/workplace/process-workshop.webp';
import './consulting-overview.css';
import './business-transformation.css';
import DigitalTransformationOpening from '../components/DigitalTransformationOpening';
import AutomationDetails from '../components/AutomationDetails';
import BusinessAnalysisDetails from '../components/BusinessAnalysisDetails';
import ProcessImprovementDetails from '../components/ProcessImprovementDetails';
import ProductDeliveryDetails from '../components/ProductDeliveryDetails';
import DigitalTransformationDetails from '../components/DigitalTransformationDetails';
import ServiceStoryOpening from '../components/ServiceStoryOpening';
import { hasServiceStory } from '../content/serviceStories';
const TransformationStory = lazy(() => import('../components/TransformationStory'));

const consulting = { label: 'Business & Technology Consulting', to: '/services' };

const serviceIcons = {
  'business-analysis': ClipboardList,
  'business-transformation': GitBranch,
  'business-process-improvement': Workflow,
  'digital-transformation': Blocks,
  'ai-and-intelligent-automation': Bot,
  'product-and-delivery-consulting': Boxes,
};

import { volunteerProgrammePath } from '../content/volunteerProgramme';

export function Consulting() {
  const content = editorial.consulting;

  return (
    <main className="consulting-overview pt-20">
      <Breadcrumbs current={consulting.label} />
      <section className="consulting-opening" aria-labelledby="consulting-title">
        <div className="creative-wrap">
          <h1 id="consulting-title">Business &amp; Technology <em>Consulting</em></h1>
          <figure className="consulting-opening__image">
            <img src={consultingSession} alt="Colleagues discussing business requirements around a conference table"
              width={1200} height={675} fetchPriority="high" />
          </figure>
          <div className="consulting-opening__brief">
            <p className="consulting-opening__lead">Strengthen delivery capacity and make technology work for the business.</p>
            <div>
              <p>{content?.introduction ?? 'The starting point may be a service that is slowing down, a platform that no longer fits or a team that needs specialist capability. We help clarify the decision, shape the work and support delivery.'}</p>
              <div className="consulting-overview__actions">
                <a href="#service-directory">Explore consulting services <ArrowDown aria-hidden="true" size={17} /></a>
                <Link to="/contact?category=consulting">Discuss your business requirements <ArrowUpRight aria-hidden="true" size={17} /></Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="consulting-directory" id="service-directory" aria-labelledby="consulting-directory-title">
        <div className="creative-wrap">
          <h2 id="consulting-directory-title">Choose the support that fits your challenge</h2>
          <ul>
            {services.map(({ slug, name }) => {
              const Icon = serviceIcons[slug as keyof typeof serviceIcons];
              return (
                <li key={slug}>
                  <Link className="consulting-directory__link" to={servicePath(slug)}>
                    <Icon className="consulting-directory__icon" aria-hidden="true" />
                    <span className="consulting-directory__name">{name}</span>
                    <span className="consulting-directory__detail">{consultingDetails[slug].introduction}</span>
                    <ArrowUpRight className="consulting-directory__arrow" aria-hidden="true" size={21} />
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
      <section className="consulting-combined" id="combined-support" aria-labelledby="consulting-combined-title">
        <div className="creative-wrap">
          <div className="consulting-combined__body">
            <h2 id="consulting-combined-title">Bring the right capabilities together</h2>
            <p>A new system may also need clearer requirements, a simpler process and a team ready to take ownership. A process problem may call for better hand-offs before it calls for technology. Start with the business outcome and agree which disciplines are needed for the work.</p>
            <p>If a project stretches your existing team, we can help define the skills and capacity the work requires. That gives you a basis for assessing where to bring in specialist expertise without automatically increasing permanent headcount.</p>
            <Link to={volunteerProgrammePath}>Explore the Business Analysis Volunteer Programme <ArrowUpRight aria-hidden="true" size={17} /></Link>
            <Link to="/industries">See illustrative industry applications <ArrowUpRight aria-hidden="true" size={17} /></Link>
          </div>
          <img src={processWorkshop} alt="Colleagues reviewing a process map together" width={1200} height={675} loading="lazy" />
        </div>
      </section>
      <EditorialBody content={content} />
      <InteriorEndcap title="What would you like to change?" to="/contact?category=consulting" label="Make a business enquiry" />
    </main>
  );
}

function EngagementApproach({ approach, vertical }: { approach: ConsultingDetail['approach']; vertical: boolean }) {
  return (
    <ol className={`mt-6 grid gap-5 ${vertical ? '' : 'md:grid-cols-3'}`}>
      {approach.map(({ title, detail }, index) => (
        <li key={title} className={`border-t border-ice pt-4 ${vertical ? 'grid grid-cols-[auto_minmax(0,1fr)] gap-x-4' : ''}`}>
          <span className="mb-2 inline-block font-bold text-cobalt tabular-nums">{String(index + 1).padStart(2, '0')}.</span>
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
      <ul className="mt-4 divide-y divide-blue-edge border-y border-blue-edge">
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
  const transformation = slug === 'business-transformation';
  const digital = slug === 'digital-transformation';
  const story = hasServiceStory(slug);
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
    <main className={story ? 'pt-20 service-story-page' : 'pt-20'} data-practice={slug}>
      <Breadcrumbs current={name} parents={[consulting]} />
      {digital ? (
        <DigitalTransformationOpening detail={detail} enquiry={contextualEnquiry} />
      ) : story ? (
        <ServiceStoryOpening key={slug} slug={slug} name={name} detail={detail} enquiry={contextualEnquiry} />
      ) : (
        <>
          {transformation ? (
            <section className="bt-opening" aria-labelledby="bt-title">
              <div className="creative-wrap">
                <div className="bt-opening__copy">
                  <h1 id="bt-title">{name}</h1>
                  <p className="bt-opening__lead">{detail.headline}</p>
                  <p>{detail.introduction}</p>
                  <div className="bt-opening__actions">
                    <a href="#service-context">Explore the transition <ArrowDown size={18} aria-hidden="true" /></a>
                    <Link to={contextualEnquiry}>Make a business enquiry <ArrowUpRight size={18} aria-hidden="true" /></Link>
                  </div>
                </div>
                <figure className="bt-opening__visual">
                  <img src={service.image} alt="Colleagues discussing a business change in a meeting" width={1200} height={675} fetchPriority="high" />
                  <div className="bt-opening__signal" aria-hidden="true"><i /><i /><i /></div>
                </figure>
              </div>
            </section>
          ) : (
            <EditorialHero title={name} layout={layout} image={image}>
              <p className={`mt-4 max-w-3xl text-xl font-semibold sm:text-2xl ${layout === 'editorial' ? 'text-cobalt' : 'text-ice'}`}>{detail.headline}</p>
              <p className="mt-3 max-w-2xl leading-relaxed">{detail.introduction}</p>
              <EditorialAction to={contextualEnquiry}>Make a business enquiry</EditorialAction>
            </EditorialHero>
          )}

          {transformation ? (
            <section className="bt-transition" id="service-context" aria-labelledby="bt-transition-title">
              <div className="creative-wrap">
                <header><h2 id="bt-transition-title">The business context</h2><p>{detail.context}</p></header>
                <Suspense fallback={null}><TransformationStory approach={detail.approach} /></Suspense>
              </div>
            </section>
          ) : (
            <InteriorSection title="The business context" id="service-context">
              <div className="service-context">
                <p className="max-w-3xl text-lg leading-relaxed text-slate-700">{detail.context}</p>
                <ServiceVisual key={slug} slug={slug} />
              </div>
            </InteriorSection>
          )}
        </>
      )}

      {slug === 'business-analysis' ? <BusinessAnalysisDetails detail={detail} /> : slug === 'business-process-improvement' ? <ProcessImprovementDetails detail={detail} /> : digital ? <DigitalTransformationDetails detail={detail} enquiry={contextualEnquiry} /> : slug === 'product-and-delivery-consulting' ? <ProductDeliveryDetails detail={detail} /> : slug === 'ai-and-intelligent-automation' ? <AutomationDetails detail={detail} /> : (
        <>
          <InteriorSection title="Where organisations get stuck" id="service-challenges" variant={layout === 'feature' ? 'dark' : 'lilac'}>
            <div className={`mt-6 grid gap-5 ${layout === 'feature' ? 'lg:grid-cols-3' : ''}`}>
              {detail.challenges.map(({ title, impact, response }) => (
                <article key={title} className={`border-t py-4 ${layout === 'feature' ? 'border-ice/40' : 'border-ice md:grid md:grid-cols-[1fr_2fr] md:gap-6'}`}>
                  <h3 className="text-xl font-bold leading-tight">{title}</h3>
                  <div className={`mt-3 space-y-3 leading-relaxed ${layout === 'feature' ? '' : 'md:mt-0'}`}>
                    <p>{impact}</p>
                    <p><strong>How we can help:</strong> {response}</p>
                  </div>
                </article>
              ))}
            </div>
          </InteriorSection>

          <InteriorSection title={transformation ? "Capabilities" : "Capabilities and approach"} id="service-approach">
            <div className={layout === 'split' ? 'grid gap-8 lg:grid-cols-[2fr_3fr] lg:gap-12' : ''}>
              <ul className={`mt-6 list-disc space-y-2 pl-5 text-slate-700 marker:text-cobalt ${layout === 'split' ? '' : 'sm:grid sm:grid-cols-2 sm:gap-x-10 sm:gap-y-2 sm:space-y-0'}`}>
                {detail.capabilities.map((capability) => <li key={capability}>{capability}</li>)}
              </ul>
              {!transformation && <EngagementApproach approach={detail.approach} vertical={layout === 'split'} />}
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
                <article className="border-l-4 border-cobalt bg-white p-5 sm:p-7">
                  <h3 className="text-xl font-bold">{example.title}</h3>
                  <p className="mt-3 leading-relaxed text-slate-700">{example.detail}</p>
                  <div className="mt-4"><TextLink to={industryLink(example.industry)}>Explore this industry</TextLink></div>
                </article>
              ),
            }))} />
          </InteriorSection>
        </>
      )}
      <EditorialLinks heading="Related consulting services" links={relatedLinks} />
      {digital ? (
        <InteriorSection title="Ready to make technology work better for your business?" id="next-step" variant="dark">
          <p className="mt-4 max-w-2xl">Whether you are planning a digital transformation initiative, replacing outdated systems or looking for opportunities to improve operational efficiency, let's discuss how Tech Ascend could support your organisation.</p>
          <div className="mt-6"><HomeAction to={contextualEnquiry}>Discuss your digital transformation project</HomeAction></div>
        </InteriorSection>
      ) : <InteriorEndcap title={`Discuss your ${name.toLowerCase()} needs`} to={contextualEnquiry} label="Make a business enquiry" />}
    </main>
  );
}
