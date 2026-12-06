import { baWorkXpUrl } from '../content/baWorkXp';
import { careerTransitionPath } from '../content/careerTransition';
import { skillsAssessmentPath } from '../content/skillsAssessment';
import { ArrowDown, ArrowLeft, ArrowUpRight, Search } from 'lucide-react';
import { Link, Navigate, useLocation, useParams, useSearchParams } from 'react-router-dom';
import { Breadcrumbs } from '../components/InteriorEditorial';
import { applicationLink, departments, publishedRoles, rolePath } from '../content/careers';
import careersHero from '../assets/workplace/careers-team.webp';
import careersWorkshop from '../assets/workplace/careers-workshop.webp';
import './careers.css';

type Role = typeof publishedRoles[number];
const closedLabel = 'Applications currently closed';
const links = [
  ['Career Transition', careerTransitionPath],
  ['Skills Gap Assessment', skillsAssessmentPath],
  ['Professional Development', '/professional-development'],
  ['BA WorkXP', baWorkXpUrl],
];

function RoleStatus({ role }: { role: Role }) {
  return <span className="career-status">{applicationLink(role) ? 'Applications open' : role.status === 'filled' ? 'Vacancy filled' : closedLabel}</span>;
}

export function Careers() {
  const [params, setParams] = useSearchParams();
  const { search } = useLocation();
  const query = params.get('q') ?? '';
  const department = params.get('department') ?? '';
  const discipline = params.get('discipline') ?? '';
  const departmentRoles = publishedRoles.filter((role) => !department || role.department === department);
  const disciplines = [...new Set(departmentRoles.map((role) => role.discipline))].sort();
  const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const results = departmentRoles.filter((role) => {
    const text = [role.title, role.discipline, role.summary, departments[role.department]].join(' ').toLowerCase();
    return (!discipline || role.discipline === discipline) && terms.every((term) => text.includes(term));
  });

  function update(key: string, value: string) {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    if (key === 'department') next.delete('discipline');
    setParams(next, { replace: true });
  }

  return <main className="careers-page pt-20">
    <Breadcrumbs current="Careers" />
    <section className="careers-hero">
      <div className="creative-wrap careers-hero__layout">
        <header>
          <p className="careers-kicker">Careers at Tech Ascend</p>
          <h1>Build your career with Tech Ascend.</h1>
          <p>Explore career opportunities across business analysis, agile delivery, product management, business transformation and technology consulting.</p>
          <p>We are interested in professionals who are passionate about solving business problems, improving organisations and delivering business and technology change.</p>
          <a href="#career-opportunities" className="career-button">Explore career opportunities <ArrowDown size={18} aria-hidden="true" /></a>
        </header>
        <div className="careers-hero__visual" aria-hidden="true">
          <figure className="careers-hero__lead"><img src={careersHero} alt="" width={1280} height={853} fetchPriority="high" /></figure>
          <figure className="careers-hero__inset"><img src={careersWorkshop} alt="" width={1280} height={853} /></figure>
        </div>
      </div>
    </section>

    <section className="creative-wrap career-directory" id="career-opportunities" aria-labelledby="career-opportunities-title">
      <h2 id="career-opportunities-title">Explore career opportunities</h2>
      <p>{publishedRoles.some(applicationLink)
        ? 'Check each role’s application status before applying.'
        : 'These role profiles describe future opportunities. We are not currently recruiting for them.'}</p>
      <div className="career-directory__filters" role="search" aria-label="Search career opportunities">
        <label>Search roles <span className="career-search"><Search size={18} aria-hidden="true" /><input type="search" value={query} onChange={(event) => update('q', event.target.value)} placeholder="Job title or keyword" /></span></label>
        <label><span id="career-department-label">Department</span><select aria-labelledby="career-department-label" value={department} onChange={(event) => update('department', event.target.value)}>
          <option value="">All departments</option>{Object.entries(departments).map(([key, name]) => <option key={key} value={key}>{name}</option>)}
        </select></label>
        <label><span id="career-discipline-label">Discipline</span><select aria-labelledby="career-discipline-label" value={discipline} onChange={(event) => update('discipline', event.target.value)}>
          <option value="">All disciplines</option>{disciplines.map((name) => <option key={name}>{name}</option>)}
        </select></label>
      </div>
      <div className="career-directory__count"><p role="status" aria-atomic="true">{results.length} {results.length === 1 ? 'role' : 'roles'}</p>
        {(query || department || discipline) && <button type="button" onClick={() => setParams({}, { replace: true })}>Clear filters</button>}
      </div>
      {results.length ? <ul className="career-directory__list" key={JSON.stringify(results.map(({ slug }) => slug))}>
        {results.map((role, index) => <li key={role.slug} style={{ '--row-delay': `${Math.min(index, 5) * 28}ms` } as React.CSSProperties}>
          <div><p className="careers-kicker">{role.discipline}</p><h3>{role.title}</h3><p>{role.summary}</p></div>
          <div><RoleStatus role={role} /><Link className="career-description-link" to={rolePath(role.slug)} state={{ directory: search }} aria-label={`View job description for ${role.title}`}>View job description <ArrowUpRight size={17} aria-hidden="true" /></Link></div>
        </li>)}
      </ul> : <p className="career-directory__empty">No roles match these filters. Try a different keyword or clear your filters.</p>}
    </section>

    <section className="career-development" aria-labelledby="career-development-title">
      <div className="creative-wrap">
        <div><h2 id="career-development-title">Preparing for your next career opportunity?</h2>
          <p>Explore our professional development programmes, skills gap assessments and practical workplace experience opportunities designed to help you develop the capabilities required in today’s workplace.</p>
        </div>
        <ul>{links.map(([label, path]) => <li key={label}><Link to={path}>{label}<ArrowUpRight size={18} aria-hidden="true" /></Link></li>)}</ul>
      </div>
    </section>
  </main>;
}

