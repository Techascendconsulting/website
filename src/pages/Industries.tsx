import { useState } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, CheckCircle2, GitBranch, Search } from 'lucide-react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { Breadcrumbs, TextLink } from '../components/InteriorEditorial';
import { EditorialBody } from '../components/Editorial';
import { editorial } from '../content/editorial';
import { industries, industryLink } from '../content/industries';
import { servicePath, services } from '../content/services';
import './industries.css';

type Industry = typeof industries[number];
const stages = [
  { label: 'Identify the problem', icon: Search },
  { label: 'Design the change', icon: GitBranch },
  { label: 'Measure the result', icon: CheckCircle2 },
];

export function Industries() {
  const featured = ['financial-services', 'manufacturing', 'healthcare'].flatMap((id) => industries.filter((industry) => industry.id === id));
  return <main className="industries-page pt-20">
    <Breadcrumbs current="Industries" parents={[{ label: 'Consulting services', to: '/services' }]} />
    <section className="industries-opening">
      <div className="creative-wrap industries-opening__layout">
        <div><h1>Industries</h1><p className="industries-opening__lead">Start with the service problem and the people it affects.</p>
          <p>{editorial.industries?.introduction ?? 'Explore how business and technology consulting could support different sectors. Each page uses an illustrative scenario to show where change might help.'}</p>
          <a className="industry-action" href="#industry-directory">Explore sectors <ArrowDown aria-hidden="true" size={18} /></a>
        </div>
        <div className="industries-opening__images" aria-hidden="true">
          {featured.map(({ id, image }) => <figure key={id}><img src={image} alt="" width={720} height={480} /></figure>)}
        </div>
      </div>
    </section>
    <section className="creative-wrap industry-directory" id="industry-directory" aria-labelledby="industry-directory-title">
      <h2 id="industry-directory-title">Explore our industry perspectives</h2>
      <ul>
        {industries.map(({ id, name, headline, image }) => <li key={id} id={id}>
          <Link to={industryLink(id)}>
            <figure><img src={image} alt="" loading="lazy" width={720} height={480} /></figure>
            <div><h3>{name}</h3><p>{headline}</p><ArrowUpRight aria-hidden="true" size={22} /></div>
          </Link>
        </li>)}
      </ul>
    </section>
    <EditorialBody content={editorial.industries} />
  </main>;
}

function IndustryStory({ industry }: { industry: Industry }) {
  const [active, setActive] = useState(0);
  const { id, name, headline, image, scenario, issue, application, measure, decisions } = industry;
  const copy = [issue, application, measure];
  const related = services.filter(({ slug }) => industry.services.includes(slug));
  const nextIndustry = industries[(industries.indexOf(industry) + 1) % industries.length];

  return <main className="industries-page industry-page pt-20">
    <Breadcrumbs current={name} parents={[{ label: 'Industries', to: '/industries' }]} />
    <section className="industry-hero" data-layout={industries.indexOf(industry) % 2 === 0 ? 'image-right' : 'image-left'}>
      <div className="creative-wrap industry-hero__layout">
        <div><h1>{name}</h1><p className="industries-opening__lead">{headline}</p><p>{issue}</p>
          <Link className="industry-action" to={`/contact?industry=${id}`}>Discuss your industry requirements <ArrowUpRight aria-hidden="true" size={18} /></Link>
        </div>
        <figure><img src={image} alt="" width={720} height={480} fetchPriority="high" /></figure>
      </div>
    </section>
    <section className="industry-scenario" aria-labelledby="industry-scenario-title">
      <div className="creative-wrap industry-scenario__layout">
        <header><p className="industry-kicker">Illustrative scenario</p><h2 id="industry-scenario-title">How the work could take shape</h2><p>{scenario}</p></header>
        <div className="industry-scenario__console" style={{ '--stage': active } as React.CSSProperties}>
          <ol aria-label="Explore the scenario">
            {stages.map(({ label, icon: Icon }, index) => <li key={label}>
              <button type="button" aria-pressed={active === index} onClick={() => setActive(index)}><Icon aria-hidden="true" size={20} />{label}</button>
            </li>)}
          </ol>
          <div className="industry-scenario__track" aria-hidden="true"><i /></div>
          <div aria-live="polite" aria-atomic="true">
            <div className="industry-scenario__detail" key={active}>
              <h3>{stages[active].label}</h3><p>{copy[active]}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
    <section className="creative-wrap industry-decisions" aria-labelledby="industry-decisions-title">
      <h2 id="industry-decisions-title">Decisions to work through</h2>
      <ol>{decisions.map((decision) => <li key={decision}><ArrowRight aria-hidden="true" size={20} />{decision}</li>)}</ol>
      <div className="industry-decisions__links"><h3>Related consulting services</h3><ul>{related.map(({ name: serviceName, slug }) => <li key={slug}><TextLink to={servicePath(slug)}>{serviceName}</TextLink></li>)}</ul></div>
    </section>
    <section className="industry-next">
      <div className="creative-wrap">
        <Link to="/industries">All industries</Link>
        <Link to={industryLink(nextIndustry.id)}>Explore {nextIndustry.name.toLowerCase()} <ArrowUpRight aria-hidden="true" size={17} /></Link>
      </div>
    </section>
  </main>;
}

export function IndustryPage() {
  const { industryId } = useParams();
  const industry = industries.find(({ id }) => id === industryId);
  return industry ? <IndustryStory key={industry.id} industry={industry} /> : <Navigate to="/industries" replace />;
}
