import { useState } from 'react';
import { ArrowDown, ArrowUpRight, Cable, Database, ListChecks, PanelsTopLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { ConsultingDetail } from '../content/consulting';
import './digital-transformation-opening.css';

const stages = [
  { label: 'Service need', nodes: ['Service request', 'Systems and data', 'Delivery checks'], activeNodes: 1 },
  { label: 'Connected systems', nodes: ['Service request', 'Shared records', 'Delivery checks'], activeNodes: 2 },
  { label: 'Operational readiness', nodes: ['Service request', 'Validated records', 'Ready for cutover'], activeNodes: 3 },
];
const icons = [PanelsTopLeft, Database, ListChecks];

function SystemsExplorer({ approach }: { approach: ConsultingDetail['approach'] }) {
  const [active, setActive] = useState(0);
  const stage = stages[active];

  return (
    <figure className="dt-explorer">
      <figcaption><Cable size={21} aria-hidden="true" /> Connecting a service to the technology behind it</figcaption>
      <div className="dt-explorer__network" aria-hidden="true">
        {stage.nodes.map((label, index) => {
          const Icon = icons[index];
          return (
            <div key={index} className="dt-explorer__lane">
              {index > 0 && <span key={active} className="dt-explorer__cable" data-connected={index < stage.activeNodes}><i /></span>}
              <div className="dt-explorer__node" data-connected={index < stage.activeNodes}><Icon size={26} /><span>{label}</span></div>
            </div>
          );
        })}
      </div>
      <div className="dt-explorer__switch" role="group" aria-label="Explore the stages of digital transformation">
        {stages.map(({ label }, index) => (
          <button key={label} type="button" aria-pressed={active === index} onClick={() => setActive(index)}>{label}</button>
        ))}
      </div>
      <div className="dt-explorer__detail" aria-live="polite">
        <div key={active}><h3>{approach[active].title}</h3><p>{approach[active].detail}</p></div>
      </div>
    </figure>
  );
}

export default function DigitalTransformationOpening({ title, detail, enquiry }: {
  title: string; detail: ConsultingDetail; enquiry: string;
}) {
  return (
    <>
      <section className="dt-opening" aria-labelledby="dt-title">
        <div className="creative-wrap">
          <div className="dt-opening__circuit" aria-hidden="true">
            <i /><i /><i />
            <span><PanelsTopLeft /></span><span><Database /></span><span><ListChecks /></span>
          </div>
          <div className="dt-opening__copy">
            <h1 id="dt-title">{title}</h1>
            <p className="dt-opening__lead">{detail.headline}</p>
            <p>{detail.introduction}</p>
            <div className="dt-opening__actions">
              <a href="#service-context">Explore the system connections <ArrowDown size={17} aria-hidden="true" /></a>
              <Link to={enquiry}>Make a business enquiry <ArrowUpRight size={17} aria-hidden="true" /></Link>
            </div>
          </div>
        </div>
      </section>
      <section className="dt-context" id="service-context" aria-labelledby="dt-context-title">
        <div className="creative-wrap">
          <header><h2 id="dt-context-title">The business context</h2><p>{detail.context}</p></header>
          <SystemsExplorer approach={detail.approach} />
        </div>
      </section>
    </>
  );
}