export function CareerRole() {
  const { roleSlug } = useParams();
  const { state } = useLocation();
  const role = publishedRoles.find(({ slug }) => slug === roleSlug);
  if (!role) return <Navigate to="/careers" replace />;
  const related = publishedRoles.filter((other) => other.slug !== role.slug && other.department === role.department).slice(0, 3);
  const directory = typeof state?.directory === 'string' && state.directory.startsWith('?') ? state.directory : '';
  const back = `/careers${directory}#career-opportunities`;
  const apply = applicationLink(role);
  const sections = [
    ['Key responsibilities', role.responsibilities],
    ['Essential skills and experience', role.essential],
    ['Desirable skills and experience', role.desirable],
    ['Professional competencies', role.competencies],
  ] as const;

  return <main className="careers-page career-role pt-20">
    <Breadcrumbs current={role.title} parents={[{ label: 'Careers', to: '/careers' }]} />
    <header className="career-role__hero">
      <div className="creative-wrap">
        <Link to={back} className="career-back"><ArrowLeft size={18} aria-hidden="true" /> Back to roles</Link>
        <p className="careers-kicker">{departments[role.department]}</p>
        <h1>{role.title}</h1>
        <p>{role.summary}</p>
      </div>
    </header>
    <div className="creative-wrap career-role__layout">
      <aside className="career-role__status" aria-label="Application status">
        <h2>Application status</h2>
        <RoleStatus role={role} />
        {apply ? <a className="career-button" href={apply}>View application details <ArrowUpRight size={18} aria-hidden="true" /></a>
          : <p>We are not currently accepting applications for this role. Please check back for future opportunities.</p>}
        {(role.location || role.employmentType) && <dl>
          {role.location && <div><dt>Location</dt><dd>{role.location}</dd></div>}
          {role.employmentType && <div><dt>Employment type</dt><dd>{role.employmentType}</dd></div>}
        </dl>}
      </aside>
      <div className="career-role__copy">
        <section><h2>Role overview</h2><p>{role.overview}</p></section>
        {sections.slice(0, 3).map(([title, items]) => <section key={title}><h2>{title}</h2><ul>{items.map((item) => <li key={item}>{item}</li>)}</ul></section>)}
        <section><h2>Relevant qualifications</h2><p>{role.qualifications}</p></section>
        <section><h2>{sections[3][0]}</h2><ul className="career-role__competencies">{sections[3][1].map((item) => <li key={item}>{item}</li>)}</ul></section>
      </div>
    </div>
    {related.length > 0 && <section className="career-development" aria-labelledby="related-career-title">
      <div className="creative-wrap">
        <h2 id="related-career-title">Related career opportunities</h2>
        <ul>{related.map((other) => <li key={other.slug}><Link to={rolePath(other.slug)} state={{ directory }}>{other.title}<ArrowUpRight size={18} aria-hidden="true" /></Link></li>)}</ul>
      </div>
    </section>}
  </main>;
}
