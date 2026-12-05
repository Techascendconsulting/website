import { legalEmail, privacyPath } from '../content/legal';
import { useRef, useState, type FormEvent } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, Check, Plus } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { EditorialHero } from './Editorial';
import { Breadcrumbs } from './InteriorEditorial';
import { businessCategories, contactQuestions, projectCategories, projectQuestions, serviceCategory, talentQuestions, type BusinessCategory, type BusinessQuestion } from '../content/businessEnquiries';
import { enquiryProviders, type EnquiryAttribution } from '../content/enquiries';
import { industries } from '../content/industries';
import { services } from '../content/services';
import { creativeAssets } from '../content/creativeAssets';
import { projectFields, volunteerProgrammeSlug, type VolunteerProject } from '../content/volunteerProgramme';
import './business-enquiry.css';

// These routes need independent operating approval even after the provider is connected.
const talentIntakeApproved: boolean = false;
const volunteerIntakeApproved: boolean = false;

function Field({ question, value, onChange }: { question: BusinessQuestion; value: string; onChange: (value: string) => void }) {
  const { name, label, type, options, optional, autoComplete } = question;
  const field = { name, value, required: !optional, onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => onChange(event.target.value) };
  return <label className={type === 'textarea' ? 'business-enquiry__wide' : undefined}>
    {label}{optional && <small> (optional)</small>}
    {options ? <select {...field}><option value="">Select an option</option>{options.map((option) => <option key={option}>{option}</option>)}</select>
      : type === 'textarea' ? <textarea {...field} rows={3} maxLength={1500} />
      : <input {...field} type={type ?? 'text'} autoComplete={autoComplete} maxLength={250} min={type === 'number' ? 1 : undefined} />}
  </label>;
}

