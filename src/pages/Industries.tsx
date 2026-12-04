import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { Link, Navigate, useLocation, useParams } from 'react-router-dom';
import { Breadcrumbs } from '../components/InteriorEditorial';
import { EditorialBody } from '../components/Editorial';
import { editorial } from '../content/editorial';
import { industries, industryLink } from '../content/industries';
import bankingPhoto from '../assets/industries/banking.webp';
import pharmaPhoto from '../assets/industries/pharmaceuticals.webp';
import hospitalityPhoto from '../assets/industries/hospitality.webp';
import './industries.css';

const featured = [bankingPhoto, pharmaPhoto, hospitalityPhoto];
const groups = [
  { title: 'Financial and professional services', sectors: ['financial-services', 'banking', 'insurance', 'professional-services'] },
  { title: 'Health, life sciences and education', sectors: ['pharmaceuticals', 'healthcare', 'education'] },
  { title: 'Consumer and commercial sectors', sectors: ['retail-logistics', 'hospitality', 'logistics-and-distribution', 'manufacturing', 'telecommunications'] },
  { title: 'Public services and infrastructure', sectors: ['public-services', 'housing', 'energy-and-utilities'] },
];

export function Industries() {
  const { hash } = useLocation();
  return <main className="industries-page pt-20">
    <Breadcrumbs current="Industries" parents={[{ label: 'Consulting services', to: '/services' }]} />
    <section className="industries-opening">
      <div className="creative-wrap industries-opening__layout">
        <div><h1>Industries</h1><p className="industries-opening__lead">Start with the service problem and the people it affects.</p>
          <p>Explore where business consulting, specialist talent and technology-enabled change could support your sector.</p>
          <a className="industry-action" href="#industry-directory">Explore sectors <ArrowDown aria-hidden="true" size={18} /></a>
        </div>
        <div className="industries-opening__images" aria-hidden="true">
          {featured.map((image) => <figure key={image}><img src={image} alt="" width={720} height={720} /></figure>)}
        </div>
      </div>
    </section>
    <section className="creative-wrap industry-directory" id="industry-directory" aria-labelledby="industry-directory-title">
      <h2 id="industry-directory-title">Find your sector</h2>
      <p>These examples show the kinds of operational challenges we can discuss with you.</p>
      <div className="industry-directory__groups">
        {groups.map(({ title, sectors }) => <div className="industry-group" key={title}>
          <h3>{title}</h3>
          <ul>{sectors.flatMap((id) => industries.filter((industry) => industry.id === id)).map(({ id, name, headline }) =>
            <li key={id} id={id} data-highlighted={hash === `#${id}`}>
              <Link to={`/contact?industry=${id}`}>
                <span><strong>{name}</strong><span>{headline}</span></span>
                <ArrowUpRight aria-hidden="true" size={20} />
              </Link>
            </li>,
          )}</ul>
        </div>)}
      </div>
    </section>
    <section className="industry-contact">
      <div className="creative-wrap">
        <div><h2>Let’s talk about your sector.</h2><p>Tell us what you’re trying to improve and where you need support.</p></div>
        <Link className="industry-action" to="/contact">Make a business enquiry <ArrowUpRight aria-hidden="true" size={18} /></Link>
      </div>
    </section>
    <EditorialBody content={editorial.industries} />
  </main>;
}

export function IndustryRedirect() {
  const { industryId } = useParams();
  return <Navigate to={industryId && industries.some(({ id }) => id === industryId) ? industryLink(industryId) : '/industries'} replace />;
}
