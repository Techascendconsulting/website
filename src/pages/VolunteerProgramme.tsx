import { baWorkXpUrl } from '../content/baWorkXp';
import { skillsAssessmentPath } from '../content/skillsAssessment';
import { useEffect, useState } from 'react';
import { ArrowDown, ArrowUpRight, GitBranch, MessagesSquare, Workflow } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { volunteerEnquiryPath, volunteerProgrammeName } from '../content/volunteerProgramme';
import workshop from '../assets/volunteer-workshop.webp';
import './volunteer-programme.css';

const examples = [
  { title: 'Understand a recurring delay', icon: Workflow, challenge: 'Work stalls between teams and nobody can see where the queue starts.', activity: 'Explore how requests move through the business and compare where delays occur.' },
  { title: 'Clarify a business need', icon: MessagesSquare, challenge: 'Teams describe the same problem differently and disagree on what should change.', activity: 'Gather perspectives and explore which needs the proposed change should address.' },
  { title: 'Explore a process change', icon: GitBranch, challenge: 'A manual process takes up staff time, but the team is unsure which parts need changing.', activity: 'Examine the existing process, including its exceptions, before considering options.' },
];

const skills = ['Business analysis knowledge and practical application', 'Stakeholder engagement and communication', 'Business problem investigation', 'Analytical and critical thinking', 'Understanding of project delivery', 'Independent decision-making', 'Workplace readiness', 'Interview readiness'];

