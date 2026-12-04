import { ArrowRight, ArrowUpRight, ClipboardCheck, Flag, GitBranch } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { ConsultingDetail } from '../content/consulting';
import { industries, industryLink } from '../content/industries';
import teamPhoto from '../assets/workplace/delivery-scrum-session.webp';
import EditorialTabs from './EditorialTabs';
import './product-delivery-details.css';

const decisions = [
  { label: 'Prioritise', icon: Flag },
  { label: 'Sequence', icon: GitBranch },
  { label: 'Prepare to release', icon: ClipboardCheck },
];

export default function ProductDeliveryDetails({ detail }: { detail: ConsultingDetail }) {
  return (
    <div className="delivery-detail">
      <section id="service-challenges" className="delivery-board" aria-labelledby="delivery-board-title">
        <div className="creative-wrap">
          <h2 id="delivery-board-title">Make the hard calls before delivery stalls.</h2>
          <div className="delivery-board__layout">
            <div className="delivery-board__console">
              <EditorialTabs labelledBy="delivery-board-title" orientation="horizontal" items={detail.challenges.map((challenge, index) => {
                const { icon: Icon, label } = decisions[index];
                return {
                  label,
                  content: <article className="delivery-board__decision">
                    <Icon aria-hidden="true" />
                    <h3>{challenge.title}</h3>
                    <p>{challenge.impact}</p>
                    <div><h4>How we can help</h4><p>{challenge.response}</p></div>
                  </article>,
                };
              })} />
            </div>
            <figure className="delivery-board__photo">
              <img src={teamPhoto} alt="A software delivery team reviewing work at a Scrum board" width={1280} height={853} loading="lazy" />
            </figure>
          </div>
        </div>
      </section>

      <section id="service-approach" className="delivery-approach" aria-labelledby="delivery-approach-title">
        <div className="creative-wrap delivery-approach__layout">
          <div>
            <h2 id="delivery-approach-title">From product decision to operational handover.</h2>
            <ul aria-label="Capabilities">{detail.capabilities.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
          <ol aria-label="Approach">
            {detail.approach.map(({ title, detail: description }, index) => {
              const Icon = decisions[index].icon;
              return <li key={title}><Icon aria-hidden="true" /><div><h3>{title}</h3><p>{description}</p></div></li>;
            })}
          </ol>
        </div>
      </section>

      <section id="service-outputs" className="delivery-value" aria-labelledby="delivery-value-title">
        <div className="creative-wrap">
          <h2 id="delivery-value-title">What the work can produce.</h2>
          <div className="delivery-value__headings" aria-hidden="true"><span>Potential deliverables</span><span /><span>Potential business outcomes</span></div>
          <ul>
            {detail.deliverables.map((item, index) => (
              <li key={item}>
                <div><span className="sr-only">Potential deliverable</span><strong>{item}</strong></div>
                <ArrowRight aria-hidden="true" />
                <div><span className="sr-only">Potential business outcome</span>{detail.outcomes[index]}</div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="service-examples" className="delivery-examples" aria-labelledby="delivery-examples-title">
        <div className="creative-wrap">
          <h2 id="delivery-examples-title">How the decisions change by industry.</h2>
          <p>Illustrative scenarios for public services and retail teams.</p>
          <div className="delivery-examples__spread">
            {detail.examples.map((example, index) => {
              const industry = industries.find(({ id }) => id === example.industry);
              const stages = index === 0 ? ['Resident demand', 'Accessible routes', 'Release readiness'] : ['Customer promises', 'Stock and carriers', 'Peak capacity'];
              return <article key={example.industry}>
                <p className="delivery-examples__label">{industry?.name}</p>
                <h3>{example.title}</h3>
                <ol aria-label="Decision factors">
                  {stages.map((stage) => <li key={stage}>{stage}</li>)}
                </ol>
                <p>{example.detail}</p>
                <Link to={industryLink(example.industry)}>Explore {industry?.name.toLowerCase()} <ArrowUpRight aria-hidden="true" size={18} /></Link>
              </article>;
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
