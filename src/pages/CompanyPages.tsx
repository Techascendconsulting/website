import { Link } from 'react-router-dom';
import { EditorialAction, EditorialBody, EditorialHero, EditorialLinks } from '../components/Editorial';
import { Breadcrumbs, InteriorEndcap, InteriorSection, TextLink } from '../components/InteriorEditorial';
import { editorial, hasEditorialContent, programmes } from '../content/editorial';
import { companyIntroduction, professionals } from '../content/homepage';
import { industries } from '../content/industries';
import { servicePath, services } from '../content/services';
import { BaWorkXpIntroduction, BaWorkXpOutcomes, BaWorkXpPublicPreviews } from '../components/BaWorkXpContent';
import CreativeProduct from '../components/CreativeProduct';
import { creativeAssets } from '../content/creativeAssets';
import overview from '../assets/ba-workxp/overview.webp';

export function About() {
  const content = editorial.about;
  const evidenceLinks = [
    ...(hasEditorialContent(editorial.caseStudies) ? [{ label: 'Case studies', to: '/case-studies' }] : []),
    ...(hasEditorialContent(editorial.reviews) ? [{ label: 'Reviews', to: '/reviews' }] : []),
    ...(hasEditorialContent(editorial.insights) ? [{ label: 'Insights', to: '/insights' }] : []),
  ];

  return (
    <main className="pt-20">
      <Breadcrumbs current="About Tech Ascend" />
      <EditorialHero title="About Tech Ascend Consulting" image={creativeAssets.operations} layout="feature">
        <p className="mt-4 max-w-2xl text-lg text-slate-200">{content?.introduction ?? companyIntroduction[1]}</p>
      </EditorialHero>
      <InteriorSection title="Why Tech Ascend exists" id="company-purpose">
        <div className="mt-5 grid items-start gap-6 md:grid-cols-[2fr_3fr] md:gap-10">
          <p className="border-l-4 border-purple-600 pl-5 text-xl font-semibold leading-relaxed">{companyIntroduction[0]}</p>
          <div className="space-y-4 leading-relaxed text-slate-700">
            <p>{companyIntroduction[2]}</p>
            <p>{companyIntroduction[3]}</p>
            <p>The company operates as <strong>Tech Ascend Consultancy Limited</strong>.</p>
          </div>
        </div>
      </InteriorSection>
      <InteriorSection title="How the work fits together" id="company-capabilities" variant="lilac">
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <article className="border-t border-purple-300 pt-4">
            <h3 className="text-xl font-bold">Professional development</h3>
            <p className="mb-4 mt-3 leading-relaxed text-slate-700">BA WorkXP gives professionals structured workplace exposure and a chance to practise independent business analysis. The focus is on what someone can do with their knowledge and how they explain their decisions.</p>
            <TextLink to="/professional-development">Explore professional development</TextLink>
          </article>
          <article className="border-t border-purple-300 pt-4">
            <h3 className="text-xl font-bold">Business and technology consulting</h3>
            <p className="mb-4 mt-3 leading-relaxed text-slate-700">We help organisations clarify the work, identify the capability they need and decide where changes to processes, people or technology would make the most difference.</p>
            <TextLink to="/services">Explore consulting services</TextLink>
          </article>
        </div>
      </InteriorSection>
      <EditorialBody content={content} />
      <EditorialLinks heading="Company resources" links={evidenceLinks} />
      <InteriorEndcap title="Talk to Tech Ascend" to="/contact" label="Contact us about your business" />
    </main>
  );
}

export function Industries() {
  const content = editorial.industries;

  return (
    <main className="pt-20" data-practice="industries">
      <Breadcrumbs current="Industries" parents={[{ label: 'Consulting services', to: '/services' }]} />
      <EditorialHero title="Industries" layout="editorial">
        <p className="mt-4 max-w-2xl text-xl font-semibold text-purple-800">Start with the service problem and the people it affects.</p>
        <p className="mt-3 max-w-2xl leading-relaxed text-slate-700">{content?.introduction ?? 'Explore illustrative examples of how our consulting capabilities could apply in different sectors. These examples do not describe completed client engagements.'}</p>
        <nav aria-label="Industry examples" className="mt-6 flex flex-wrap gap-3">
          {industries.map(({ id, name }) => <a key={id} href={`#${id}`} className="border border-purple-300 px-3 py-2 text-sm font-semibold text-purple-800 hover:bg-purple-100">{name}</a>)}
        </nav>
      </EditorialHero>
      {industries.map(({ id, name, image, issue, application, measure, services: serviceSlugs }, index) => (
        <section id={id} key={id} className={`industry-story ${index % 2 === 0 ? 'bg-white' : 'bg-[#eee8f7]'}`} aria-labelledby={`${id}-heading`}>
          <div className="mx-auto grid max-w-7xl items-start gap-7 px-6 py-12 md:grid-cols-2 md:gap-12 sm:py-16">
            <img src={image} alt="" width={1200} height={675} loading="lazy" className={`aspect-[16/10] w-full object-cover ${index % 2 === 1 ? 'md:order-2' : ''}`} />
            <div>
              <h2 id={`${id}-heading`} className="text-3xl font-bold tracking-tight">{name}</h2>
              <p className="mt-3 leading-relaxed text-slate-700">{issue}</p>
              <h3 className="mt-5 text-lg font-bold">Potential application</h3>
              <p className="mt-2 leading-relaxed text-slate-700">{application}</p>
              <p className="mt-4 leading-relaxed text-slate-700"><strong>What to measure:</strong> {measure}</p>
              <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
                {services.filter(({ slug }) => serviceSlugs.includes(slug)).map(({ slug, name: serviceName }) => (
                  <li key={slug}><TextLink to={servicePath(slug)}>{serviceName}</TextLink></li>
                ))}
              </ul>
              <EditorialAction to={`/contact?industry=${id}`}>Discuss your industry requirements</EditorialAction>
            </div>
          </div>
        </section>
      ))}
      <EditorialBody content={content} />
    </main>
  );
}