export default function VolunteerProgramme() {
  const { hash } = useLocation();
  useEffect(() => {
    if (hash === '#assess-your-skills') document.getElementById('assess-your-skills')?.scrollIntoView();
  }, [hash]);
  const [active, setActive] = useState(0);
  const example = examples[active];

  return (
    <main className="vp">
      <section className="vp-hero">
        <div className="creative-wrap vp-hero__grid">
          <div>
            <p className="vp-kicker">{volunteerProgrammeName}</p>
            <h1>Bring a real challenge. <em>Give talent room to grow.</em></h1>
            <p>Have a genuine project or operational challenge? Help Tech Ascend explore whether it could offer suitable workplace experience for aspiring business analysts through BA WorkXP.</p>
            <div className="flex flex-wrap gap-3">
              <Link className="vp-button" to={volunteerEnquiryPath}>Discuss a potential project <ArrowUpRight aria-hidden="true" /></Link>
              <Link className="vp-button vp-button--secondary" to="/contact">Business enquiries <ArrowUpRight aria-hidden="true" /></Link>
            </div>
          </div>
          <figure className="vp-hero__image">
            <img src={workshop} alt="Two colleagues reviewing a workflow on a glass wall" width={1280} height={853} fetchPriority="high" />
            <figcaption><span>Business challenge</span><span aria-hidden="true">→</span><span>Workplace experience</span></figcaption>
          </figure>
        </div>
      </section>

      <section className="creative-wrap vp-examples">
        <p className="vp-kicker">Illustrative project ideas</p>
        <h2>What could your project involve?</h2>
        <div className="vp-challenges" role="group" aria-label="Illustrative business challenges">
          {examples.map(({ title, icon: Icon }, index) => (
            <button key={title} type="button" aria-pressed={index === active} onClick={() => setActive(index)}>
              <Icon aria-hidden="true" /> {title}
            </button>
          ))}
        </div>
        <div className="vp-example" aria-live="polite" aria-atomic="true">
          <p><strong>The challenge</strong>{example.challenge}</p>
          <p><strong>Possible analysis activity</strong>{example.activity}</p>
        </div>
      </section>

      <section className="vp-journey">
        <div className="creative-wrap vp-journey__grid">
          <div>
            <p className="vp-kicker">From a challenge to a possible placement</p>
            <h2>How businesses and developing analysts could connect.</h2>
          </div>
          <ol>
            <li><h3>Tell us what your business is facing</h3><p>Describe the work, its boundaries and who could provide business context.</p></li>
            <li><h3>Explore suitability with Tech Ascend</h3><p>Consider the work, supervision, access, confidentiality and participation arrangements.</p></li>
            <li><h3>Agree whether to proceed</h3><p>Any participation depends on an approved programme model, a suitable project and agreed arrangements.</p></li>
          </ol>
        </div>
      </section>

      <section className="creative-wrap vp-benefits" aria-label="Potential benefits">
        <article><h2>For businesses</h2><p>Explore a defined business challenge and contribute to the development of aspiring analysts. Consider this for work your team can support without relying on participant availability or outputs.</p></article>
        <article><h2>For aspiring analysts</h2><p>Develop practical capability by applying business analysis knowledge to a suitable workplace challenge. Programme participants take part as developing analysts. These potential contributions to real organisational projects are separate from BA WorkXP’s simulated training and are subject to project suitability, availability and agreed participation arrangements.</p><Link to={baWorkXpUrl}>Discover BA WorkXP <ArrowUpRight aria-hidden="true" size={17} /></Link></article>
      </section>

      <section className="vp-skills">
        <div className="creative-wrap vp-skills__grid">
          <div>
            <p className="vp-kicker">Skills Gap Assessment</p>
            <h2>Identify the skills standing between you and your next career opportunity.</h2>
            <p>Completing business analysis training does not always mean you are ready for the workplace.</p>
            <p>Many aspiring business analysts struggle to secure employment because they have gaps in their practical knowledge, workplace understanding and ability to apply what they have learned.</p>
            <p>Our Skills Gap Assessment helps you identify these gaps, understand where you need further development and make informed decisions about your next steps.</p>
            <a className="vp-button" href="#assess-your-skills">Assess your skills <ArrowDown aria-hidden="true" /></a>
          </div>
          <div>
            <h3>Do you know what is holding you back?</h3>
            <p>You may have completed your business analysis training, obtained certifications and worked on training projects, yet still find yourself:</p>
            <ul>
              <li>Struggling to answer scenario-based interview questions.</li>
              <li>Unsure how to approach unfamiliar business problems.</li>
              <li>Finding it difficult to explain your practical experience.</li>
              <li>Lacking confidence when working with stakeholders.</li>
              <li>Unsure what to do independently on a business change project.</li>
              <li>Attending interviews without securing a job.</li>
            </ul>
            <p>The solution may not be another certification or another traditional training course. It may be understanding and addressing the specific gaps in your practical capabilities.</p>
          </div>
          <div className="vp-checklist" id="assess-your-skills" tabIndex={-1}>
            <fieldset>
              <legend>What we help you assess</legend>
              <p>Choose the areas you want to develop. Your selections stay on this page.</p>
              <div>{skills.map((skill) => <label key={skill}><input type="checkbox" />{skill}.</label>)}</div>
            </fieldset>
          </div>
          <div>
            <h3>Build a clearer professional development plan</h3>
            <p>Understanding your skills gaps is the first step towards addressing them.</p>
            <p>Identify your development priorities and discover how Tech Ascend's practical training and workplace experience programmes can help you become better prepared for your next career opportunity.</p>
            <a className="vp-button" href="#assess-your-skills">Start your skills gap assessment <ArrowUpRight aria-hidden="true" /></a>
            <p><Link to={skillsAssessmentPath} className="underline font-semibold">Explore the dedicated Skills Gap Assessment</Link></p>
          </div>
        </div>
      </section>

      <section className="creative-wrap vp-enquire">
        <div><p className="vp-kicker">For organisations</p><h2>Could your project be a fit?</h2><p>Participation is subject to project suitability, agreed arrangements, confidentiality, data protection and applicable employment legislation. The programme is pending operational approval, and submissions are currently closed.</p></div>
        <Link className="vp-button" to={volunteerEnquiryPath}>View the programme enquiry <ArrowUpRight aria-hidden="true" /></Link>
      </section>
    </main>
  );
}
