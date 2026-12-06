import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { servicePath, services } from '../content/services';
import { scopeByService } from '../content/serviceScope';
import { creativeAssets } from '../content/creativeAssets';
import { HomeAction, SectionHeading } from './HomepageEditorial';

const previews = [creativeAssets.analyst, creativeAssets.operations, creativeAssets.operations, creativeAssets.lead, creativeAssets.lead, creativeAssets.scrum];

export default function FeatureBand() {
  const [selected, setSelected] = useState(4);
  const active = services[selected];

  return (
    <section id="consulting-expertise" aria-labelledby="consulting-heading" className="capability-band">
      <div className="creative-wrap" data-reveal="lift">
        <div className="capability-band__heading">
          <div>
            <SectionHeading id="consulting-heading">Consulting expertise</SectionHeading>
            <p className="mt-3 max-w-xl leading-relaxed text-slate-700">
              We help businesses tackle manual processes, disconnected systems and projects that need more delivery capacity.
            </p>
          </div>
          <HomeAction to="/services" tone="text">Explore consulting services</HomeAction>
        </div>
        <div className="capability-console">
          <div className="capability-console__index" role="group" aria-label="Preview a consulting capability">
            {services.map(({ slug, name }, index) => (
              <button key={slug} type="button" aria-pressed={selected === index}
                onClick={() => setSelected(index)}>
                <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>{name}<ArrowUpRight size={16} aria-hidden="true" />
              </button>
            ))}
          </div>
          <article className="capability-console__panel" aria-live="polite">
            <img key={active.slug} src={previews[selected]} width={1440} height={960} alt="" loading="lazy" />
            <div key={active.slug}>
              <h3>{active.name}</h3>
              <p>{scopeByService[active.slug]}</p>
              <Link to={servicePath(active.slug)}>Explore {active.name}<ArrowUpRight size={17} aria-hidden="true" /></Link>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
