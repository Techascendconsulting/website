import { baWorkXpUrl } from '../content/baWorkXp';
import LearnerReviewSection from '../components/LearnerReviewSection';
import { skillsAssessmentPath } from '../content/skillsAssessment';
import { ArrowDown, ArrowUpRight, Briefcase, GraduationCap, Headphones, Network, NotebookPen } from 'lucide-react';
import { Link } from 'react-router-dom';
import { EditorialBody, EditorialLinks } from '../components/Editorial';
import { Breadcrumbs, InteriorEndcap, TextLink } from '../components/InteriorEditorial';
import { editorial, hasEditorialContent } from '../content/editorial';
import { companyIntroduction } from '../content/homepage';
import { BaWorkXpIntroduction, BaWorkXpOutcomes, BaWorkXpPublicPreviews } from '../components/BaWorkXpContent';
import MeetingPreviews from '../components/MeetingPreviews';
import WorkplaceDemo from '../components/WorkplaceDemo';
import './ba-workxp-page.css';
import './about-page.css';
import aboutHero from '../assets/about/consultancy-workshop.webp';
import aboutPurpose from '../assets/about/workplace-coaching.webp';

import { volunteerProgrammePath } from '../content/volunteerProgramme';

export function About() {
  const content = editorial.about;
  const evidenceLinks = [
    ...(hasEditorialContent(editorial.caseStudies) ? [{ label: 'Case studies', to: '/case-studies' }] : []),
    ...(hasEditorialContent(editorial.reviews) ? [{ label: 'Reviews', to: '/reviews' }] : []),
    ...(hasEditorialContent(editorial.insights) ? [{ label: 'Insights', to: '/insights' }] : []),
  ];

  return (
    <main className="pt-20 about-page">
      <Breadcrumbs current="About Tech Ascend" />
      <header className="about-opening">
        <div className="creative-wrap about-opening__layout">
          <figure className="about-opening__image">
            <img src={aboutHero} alt="An illustrative consultancy team discussing how work moves between teams" fetchPriority="high" width={1280} height={853} />
          </figure>
          <div className="about-opening__copy">
            <h1>About <em>Tech Ascend Consulting</em></h1>
            <p>{content?.introduction ?? companyIntroduction[1]}</p>
            <a href="#company-purpose">Why we exist <ArrowDown size={17} aria-hidden="true" /></a>
          </div>
        </div>
      </header>
      <section className="about-purpose" id="company-purpose" aria-labelledby="about-purpose-title">
        <div className="creative-wrap">
          <h2 id="about-purpose-title">Why Tech Ascend exists</h2>
          <div className="about-purpose__layout">
            <figure className="about-purpose__image">
              <img src={aboutPurpose} alt="An illustrative workplace coaching session around a process map" width={1280} height={853} loading="lazy" />
            </figure>
            <div className="about-purpose__content">
              <p className="about-purpose__lead">{companyIntroduction[0]}</p>
              <p>{companyIntroduction[2]}</p>
              <p>{companyIntroduction[3]}</p>
              <p>We operate under the <strong>Tech Ascend Consulting</strong> brand.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="about-capabilities" id="company-capabilities" aria-labelledby="about-capabilities-title">
        <div className="creative-wrap">
          <h2 id="about-capabilities-title">How the work fits together</h2>
          <div className="about-capabilities__network">
            <article>
              <GraduationCap aria-hidden="true" />
              <h3>Professional development</h3>
              <p>BA WorkXP gives professionals structured workplace exposure and a chance to practise independent business analysis. The focus is on what someone can do with their knowledge and how they explain their decisions.</p>
              <TextLink to="/professional-development">Explore professional development</TextLink>
              <TextLink to={baWorkXpUrl}>Visit BA WorkXP</TextLink>
            </article>
            <article>
              <Network aria-hidden="true" />
              <h3>Talent and specialist expertise</h3>
              <p>Talent and specialist expertise connects these two areas. We help organisations identify which skills they need for day-to-day operations or a particular project, then discuss how they could access that expertise alongside their existing team.</p>
            </article>
            <article>
              <Briefcase aria-hidden="true" />
              <h3>Business and technology consulting</h3>
              <p>We help organisations clarify the work, identify the capability they need and decide where changes to processes, people or technology would make the most difference.</p>
              <TextLink to="/services">Explore consulting services</TextLink>
            </article>
          </div>
        </div>
      </section>
      <EditorialBody content={content} />
      <EditorialLinks heading="Company resources" links={evidenceLinks} />
      <InteriorEndcap title="Talk to Tech Ascend" to="/contact" label="Contact us about your business" />
    </main>
  );
}

