import { ArrowDown, ArrowRight, ArrowUpRight, Bot, CheckCircle2, ClipboardList, Database, FileCheck2, GitBranch, PanelsTopLeft, PlugZap, ScanLine, ShieldCheck, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { digitalTransformationCapabilities, type ConsultingDetail } from '../content/consulting';
import { industries, industryLink } from '../content/industries';
import { servicePath } from '../content/serviceNames';
import { HomeAction } from './HomepageEditorial';
import EditorialTabs from './EditorialTabs';
import './digital-transformation-details.css';

const capabilityIcons = [ScanLine, PanelsTopLeft, GitBranch, PlugZap, ClipboardList, ShieldCheck, Database, Users, Bot];

export default function DigitalTransformationDetails({ detail, enquiry }: { detail: ConsultingDetail; enquiry: string }) {
  return (
    <>
      <section id="service-challenges" className="dt-challenges dt-detail" aria-labelledby="dt-challenges-title">
        <div className="creative-wrap">
          <h2 id="dt-challenges-title">Where organisations get stuck</h2>
          <div className="dt-challenges__list">
            {detail.challenges.map(({ title, impact, response }) => (
              <article key={title}>
                <div><h3>{title}</h3><p>{impact}</p></div>
                <ArrowRight className="dt-challenges__arrow" aria-hidden="true" />
                <div className="dt-challenges__response"><h4>How we can help</h4><p>{response}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section id="service-approach" className="dt-method dt-detail" aria-labelledby="dt-method-title">
        <div className="creative-wrap">
          <h2 id="dt-method-title">Capabilities and approach</h2>
          <div className="dt-method__layout">
            <ul aria-label="Capabilities">
              {digitalTransformationCapabilities.map(([title, description], index) => {
                const Icon = capabilityIcons[index];
                return <li key={title}>
                  <Icon aria-hidden="true" />
                  <div><strong>{title}</strong><p>{description}</p>
                    {index === capabilityIcons.length - 1 && <Link to={servicePath('ai-and-intelligent-automation')} className="dt-method__link">Explore AI and Intelligent Automation</Link>}
                  </div>
                </li>;
              })}
            </ul>
            <div>
              <p>We adapt the work to your priorities and the stage of your project. Our support can cover advisory work, requirements, supplier evaluation and coordination alongside your delivery team. Technical build, integration and migration execution remain with your team or appointed suppliers unless separately agreed.</p>
              <ol aria-label="Approach" className="mt-4">
              {detail.approach.map(({ title, detail: description }) => (
                <li key={title}><GitBranch aria-hidden="true" size={19} /><div><h3>{title}</h3><p>{description}</p></div></li>
              ))}
              </ol>
              <HomeAction to={enquiry} tone="text">Discuss your technology requirements</HomeAction>
            </div>
          </div>
        </div>
      </section>
      <section id="service-outputs" className="dt-outputs dt-detail" aria-labelledby="dt-outputs-title">
        <div className="creative-wrap">
          <h2 id="dt-outputs-title">Technology investments should deliver business results.</h2>
          <p className="mt-4 max-w-2xl">Removing repetitive work can free up staff capacity. Connecting reliable records can help teams make faster decisions. Agree measures such as processing time, adoption and service quality before investing so you can judge what improved.</p>
          <div className="dt-outputs__layout">
            <article>
              <h3>Potential deliverables</h3>
              <ul>{detail.deliverables.map(item => <li key={item}><FileCheck2 size={19} aria-hidden="true" />{item}</li>)}</ul>
            </article>
            <ArrowDown className="dt-outputs__arrow" aria-hidden="true" />
            <article>
              <h3>Potential business outcomes</h3>
              <ul>{detail.outcomes.map(item => <li key={item}><CheckCircle2 size={19} aria-hidden="true" />{item}</li>)}</ul>
            </article>
          </div>
        </div>
      </section>
      <section className="dt-detail dt-method" aria-labelledby="dt-sme-title">
        <div className="creative-wrap">
          <h2 id="dt-sme-title">Digital transformation is not just for large organisations.</h2>
          <div className="mt-6 max-w-3xl space-y-4">
            <p>Growing businesses face many of the same technology and operational challenges as larger organisations but may not have the resources to maintain dedicated internal transformation teams.</p>
            <p>Tech Ascend helps businesses identify where technology can deliver the greatest value, establish realistic priorities and access the specialist expertise needed to support their transformation initiatives.</p>
            <p>Whether your organisation is replacing an outdated system, introducing digital services or improving the way existing technologies work together, we can help you explore the right approach for your business.</p>
            <HomeAction to={enquiry} tone="text">Explore your digital opportunities</HomeAction>
          </div>
        </div>
      </section>
      <section id="service-examples" className="dt-industries dt-detail" aria-labelledby="dt-industries-title">
        <div className="creative-wrap">
          <h2 id="dt-industries-title">Illustrative industry applications</h2>
          <p>These examples show how digital transformation could work across different sectors. Tech Ascend is not presenting them as past client engagements.</p>
          <EditorialTabs labelledBy="dt-industries-title" orientation="horizontal" items={detail.examples.map((example) => {
            const industry = industries.find(({ id }) => id === example.industry);
            return {
              label: industry?.name ?? example.industry,
              content: (
                <article className="dt-industries__panel">
                  {industry && <div className="dt-industries__photo"><img src={industry.image} alt="" width={1440} height={960} loading="lazy" /></div>}
                  <div>
                    <h3>{example.title}</h3>
                    <p>{example.detail}</p>
                    <Link to={industryLink(example.industry)}>Explore this industry <ArrowUpRight size={18} aria-hidden="true" /></Link>
                  </div>
                </article>
              ),
            };
          })} />
        </div>
      </section>
    </>
  );
}
