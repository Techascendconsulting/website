import { ArrowDown, ArrowRight, ArrowUpRight, CheckCircle2, FileCheck2, GitBranch, PlugZap, ScanLine, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { ConsultingDetail } from '../content/consulting';
import { industries, industryLink } from '../content/industries';
import EditorialTabs from './EditorialTabs';
import './digital-transformation-details.css';

const capabilityIcons = [ScanLine, FileCheck2, PlugZap, ShieldCheck];

export default function DigitalTransformationDetails({ detail }: { detail: ConsultingDetail }) {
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
              {detail.capabilities.map((capability, index) => {
                const Icon = capabilityIcons[index];
                return <li key={capability}><Icon aria-hidden="true" /><span>{capability}</span></li>;
              })}
            </ul>
            <ol aria-label="Approach">
              {detail.approach.map(({ title, detail: description }) => (
                <li key={title}><GitBranch aria-hidden="true" size={19} /><div><h3>{title}</h3><p>{description}</p></div></li>
              ))}
            </ol>
          </div>
        </div>
      </section>
      <section id="service-outputs" className="dt-outputs dt-detail" aria-labelledby="dt-outputs-title">
        <div className="creative-wrap">
          <h2 id="dt-outputs-title">What the work can produce</h2>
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
      <section id="service-examples" className="dt-industries dt-detail" aria-labelledby="dt-industries-title">
        <div className="creative-wrap">
          <h2 id="dt-industries-title">Illustrative industry applications</h2>
          <p>These scenarios show how the service can be applied. They’re illustrative examples.</p>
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