export function BaWorkXp() {
  const content = editorial.baWorkXp;
  return (
    <main className="pt-20 workxp-page" data-practice="ba-workxp">
      <Breadcrumbs current="BA WorkXP" parents={[{ label: 'Professional Development', to: '/professional-development' }]} />
      <section className="workxp-stage" aria-labelledby="workxp-title">
        <div className="creative-wrap">
          <div className="workxp-stage__heading">
            <h1 id="workxp-title">BA WorkXP</h1>
            <p>Shadow an analyst. <span>Carry out your own analysis.</span></p>
          </div>
          <div className="workxp-stage__screen" id="workxp-meetings">
            <div className="workxp-stage__frame">
              <span className="workxp-stage__trace" aria-hidden="true" />
              <MeetingPreviews className="workxp-meetings" showContext />
            </div>
            <div className="workxp-stage__aside">
              <h2>Inside a simulated workplace</h2>
              <p className="mt-3"><strong>Experience the BA workplace before you land your first BA job.</strong></p>
              <p className="mt-2">BA WorkXP helps you bridge the gap between completing business analysis training and pursuing your first BA role. Practical training, structured workplace experience and expert guidance help you prepare for interviews and build the confidence to work independently.</p>
              <BaWorkXpIntroduction />
              <div className="workxp-stage__actions">
                <Link to={baWorkXpUrl}>Visit BA WorkXP <ArrowUpRight size={18} aria-hidden="true" /></Link>
                <Link to="/apply?interest=ba-workxp">Register your interest <ArrowUpRight size={18} aria-hidden="true" /></Link>
                <a href="#workplace-gap">Explore the experience <ArrowDown size={17} aria-hidden="true" /></a>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="workxp-gap" id="workplace-gap" aria-labelledby="workxp-gap-title">
        <div className="creative-wrap">
          <h2 id="workxp-gap-title">From business analysis training to workplace expectations</h2>
          <p>Knowing how to write a requirement is useful. In the workplace, you also need to work out whose problem matters, ask the questions that change the discussion and explain a decision when there is no single obvious answer. BA WorkXP gives you a realistic organisational context in which to practise that judgement.</p>
          <div className="workxp-gap__sequence">
            <div className="workxp-gap__paths">
              <article>
                <Headphones aria-hidden="true" />
                <h3>Shadow an experienced analyst</h3>
                <p>Observe how an analyst listens, handles ambiguity and brings stakeholders to a decision when priorities differ.</p>
              </article>
              <article>
                <NotebookPen aria-hidden="true" />
                <h3>Carry out your own analysis</h3>
                <p>Independently investigate the business need, decide what to ask and produce work you can explain in your own words.</p>
              </article>
            </div>
            <WorkplaceDemo />
          </div>
        </div>
      </section>
      <div className="workxp-outcomes">
        <div className="creative-wrap"><BaWorkXpOutcomes id="ba-workxp-capabilities" /></div>
      </div>
      <div className="workxp-audience" id="workxp-audience">
        <div className="creative-wrap">
          <h2>Who the platform is designed for</h2>
          <div>
            <p>BA WorkXP is for aspiring analysts, people who have completed business analysis training and professionals moving into analysis responsibilities. It suits people who want a realistic way to practise before taking on the same kinds of decisions at work.</p>
            <p className="mt-3">It can help if you are changing careers, struggling to secure a BA role or finding it difficult to explain your experience in interviews. BA WorkXP helps you prepare for employment. It does not guarantee a job.</p>
            <TextLink to="/professional-development">Explore Professional Development</TextLink>
            <TextLink to={skillsAssessmentPath}>Identify your skills gaps</TextLink>
            <TextLink to={volunteerProgrammePath}>Explore the Business Analysis Volunteer Programme</TextLink>
          </div>
        </div>
      </div>
    <LearnerReviewSection />
      <BaWorkXpPublicPreviews />
      <EditorialBody content={content} />
      <InteriorEndcap title="Interested in BA WorkXP?" to="/apply?interest=ba-workxp" label="Register your interest" />
    </main>
  );
}
