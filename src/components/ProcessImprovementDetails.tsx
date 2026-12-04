import { ArrowRight, ArrowUpRight, ClipboardCheck, Clock, GitFork } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { ConsultingDetail } from '../content/consulting';
import { industries, industryLink } from '../content/industries';
import returnsPhoto from '../assets/workplace/process-returns-review.webp';
import EditorialTabs from './EditorialTabs';
import './process-improvement-details.css';

const stations = [
  { label: 'Intake', icon: ClipboardCheck },
  { label: 'Approvals', icon: Clock },
  { label: 'Exceptions', icon: GitFork },
];

export default function ProcessImprovementDetails({ detail }: { detail: ConsultingDetail }) {
  return (
    <div className="process-detail">
      <section id="service-challenges" className="process-flow" aria-labelledby="process-flow-title">
        <div className="creative-wrap">
          <h2 id="process-flow-title">Where does the work slow down?</h2>
          <p className="process-flow__intro">Explore three points where work can wait, come back incomplete or get stuck behind exceptions.</p>
          <EditorialTabs labelledBy="process-flow-title" orientation="horizontal" items={detail.challenges.map(({ title, impact, response }, index) => {
            const { label, icon: Icon } = stations[index];
            return {
              label,
              content: <article className="process-flow__signal">
                <Icon aria-hidden="true" />
                <div><h3>{title}</h3><p>{impact}</p></div>
                <ArrowRight aria-hidden="true" />
                <div><h4>How we can help</h4><p>{response}</p></div>
              </article>,
            };
          })} />
        </div>
      </section>

      <section id="service-approach" className="process-method" aria-labelledby="process-method-title">
        <div className="creative-wrap process-method__layout">
          <div>
            <h2 id="process-method-title">Test a better process before scaling it.</h2>
            <h3>Capabilities</h3>
            <ul>{detail.capabilities.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
          <ol aria-label="Approach">
            {detail.approach.map(({ title, detail: description }) => (
              <li key={title}><h3>{title}</h3><p>{description}</p></li>
            ))}
          </ol>
        </div>
      </section>

      <section id="service-outputs" className="process-results" aria-labelledby="process-results-title">
        <div className="creative-wrap">
          <h2 id="process-results-title">What your team can use to make the next decision.</h2>
          <div className="process-results__layout">
            <div><h3>Potential deliverables</h3><ul>{detail.deliverables.map((item) => <li key={item}>{item}</li>)}</ul></div>
            <div><h3>Potential business outcomes</h3><ul>{detail.outcomes.map((item) => <li key={item}>{item}</li>)}</ul></div>
          </div>
        </div>
      </section>

      <section id="service-examples" className="process-examples" aria-labelledby="process-examples-title">
        <div className="creative-wrap">
          <h2 id="process-examples-title">Cutting repeat work in practice.</h2>
          <p>Illustrative scenarios in retail, logistics and housing.</p>
          <div className="process-examples__layout">
            <figure><img src={returnsPhoto} alt="A logistics team reviewing a returned parcel at a scan station" width={1280} height={853} loading="lazy" /></figure>
            <div>
              {detail.examples.map(({ industry: id, title, detail: description }) => {
                const name = industries.find(({ id: industryId }) => industryId === id)?.name ?? id;
                return <article key={id}>
                  <p className="process-examples__sector">{name}</p>
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <Link to={industryLink(id)}>Explore {name.toLowerCase()} <ArrowUpRight aria-hidden="true" size={17} /></Link>
                </article>;
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
