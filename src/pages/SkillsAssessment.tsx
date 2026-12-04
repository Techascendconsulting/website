import LearnerReviewSection from '../components/LearnerReviewSection';
import { useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, BookOpen, Briefcase, Compass, ListChecks, Route, Target, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Breadcrumbs } from '../components/InteriorEditorial';
import AssessmentRunner from '../components/AssessmentRunner';
import EditorialTabs from '../components/EditorialTabs';
import { assessment, leadFields, skillsAssessmentPath } from '../content/skillsAssessment';
import './skills-assessment.css';

const trainingEnquiry = '/apply?interest=ba-workxp';

const challenges = [
  'You know business analysis concepts but struggle to apply them independently.',
  'You have completed projects during training but cannot confidently explain your experience during interviews.',
  'You understand stakeholder engagement but struggle to know what questions to ask.',
  'You know how to produce documentation but are unsure when, why or how to use it.',
  'You struggle to answer scenario-based interview questions.',
  'You are unsure what to do when presented with an unfamiliar business problem.',
  'You worry about how you would perform if you secured a BA job tomorrow.',
  'You keep attending interviews without receiving a job offer.',
];

const comparisons = [
  ['Stakeholders', 'Knowing what stakeholder engagement means', 'Knowing how to lead a productive stakeholder conversation'],
  ['Processes', 'Understanding process mapping', 'Investigating how a business process actually operates'],
  ['Requirements', 'Knowing what requirements are', 'Identifying and clarifying what the business genuinely needs'],
  ['Problem-solving', 'Understanding business problems', 'Investigating unfamiliar problems and evaluating possible responses'],
  ['User stories', 'Knowing how to write user stories', 'Understanding the business needs that should inform them'],
];

const profileAreas = [
  ['Overall development profile', 'A summary of what the approved assessment identifies.'],
  ['Identified strengths', 'Capabilities supported by evidence from the responses.'],
  ['Practical skills gaps', 'Areas where the answers suggest more practice would help.'],
  ['Workplace readiness indicators', 'Evidence by capability and where more evidence is needed.'],
  ['Priority development areas', 'The skills to focus on first.'],
  ['Recommended next steps', 'Relevant professional development, including BA WorkXP where appropriate.'],
];