export function ProfessionalDevelopment() {
  const content = editorial.professionalDevelopment;

  return (
    <main className="pt-20">
      <Breadcrumbs current="Professional Development" />
      <EditorialHero title="Professional Development" image={creativeAssets.analyst}>
        <p className="mt-4 text-xl font-semibold text-lime-300">Your career should not be limited by a lack of experience.</p>
        <p className="mt-4 max-w-2xl leading-relaxed text-slate-200">{content?.introduction ?? professionals.paragraphs[3]}</p>
        <EditorialAction to="/apply">Register your interest</EditorialAction>
      </EditorialHero>
      <InteriorSection title="Build on what you already know" id="career-stages">
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {[
            ['New to business analysis', 'Understand what analysts are responsible for and how those responsibilities show up in conversations, decisions and project work.'],
            ['Building on training', 'Apply concepts to an unfamiliar workplace problem, work through competing priorities and explain why you chose a particular approach.'],
            ['Already working in a related role', 'Practise the areas you have had less opportunity to own, such as shaping requirements, facilitating discussions or communicating recommendations.'],
          ].map(([title, description]) => (
            <article key={title} className="border-t border-purple-300 pt-4">
              <h3 className="text-xl font-bold">{title}</h3>
              <p className="mt-3 leading-relaxed text-slate-700">{description}</p>
            </article>
          ))}
        </div>
      </InteriorSection>
      <InteriorSection title="BA WorkXP" id="flagship-platform" variant="lilac">
        <div className="mt-5 grid items-start gap-6 md:grid-cols-2 md:gap-12">
          <div>
            <p className="text-lg leading-relaxed">Our flagship workplace experience platform focuses on the moment when knowing what a business analyst does must turn into making decisions and doing the work independently.</p>
            <div className="mt-4"><TextLink to="/ba-workxp">Discover BA WorkXP</TextLink></div>
            {programmes.filter(({ to }) => to !== '/ba-workxp').map(({ label, to }) => <p key={to} className="mt-2"><TextLink to={to}>{label}</TextLink></p>)}
          </div>
          <img src={overview} alt="Public BA WorkXP demo headed ‘See BA WorkXP in action’" loading="lazy" width={1280} height={385} className="w-full border border-purple-300" />
        </div>
      </InteriorSection>
      <EditorialBody content={content} />
      <InteriorEndcap title="Explore your professional development options" to="/apply" label="Register your interest" />
    </main>
  );
}

export function BaWorkXp() {
  const content = editorial.baWorkXp;
  return (
    <main className="pt-20" data-practice="ba-workxp">
      <Breadcrumbs current="BA WorkXP" parents={[{ label: 'Professional Development', to: '/professional-development' }]} />
      <EditorialHero title="BA WorkXP" layout="split" visual={<CreativeProduct />}>
        <BaWorkXpIntroduction />
        <EditorialAction to="/apply?interest=ba-workxp">Register your interest</EditorialAction>
      </EditorialHero>
      <InteriorSection title="From business analysis training to workplace expectations" id="workplace-gap">
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-slate-700">Knowing how to write a requirement is useful. In the workplace, you also need to work out whose problem matters, ask the questions that change the discussion and explain a decision when there is no single obvious answer. BA WorkXP gives you a realistic organisational context in which to practise that judgement.</p>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <article className="border-t border-purple-300 bg-white p-5">
            <h3 className="text-xl font-bold">Shadow an experienced analyst</h3>
            <p className="mt-2 leading-relaxed text-slate-700">Observe how an analyst listens, handles ambiguity and brings stakeholders to a decision when priorities differ.</p>
          </article>
          <article className="border-t border-purple-300 bg-white p-5">
            <h3 className="text-xl font-bold">Carry out your own analysis</h3>
            <p className="mt-2 leading-relaxed text-slate-700">Independently investigate the business need, decide what to ask and produce work you can explain in your own words.</p>
          </article>
        </div>
      </InteriorSection>
      <BaWorkXpPublicPreviews />
      <div className="mx-auto max-w-7xl px-6 py-12 sm:py-16">
        <BaWorkXpOutcomes id="ba-workxp-capabilities" />
      </div>
      <InteriorSection title="Who the platform is designed for" id="workxp-audience" variant="lilac">
        <p className="mt-4 max-w-3xl text-lg leading-relaxed">BA WorkXP is for aspiring analysts, people who have completed business analysis training and professionals moving into analysis responsibilities. It suits people who want a realistic way to practise before taking on the same kinds of decisions at work.</p>
        <Link to="/professional-development" className="mt-5 inline-block font-semibold text-purple-800 underline underline-offset-4">Explore Professional Development</Link>
      </InteriorSection>
      <EditorialBody content={content} />
      <InteriorEndcap title="Interested in BA WorkXP?" to="/apply?interest=ba-workxp" label="Register your interest" />
    </main>
  );
}
