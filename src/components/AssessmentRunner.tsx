import { privacyPath } from '../content/legal';
import { useState, type FormEvent } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { assessment, evaluateApprovedAssessment, isAssessmentAnswerValid, type DevelopmentProfile } from '../content/skillsAssessment';

export default function AssessmentRunner() {
  const questions = assessment.approvedContent?.questions ?? [];
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string | string[]>>({});
  const [profile, setProfile] = useState<DevelopmentProfile>();
  const [state, setState] = useState<'idle' | 'evaluating' | 'error'>('idle');
  const question = questions[step];

  if (!question) return null;

  function answer(value: string | string[]) {
    setAnswers((previous) => ({ ...previous, [question.id]: value }));
  }

  async function advance(event: FormEvent) {
    event.preventDefault();
    if (state === 'evaluating' || !isAssessmentAnswerValid(question, answers[question.id])) return;
    if (step < questions.length - 1) {
      setStep(step + 1);
      return;
    }
    setState('evaluating');
    try {
      const result = await evaluateApprovedAssessment(assessment, answers);
      if (!result) throw new Error('Assessment incomplete');
      setProfile(result);
      setState('idle');
    } catch {
      setState('error');
    }
  }

  if (profile) return <section className="skills-preview__panel" aria-labelledby="approved-profile-title">
    <h2 id="approved-profile-title">Your development profile</h2>
    <p>{profile.summary}</p>
    {([['Identified strengths', profile.strengths], ['Practical skills gaps', profile.gaps], ['Priority development areas', profile.priorities]] as const)
      .map(([heading, items]) => items.length > 0 && <div key={heading}><h3>{heading}</h3><ul className="skills-preview__indicators">{items.map((item) => <li key={item}>{item}</li>)}</ul></div>)}
    {profile.readinessIndicators.length > 0 && <div><h3>Workplace readiness indicators</h3><ul className="skills-preview__indicators">
      {profile.readinessIndicators.map(({ competencyId, label, evidence }) => <li key={competencyId}><strong>{label}</strong> {evidence}</li>)}
    </ul></div>}
    {profile.recommendations.length > 0 && <div><h3>Recommended next steps</h3><ul className="skills-preview__indicators">
      {profile.recommendations.map(({ label, detail, href }) => <li key={label}>{href?.startsWith('/') && !href.startsWith('//') ? <Link to={href}>{label}</Link> : <strong>{label}</strong>} {detail}</li>)}
    </ul></div>}
    <p>This professional development profile does not confer a recognised qualification or guarantee workplace readiness or employment.</p>
  </section>;

  const current = answers[question.id];
  return <form className="skills-preview__panel" onSubmit={advance}>
    <div className="skills-progress" role="progressbar" aria-label="Assessment progress" aria-valuenow={step + 1} aria-valuemin={0} aria-valuemax={questions.length}>
      <span style={{ width: `${(step + 1) / questions.length * 100}%` }} />
    </div>
    <p aria-live="polite">Question {step + 1} of {questions.length}</p>
    <p>Read our <Link className="font-semibold underline" to={privacyPath}>Privacy Policy</Link> before answering.</p>
    <fieldset className="skills-approved-question" key={question.id} disabled={state === 'evaluating'}>
      <legend>{question.prompt}</legend>
      {question.response === 'text'
        ? <label>Your answer<textarea value={typeof current === 'string' ? current : ''} onChange={(event) => answer(event.target.value)} /></label>
        : question.options.map(({ id, label }) => {
          const multiple = question.response === 'multiple';
          const selected = Array.isArray(current) ? current : [];
          return <label key={id}><input name={question.id} type={multiple ? 'checkbox' : 'radio'} checked={multiple ? selected.includes(id) : current === id}
            onChange={(event) => answer(multiple ? event.target.checked ? [...selected, id] : selected.filter((item) => item !== id) : id)} /> {label}</label>;
        })}
    </fieldset>
    {state === 'error' && <p role="alert">We couldn’t prepare your profile. Please try again.</p>}
    <div className="skills-actions">
      <button type="button" className="skills-button skills-button--secondary" disabled={!step || state === 'evaluating'} onClick={() => setStep(step - 1)}><ArrowLeft aria-hidden="true" size={18} /> Back</button>
      <button type="submit" className="skills-button" disabled={state === 'evaluating' || !isAssessmentAnswerValid(question, current)}>{state === 'evaluating' ? 'Preparing your profile…' : step === questions.length - 1 ? 'View your development profile' : 'Continue'} <ArrowRight aria-hidden="true" size={18} /></button>
    </div>
  </form>;
}