export function SkillsAssessment() {
  const [challengesSelected, setChallengesSelected] = useState<number[]>([]);
  return <main className="skills-page pt-20">
    <Breadcrumbs current="Skills Gap Assessment" parents={[{ label: 'Professional Development', to: '/professional-development' }]} />
    <section className="skills-hero">
      <div className="creative-wrap skills-split">
        <div>
          <p className="skills-eyebrow">Skills Gap Assessment</p>
          <h1>What’s standing between you and your first business analyst job?</h1>
          <p>You’ve completed your business analysis training, gained qualifications and perhaps even attended several interviews. But securing a BA job is proving more difficult than you expected.</p>
          <p>Our Skills Gap Assessment helps you identify the gaps between what you currently know, what you can practically do and what employers expect from a business analyst.</p>
          <p>Understand where you need further development and take the next step towards your career goals.</p>
          <div className="skills-actions">
            <a className="skills-button" href="#skills-challenges">Discover your skills gaps <ArrowDown aria-hidden="true" size={18} /></a>
            <Link className="skills-button skills-button--secondary" to={trainingEnquiry}>Register your interest in training <ArrowUpRight aria-hidden="true" size={18} /></Link>
          </div>
        </div>
        <div className="skills-hero__visual" aria-hidden="true">
          <div className="skills-hero__line" />
          <div><BookOpen /><span>What you know</span></div>
          <div><Target /><span>What you can do</span></div>
          <div><Briefcase /><span>What the role expects</span></div>
        </div>
      </div>
    </section>

    <section className="creative-wrap skills-block skills-split" id="skills-challenges" aria-labelledby="skills-challenges-title">
      <div>
        <h2 id="skills-challenges-title">You’ve completed the training. So what’s missing?</h2>
        <p>Completing training is one milestone. Workplace readiness takes practice in applying what you know, explaining your decisions and deciding what to do when the situation is unfamiliar.</p>
        <p>Mark any challenges that sound familiar. Your selections stay on this page and do not produce a result.</p>
      </div>
      <div className="skills-challenges" role="group" aria-label="Challenges you recognise">
        {challenges.map((challenge, index) => <button key={challenge} type="button" aria-pressed={challengesSelected.includes(index)} onClick={() => setChallengesSelected((previous) => previous.includes(index) ? previous.filter((item) => item !== index) : [...previous, index])}>
          <span aria-hidden="true" />{challenge}
        </button>)}
      </div>
    </section>

    <section className="skills-block skills-neutral" id="skills-categories" aria-labelledby="skills-categories-title">
      <div className="creative-wrap">
        <h2 id="skills-categories-title">Understand where you are. Identify what needs to improve.</h2>
        <EditorialTabs labelledBy="skills-categories-title" items={assessment.competencies.map(([id, label, description]) => ({
          label,
          content: <article key={id} className="skills-category-panel"><Compass aria-hidden="true" /><h3>{label}</h3><p>{description}</p></article>,
        }))} />
      </div>
    </section>

    <section className="creative-wrap skills-block" aria-labelledby="skills-compare-title">
      <h2 id="skills-compare-title">From knowing a technique to using it at work.</h2>
      <EditorialTabs labelledBy="skills-compare-title" orientation="horizontal" items={comparisons.map(([label, theory, practice]) => ({
        label,
        content: <div className="skills-comparison">
          <div><BookOpen aria-hidden="true" /><h3>Knowing the theory</h3><p>{theory}</p></div>
          <ArrowRight className="skills-comparison__arrow" aria-hidden="true" />
          <div><Users aria-hidden="true" /><h3>Applying it in the workplace</h3><p>{practice}</p></div>
        </div>,
      }))} />
    </section>

    {assessment.approvedContent?.questions.length ? <section className="skills-block skills-neutral" id="skills-journey">
      <div className="creative-wrap"><h2>Take the assessment</h2><AssessmentRunner /></div>
    </section> : <section className="skills-block skills-neutral" id="skills-journey">
      <div className="creative-wrap skills-split">
        <div><h2>Preview the assessment journey.</h2><p>The assessment is being prepared. You can explore how the journey and development profile will work.</p></div>
        <div className="skills-actions">
          <Link className="skills-button" to={skillsAssessmentPath + '/preview'}>Preview the assessment <ArrowUpRight aria-hidden="true" size={18} /></Link>
          <Link className="skills-button skills-button--secondary" to={skillsAssessmentPath + '/results-preview'}>Preview the results layout <ArrowUpRight aria-hidden="true" size={18} /></Link>
        </div>
      </div>
    </section>}

    <LearnerReviewSection title="How learners describe building practical understanding" themeId="practical-training" />
    <section className="creative-wrap skills-block skills-split" id="skills-help">
      <h2>Identifying the gap is only the beginning.</h2>
      <div>
        <p>Understanding what is holding you back is an important step towards securing your first business analyst job.</p>
        <p>Through BA WorkXP, our flagship practical business analysis training and workplace experience platform, we help aspiring business analysts address the gap between traditional training and workplace expectations.</p>
        <p>Develop the practical understanding, experience and confidence you need to pursue a business analyst career and prepare for the responsibilities of the role.</p>
        <div className="skills-actions">
          <Link className="skills-button" to={trainingEnquiry}>Register your interest in training <ArrowUpRight aria-hidden="true" size={18} /></Link>
          <Link className="skills-button skills-button--secondary" to="/ba-workxp">Discover how BA WorkXP can help <ArrowUpRight aria-hidden="true" size={18} /></Link>
        </div>
        <p>Have a question before you register? <Link className="font-semibold text-cobalt underline underline-offset-4" to="/contact-us">Contact us</Link>.</p>
      </div>
    </section>
  </main>;
}

