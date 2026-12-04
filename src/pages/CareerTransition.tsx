import LearnerReviewSection from '../components/LearnerReviewSection';
import { ArrowDown, ArrowRight, ArrowUpRight, Briefcase, Compass, GitBranch } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Breadcrumbs } from '../components/InteriorEditorial';
import EditorialTabs from '../components/EditorialTabs';
import MeetingPreviews from '../components/MeetingPreviews';
import { backgrounds, careerTransitionEnquiry, pathways, supportStages } from '../content/careerTransition';
import portrait from '../assets/workplace/career-transition.webp';
import './career-transition.css';

const concerns = [
  'Not knowing where to begin',
  'Wondering whether your previous experience is relevant',
  'Being concerned about starting from scratch',
  'Completing training but struggling to secure employment',
  'Finding it hard to demonstrate transferable skills',
  'Lacking practical experience in the new profession',
  'Worrying about performing in the role after securing a job',
];

function NextLink({ to, label }: { to: string; label: string }) {
  const icon = <ArrowUpRight size={18} aria-hidden="true" />;
  return to.startsWith('#') ? <a className="ct-link" href={to}>{label}{icon}</a>
    : <Link className="ct-link" to={to}>{label}{icon}</Link>;
}

export default function CareerTransition() {
  return <main className="ct-page pt-20">
    <Breadcrumbs current="Career Transition" parents={[{ label: 'Professional Development', to: '/professional-development' }]} />
    <section className="ct-hero">
      <div className="creative-wrap ct-split">
        <div><p className="ct-kicker">Career Transition</p>
          <h1>Your previous career is the foundation for your next one.</h1>
          <p>Changing careers does not mean starting from scratch. At Tech Ascend, we help professionals build on their existing experience, develop new skills and gain the practical workplace exposure they need to transition into a new career.</p>
          <p>Through BA WorkXP, our flagship business analysis training and workplace experience platform, we help aspiring business analysts prepare for their first BA job and develop the confidence to succeed in the role.</p>
          <div className="ct-actions">
            <Link className="ct-button" to={careerTransitionEnquiry}>Start your career transition <ArrowUpRight aria-hidden="true" size={18} /></Link>
            <Link className="ct-button ct-button--secondary" to="/ba-workxp">Explore BA WorkXP <ArrowUpRight aria-hidden="true" size={18} /></Link>
          </div>
        </div>
        <figure className="ct-hero__art">
          <img src={portrait} alt="Two professionals reviewing work together at a laptop" width={1280} height={853} fetchPriority="high" />
          <figcaption><span><Briefcase aria-hidden="true" /> Existing experience</span><span><GitBranch aria-hidden="true" /> Transferable skills</span><span><Compass aria-hidden="true" /> Your next career</span></figcaption>
        </figure>
      </div>
    </section>
    <section className="creative-wrap ct-block ct-split">
      <div><h2>Ready for a career change but unsure how to make it happen?</h2>
        <p>You might be looking for better opportunities, greater earning potential, more flexibility or a different direction. The move can feel difficult when employers ask for experience in a role you’ve yet to do.</p>
        <p>We help you identify what carries over from your previous work, focus on the gaps that matter and build practical experience you can explain in an interview.</p>
        <NextLink to="#transferable-skills" label="Explore your professional background" />
      </div>
      <ul className="ct-concerns">{concerns.map((concern) => <li key={concern}><ArrowDown aria-hidden="true" size={16} />{concern}</li>)}</ul>
    </section>
    <section className="ct-block ct-neutral" id="transferable-skills">
      <div className="creative-wrap">
        <h2 id="ct-background-title">You may already have more relevant experience than you realise.</h2>
        <p>Choose a professional background to see an example of how that experience can support business analysis. Transferable skills give you a starting point for development.</p>
        <EditorialTabs labelledBy="ct-background-title" items={backgrounds.map(([label, skill, example]) => ({ label,
          content: <div className="ct-connection">
            <div><p className="ct-kicker">Experience you bring</p><h3>{skill}</h3></div>
            <ArrowRight className="ct-connection__arrow" aria-hidden="true" />
            <div><p className="ct-kicker">How it could apply in business analysis</p><p>{example}</p></div>
          </div>,
        }))} />
      </div>
    </section>
    <section className="ct-block ct-journey">
      <div className="creative-wrap ct-split">
        <header><h2>From where you are to where you want to be.</h2><p>Start with the support you need now. The stages can be explored in any order.</p></header>
        <ol>{supportStages.map(([title, copy, path, label]) => <li key={title}><div><h3>{title}</h3><p>{copy}</p><NextLink to={path} label={label} /></div></li>)}</ol>
      </div>
    </section>
    <section className="creative-wrap ct-block ct-split ct-product">
      <div><h2>Your next career could be in business analysis.</h2>
        <p>Business analysis brings together problem-solving, communication, analytical thinking, business understanding and technology.</p>
        <p>Whether your background is in healthcare, finance, administration, customer service or another profession, your existing experience could provide a valuable foundation for transitioning into business analysis.</p>
        <p>Through BA WorkXP, we provide practical training and workplace experience designed to bridge the gap between learning business analysis and performing the role.</p>
        <Link className="ct-button" to="/ba-workxp">Discover our business analysis training <ArrowUpRight aria-hidden="true" size={18} /></Link>
      </div>
      <MeetingPreviews className="ct-product__preview" showContext />
    </section>
    <section className="ct-block ct-neutral">
      <div className="creative-wrap">
        <h2 id="ct-stage-title">Where are you in your career transition?</h2>
        <EditorialTabs labelledBy="ct-stage-title" items={pathways.map(([label, copy, path, action]) => ({ label,
          content: <article className="ct-stage-panel"><Compass aria-hidden="true" /><h3>{label}</h3><p>{copy}</p><NextLink to={path} label={action} /></article>,
        }))} />
      </div>
    </section>
    <LearnerReviewSection title="How learners describe preparing for their next step" themeId="confidence" />
    <section className="ct-block ct-close">
      <div className="creative-wrap ct-split">
        <h2>Don’t just change your career. Prepare to succeed in it.</h2>
        <div><p>Your previous experience has value. With the right training, practical workplace exposure and professional development, you can build on that experience and work towards a successful career in business analysis.</p>
          <div className="ct-actions">
            <Link className="ct-button" to={careerTransitionEnquiry}>Start your career transition <ArrowUpRight aria-hidden="true" size={18} /></Link>
            <Link className="ct-button ct-button--secondary" to="/skills-gap-assessment">Assess your skills gaps <ArrowUpRight aria-hidden="true" size={18} /></Link>
          </div>
        </div>
      </div>
    </section>
  </main>;
}
