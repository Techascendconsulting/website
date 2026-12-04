import { ArrowUpRight, ClipboardCheck, FileSearch, GitBranch, ScanLine, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { ConsultingDetail } from '../content/consulting';
import { industries, industryLink } from '../content/industries';
import './automation-details.css';

const friction = [
  { icon: ScanLine, label: 'Intake' },
  { icon: FileSearch, label: 'Evidence' },
  { icon: ShieldCheck, label: 'Controls' },
];

const examples = {
  'financial-services': {
    handled: 'Classify the evidence and flag missing documents.',
    reviewed: 'Verify the evidence and make the eligibility or risk decision.',
  },
  'retail-logistics': {
    handled: 'Route known delivery exceptions and help summarise unstructured messages.',
    reviewed: 'Check unclear cases and decide how to resolve the delivery exception.',
  },
};

export default function AutomationDetails({ detail }: { detail: ConsultingDetail }) {
  return (
    <div className="automation-detail">
      <section className="automation-friction" aria-labelledby="service-challenges">
        <div className="creative-wrap">
          <h2 id="service-challenges">Start where manual work is costing you time.</h2>
          <div>
            {detail.challenges.map(({ title, impact, response }, index) => {
              const { icon: Icon, label } = friction[index];
              return <article className="automation-friction__row" key={title}>
                <div className="automation-friction__label"><Icon aria-hidden="true" /><span>{label}</span></div>
                <div><h3>{title}</h3><p>{impact}</p></div>
                <div><h4>What we would check first</h4><p>{response}</p></div>
              </article>;
            })}
          </div>
        </div>
      </section>

      <section className="automation-pilot" aria-labelledby="service-approach">
        <div className="creative-wrap automation-pilot__layout">
          <div>
            <h2 id="service-approach">Prove the case on one workflow.</h2>
            <p>Agree what the pilot must demonstrate, where people retain decision authority and what would justify expanding it.</p>
            <div className="automation-pilot__scope">
              <h3>What we can help with</h3>
              <ul>{detail.capabilities.map((item) => <li key={item}>{item}</li>)}</ul>
            </div>
          </div>
          <ol aria-label="Pilot approach">
            {detail.approach.map(({ title, detail: description }) => (
              <li key={title}><h3>{title}</h3><p>{description}</p></li>
            ))}
          </ol>
        </div>
      </section>

      <section className="automation-evidence" aria-labelledby="service-outputs">
        <div className="creative-wrap">
          <h2 id="service-outputs">Evidence for your next investment decision.</h2>
          <div className="automation-evidence__layout">
            <div>
              <ClipboardCheck aria-hidden="true" />
              <h3>Potential deliverables</h3>
              <ul>{detail.deliverables.map((item) => <li key={item}>{item}</li>)}</ul>
            </div>
            <div>
              <GitBranch aria-hidden="true" />
              <h3>Potential business outcomes</h3>
              <ul>{detail.outcomes.map((item) => <li key={item}>{item}</li>)}</ul>
            </div>
          </div>
        </div>
      </section>

      <section className="automation-applications" aria-labelledby="service-examples">
        <div className="creative-wrap">
          <h2 id="service-examples">Where automation hands back to people.</h2>
          <p>Illustrative industry scenarios.</p>
          <div className="automation-applications__layout">
            {detail.examples.map(({ industry: id, title, detail: description }) => {
              const name = industries.find((industry) => industry.id === id)?.name ?? id;
              const workflow = examples[id as keyof typeof examples];
              return <article key={id}>
                <p className="automation-applications__sector">{name}</p>
                <h3>{title}</h3>
                <p>{description}</p>
                {workflow && <dl>
                  <div><dt>Automation can support</dt><dd>{workflow.handled}</dd></div>
                  <div><dt>A person takes over</dt><dd>{workflow.reviewed}</dd></div>
                </dl>}
                <Link to={industryLink(id)}>Explore {name.toLowerCase()} <ArrowUpRight aria-hidden="true" size={17} /></Link>
              </article>;
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