export function SkillsAssessmentPreview({ results = false }: { results?: boolean }) {
  const [step, setStep] = useState(0);
  const [area, setArea] = useState(0);
  const [, label, description] = assessment.formats[step];
  return <main className="skills-page pt-20">
    <Breadcrumbs current={results ? 'Results preview' : 'Assessment preview'} parents={[{ label: 'Skills Gap Assessment', to: skillsAssessmentPath }]} />
    <section className="skills-block skills-neutral">
      <div className="creative-wrap">
        <p className="skills-eyebrow">Design preview</p>
        <h1>{results ? 'Your development profile' : 'Business analysis assessment'}</h1>
        <p>{results ? 'Explore the kinds of feedback the profile will show once the assessment is available. This preview contains no personal results.' : 'Explore the planned question formats. The assessment is currently closed while the content and evaluation rules are being approved.'}</p>
        {results ? <div className="skills-preview skills-split">
          <div className="skills-profile" role="group" aria-label="Development profile sections">
            {profileAreas.map(([title], index) => <button type="button" key={title} aria-pressed={index === area} onClick={() => setArea(index)}>{title}<ArrowRight aria-hidden="true" size={17} /></button>)}
          </div>
          <div className="skills-preview__panel" role="status" aria-atomic="true">
            <div className="skills-preview__content" key={area}>
              <Target aria-hidden="true" />
              <h2>{profileAreas[area][0]}</h2><p>{profileAreas[area][1]}</p>
              {area === 3 && <ul className="skills-preview__indicators">{assessment.competencies.map(([id, name]) => <li key={id}>{name}<span>Awaiting evidence</span></li>)}</ul>}
            </div>
          </div>
        </div> : <div className="skills-preview skills-preview__panel">
          <div className="skills-progress" role="progressbar" aria-label="Question format preview progress" aria-valuenow={step + 1} aria-valuemin={0} aria-valuemax={assessment.formats.length}>
            <span style={{ width: `${(step + 1) / assessment.formats.length * 100}%` }} />
          </div>
          <div role="status" aria-atomic="true"><p>Format {step + 1} of {assessment.formats.length}</p>
            <div className="skills-preview__content" key={label}><ListChecks aria-hidden="true" /><h2>{label}</h2><p>{description}</p></div>
          </div>
          <div className="skills-actions">
            <button type="button" className="skills-button skills-button--secondary" disabled={step === 0} onClick={() => setStep(step - 1)}><ArrowLeft aria-hidden="true" size={18} /> Previous format</button>
            {step < assessment.formats.length - 1
              ? <button type="button" className="skills-button" onClick={() => setStep(step + 1)}>Next format <ArrowRight aria-hidden="true" size={18} /></button>
              : <Link className="skills-button" to={skillsAssessmentPath + '/results-preview'}>View results layout <ArrowRight aria-hidden="true" size={18} /></Link>}
          </div>
        </div>}
        {results && <p>This assessment is designed for professional development. It does not confer a recognised qualification or guarantee workplace readiness or employment.</p>}
      </div>
    </section>
    <section className="creative-wrap skills-block skills-split">
      <div><h2>Proposed enquiry and qualification flow</h2><p>After reviewing their profile, participants could choose to share their details and development needs. Tech Ascend would review suitability before inviting someone to a consultation. This preview does not collect or send information.</p>
        <div className="skills-actions">
          <Link to={trainingEnquiry} className="skills-button">Register your interest in training <ArrowUpRight aria-hidden="true" size={18} /></Link>
          <Link to="/contact-us" className="skills-button skills-button--secondary">Ask us a question <ArrowUpRight aria-hidden="true" size={18} /></Link>
        </div>
      </div>
      <ul className="skills-preview__indicators">{leadFields.map((field) => <li key={field}><Route size={17} aria-hidden="true" />{field}</li>)}</ul>
    </section>
  </main>;
}