function BusinessEnquiry({ attribution, search }: { attribution: EnquiryAttribution; search: string }) {
  const params = new URLSearchParams(search);
  const existingService = services.find(({ slug }) => slug === params.get('service'));
  const existingIndustry = industries.find(({ id }) => id === params.get('industry'));
  const preselection = params.get('interest') ?? params.get('category');
  const matchedCategory = businessCategories.find(([id]) => id === preselection)?.[0];
  const initialCategory = matchedCategory ?? (existingService && (serviceCategory[existingService.slug] ?? 'consulting'));
  const [selected, setSelected] = useState<BusinessCategory[]>(initialCategory ? [initialCategory] : []);
  const [answers, setAnswers] = useState<Record<string, string>>({ services: existingService?.name ?? '', industry: existingIndustry?.name ?? '' });
  const [step, setStep] = useState(0);
  const [status, setStatus] = useState<'idle' | 'sending' | 'accepted' | 'error'>('idle');
  const heading = useRef<HTMLHeadingElement>(null);
  const volunteer = selected.includes(volunteerProgrammeSlug);
  const talent = selected.includes('talent');
  const project = selected.some((category) => projectCategories.has(category));
  const gated = (talent && !talentIntakeApproved) || (volunteer && !volunteerIntakeApproved);
  const provider = gated ? undefined : enquiryProviders.business;
  const volunteerQuestions: BusinessQuestion[] = [
    { name: 'volunteerChallenge', label: 'Business challenge or project description', type: 'textarea' },
    ...projectFields.filter(({ name }) => name !== 'industry' && name !== 'companySize' && name !== 'phone')
      .map(({ name, label, options }) => ({ name: 'volunteer_' + name, label, options: options.length ? options : undefined })),
  ];
  const extraQuestions: BusinessQuestion[] = selected.filter((category) => ['workforce', 'partnerships', 'other'].includes(category)).map((category) => ({
    name: category,
    label: { workforce: 'What skills would you like your team to develop?', partnerships: 'What kind of partnership would you like to discuss?', other: 'What would you like us to know?' }[category as 'workforce' | 'partnerships' | 'other'],
    type: 'textarea',
  }));
  const groups = [
    ...(talent ? [{ title: 'Talent requirements', questions: talentQuestions }] : []),
    ...(project ? [{ title: 'Project requirements', questions: projectQuestions }] : []),
    ...(volunteer ? [{ title: 'Volunteer programme project', questions: volunteerQuestions }] : []),
    ...(extraQuestions.length ? [{ title: 'Additional requirements', questions: extraQuestions }] : []),
    { title: 'Company and contact information', questions: contactQuestions.map((question) => volunteer && question.name === 'phone' ? { ...question, optional: false } : question) },
  ];
  const current = groups[step - 1];
  const finalStep = step === groups.length;
  const answer = (name: string) => (answers[name] ?? '').trim();
  const advance = (next: number) => {
    setStep(next);
    setStatus('idle');
    window.requestAnimationFrame(() => heading.current?.focus());
  };
  function toggle(category: BusinessCategory) {
    setSelected((previous) => previous.includes(category)
      ? previous.filter((item) => item !== category)
      : [...previous, category]);
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === 'sending' || status === 'accepted') return;
    if (!finalStep) {
      advance(step + 1);
      return;
    }
    if (!provider || !selected.length) return;
    const consent = new FormData(event.currentTarget);
    if (!consent.has('privacy') || groups.some(({ questions }) => questions.some(({ name, optional }) => !optional && !answer(name)))) {
      setStatus('error');
      return;
    }
    const requirements = groups.slice(0, -1).flatMap(({ questions }) => questions);
    const volunteerProject = volunteer ? Object.fromEntries(projectFields.map(({ name }) => [
      name, answer(['industry','companySize','phone'].includes(name) ? name : 'volunteer_' + name),
    ])) as VolunteerProject : undefined;
    setStatus('sending');
    try {
      const result = await provider.submit({
        journey: 'business', name: answer('name'), email: answer('email'), organisation: answer('organisation'),
        interest: existingService?.slug ?? selected[0], industry: existingIndustry && existingIndustry.name === answer('industry') ? existingIndustry.id : answer('industry'),
        requirement: answer('challenge') || answer('volunteerChallenge') || requirements.map(({ name }) => answer(name)).filter(Boolean).join(' · '),
        categories: selected, companySize: answer('companySize'), phone: answer('phone'),
        businessAnswers: Object.fromEntries(requirements.map(({ name }) => [name, answer(name)])),
        ...(volunteerProject && { volunteerProject }), attribution,
        privacyNoticeVersion: provider.privacyNoticeVersion, marketingConsent: consent.has('marketing'),
      });
      setStatus(result.accepted ? 'accepted' : 'error');
    } catch {
      setStatus('error');
    }
  }

  return <main className="business-enquiry min-h-[65vh] pt-20" data-practice="business-enquiries">
    <Breadcrumbs current="Business enquiries" />
    <EditorialHero title="Let's talk about your business needs." image={creativeAssets.operations}>
      <p>Whether you need specialist talent to strengthen your team, consulting expertise to solve a business challenge or support delivering a technology or transformation project, Tech Ascend can help.</p>
      <p>Tell us about your organisation, your objectives and the support you need.</p>
      <a className="business-enquiry__action" href="#business-support">Choose the support you need <ArrowDown aria-hidden="true" size={18} /></a>
    </EditorialHero>

    <section className="creative-wrap business-enquiry__workspace" id="business-support" aria-labelledby="business-form-title">
      <aside>
        <h2 id="business-form-title">Tell us what you need</h2>
        <p>Every business has different challenges, priorities and resource requirements. Share your requirements with us so we can explore the most appropriate way to support your organisation.</p>
        {(existingService || existingIndustry) && <p className="business-enquiry__context">{[existingService?.name, existingIndustry?.name].filter(Boolean).join(' · ')}</p>}
        <p className="business-enquiry__notice" role="status">{!provider ? 'Online submissions are currently unavailable. You can check what information we need here. Your answers stay on this page and are cleared when you leave.' : 'Choose all the types of support that apply to your organisation.'}</p>
        {!provider && <p>To enquire directly, email <a className="font-semibold underline" href={`mailto:${legalEmail}`}>{legalEmail}</a>.</p>}
        <p>Read our <Link className="font-semibold underline" to={privacyPath}>Privacy Policy</Link> before sharing personal information.</p>
      </aside>
      <div className="business-enquiry__panel">
        {status === 'accepted' ? <p role="status">Your enquiry has been received.</p> : <>
          <div key={step} className="business-enquiry__stage">
            {step > 0 && <p className="business-enquiry__progress">Step {step + 1} of {groups.length + 1}</p>}
            <h2 id="business-enquiry-step" ref={heading} tabIndex={-1}>{current?.title ?? 'How can we help your business?'}</h2>
            {step === 0 ? <>
              <p>Choose one or more options.</p>
              <div className="business-enquiry__choices" role="group" aria-label="Types of business support">
                {businessCategories.map(([id, title, description]) => (
                  <button key={id} type="button" aria-pressed={selected.includes(id)} onClick={() => toggle(id)}>
                    <span><strong>{title}</strong>{description && <small>{description}</small>}</span>
                    {selected.includes(id) ? <Check aria-hidden="true" size={19} /> : <Plus aria-hidden="true" size={19} />}
                  </button>
                ))}
              </div>
              <button type="button" className="business-enquiry__action" disabled={!selected.length} onClick={() => advance(1)}>Continue <ArrowRight aria-hidden="true" size={18} /></button>
            </> : <form onSubmit={submit} noValidate={!provider}>
              <fieldset className="business-enquiry__fields" aria-labelledby="business-enquiry-step" disabled={status === 'sending'}>
                {current.questions.map((question) => <Field key={question.name} question={question} value={answers[question.name] ?? ''} onChange={(value) => setAnswers((previous) => ({ ...previous, [question.name]: value }))} />)}
                {finalStep && provider && <>
                  <label className="business-enquiry__consent"><input type="checkbox" name="privacy" required /> <span>I have read the <a href={provider.privacyNoticeUrl}>privacy notice</a>.</span></label>
                  <label className="business-enquiry__consent"><input type="checkbox" name="marketing" /> Send me marketing updates by email.</label>
                </>}
              </fieldset>
              {finalStep && !provider && <p>This form does not send your answers. Email us to discuss your requirements.</p>}
              {status === 'error' && <p role="alert">We couldn’t submit your enquiry. Check the required fields and try again.</p>}
              <div className="business-enquiry__actions">
                <button type="button" disabled={status === 'sending'} onClick={() => advance(step - 1)}><ArrowLeft aria-hidden="true" size={18} /> Back</button>
                {finalStep && !provider ? <a className="business-enquiry__action" href={`mailto:${legalEmail}?subject=Business%20enquiry`}>Email your enquiry <ArrowRight aria-hidden="true" size={18} /></a> : <button type="submit" className="business-enquiry__action" disabled={status === 'sending'}>{finalStep ? status === 'sending' ? 'Sending…' : 'Send enquiry' : 'Continue'} <ArrowRight aria-hidden="true" size={18} /></button>}
              </div>
            </form>}
          </div>
        </>}
      </div>
    </section>
  </main>;
}

export default function BusinessEnquiryPage({ attribution }: { attribution: EnquiryAttribution }) {
  const { search } = useLocation();
  return <BusinessEnquiry key={search} search={search} attribution={attribution} />;
}
