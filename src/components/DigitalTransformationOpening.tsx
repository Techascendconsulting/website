import { useState } from 'react';
import { ArrowDown, ArrowUpRight, Cable, Database, ListChecks, PanelsTopLeft, Pause, Play } from 'lucide-react';
import { Link } from 'react-router-dom';
import { analysisScenes } from '../content/creativeAssets';
import type { ConsultingDetail } from '../content/consulting';
import './digital-transformation-opening.css';

const stages = [
  { label: 'Service need', nodes: ['Service request', 'Systems and data', 'Delivery checks'], activeNodes: 1 },
  { label: 'Connected systems', nodes: ['Service request', 'Shared records', 'Delivery checks'], activeNodes: 2 },
  { label: 'Operational readiness', nodes: ['Service request', 'Validated records', 'Ready for cutover'], activeNodes: 3 },
];
const icons = [PanelsTopLeft, Database, ListChecks];

function DigitalPhotoDeck() {
  const [paused, setPaused] = useState(false);
  return (
    <figure className="dt-photo-deck" data-paused={paused}>
      {analysisScenes.map(({ src, alt }, index) => (
        <div className="dt-photo-deck__frame" key={src}>
          <img src={src} alt={alt} width={1200} height={675} fetchPriority={index === 0 ? 'high' : 'auto'} />
        </div>
      ))}
      <button type="button" className="dt-photo-deck__control" onClick={() => setPaused(!paused)}
        aria-label={paused ? 'Play photo rotation' : 'Pause photo rotation'}>
        {paused ? <Play size={17} aria-hidden="true" /> : <Pause size={17} aria-hidden="true" />}
      </button>
    </figure>
  );
}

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

export default function DigitalTransformationOpening({ detail, enquiry }: {
  detail: ConsultingDetail; enquiry: string;
}) {
  return (
    <>
      <section className="dt-opening" aria-labelledby="dt-title">
        <div className="creative-wrap">
          <div className="dt-opening__circuit" aria-hidden="true">
            <i /><i /><i />
          </div>
          <div className="dt-opening__copy">
            <h1 id="dt-title">Transform your business through smarter use of technology.</h1>
            <p className="dt-opening__lead">{detail.headline}</p>
            <p>{detail.introduction}</p>
            <div className="dt-opening__actions">
              <Link to={enquiry}>Discuss your digital transformation project <ArrowUpRight size={17} aria-hidden="true" /></Link>
              <a href="#service-approach">Explore our capabilities <ArrowDown size={17} aria-hidden="true" /></a>
            </div>
          </div>
          <DigitalPhotoDeck />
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
