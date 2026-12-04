import { ArrowUpRight, ChevronDown, FileCheck2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { ConsultingDetail } from '../content/consulting';
import { industries, industryLink } from '../content/industries';
import analysisWorkshop from '../assets/workplace/analysis-workshop-session.webp';
import './business-analysis-details.css';

export default function BusinessAnalysisDetails({ detail }: { detail: ConsultingDetail }) {
  return (
    <div className="analysis-detail">
      <section id="service-challenges" className="analysis-discovery" aria-labelledby="analysis-discovery-title">
        <div className="creative-wrap analysis-discovery__layout">
          <figure className="analysis-discovery__photo">
            <img src={analysisWorkshop} alt="Colleagues working through a customer journey together" width={1280} height={853} loading="lazy" />
          </figure>
          <div>
            <h2 id="analysis-discovery-title">Find the real problem before committing to a solution.</h2>
            <div className="analysis-discovery__signals">
              {detail.challenges.map(({ title, impact, response }, index) => (
                <details key={title} open={index === 0} name="analysis-challenge">
                  <summary><span>{title}</span><ChevronDown aria-hidden="true" size={22} /></summary>
                  <p>{impact}</p>
                  <p><strong>How we can help</strong> {response}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="service-approach" className="analysis-path" aria-labelledby="analysis-path-title">
        <div className="creative-wrap">
          <h2 id="analysis-path-title">From competing views to a decision teams can act on.</h2>
          <ol>
            {detail.approach.map(({ title, detail: description }) => (
              <li key={title}><h3>{title}</h3><p>{description}</p></li>
            ))}
          </ol>
          <div className="analysis-path__capabilities">
            <h3>Capabilities</h3>
            <ul>{detail.capabilities.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
        </div>
      </section>

      <section id="service-outputs" className="analysis-outputs" aria-labelledby="analysis-outputs-title">
        <div className="creative-wrap analysis-outputs__layout">
          <div>
            <h2 id="analysis-outputs-title">What your team can take forward.</h2>
            <h3>Potential deliverables</h3>
            <ul>{detail.deliverables.map((item) => <li key={item}><FileCheck2 aria-hidden="true" size={19} />{item}</li>)}</ul>
          </div>
          <div className="analysis-outputs__outcomes">
            <h3>Potential business outcomes</h3>
            <ul>{detail.outcomes.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
        </div>
      </section>

      <section id="service-examples" className="analysis-examples" aria-labelledby="analysis-examples-title">
        <div className="creative-wrap analysis-examples__layout">
          <header><h2 id="analysis-examples-title">What business analysis looks like in practice.</h2><p>Illustrative scenarios in financial services and housing.</p></header>
          <div>
            {detail.examples.map(({ industry: id, title, detail: description }) => {
              const industry = industries.find((item) => item.id === id);
              return (
                <article key={id}>
                  <p className="analysis-examples__sector">{industry?.name ?? id}</p>
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <Link to={industryLink(id)}>Explore {industry?.name.toLowerCase() ?? id} <ArrowUpRight aria-hidden="true" size={17} /></Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
