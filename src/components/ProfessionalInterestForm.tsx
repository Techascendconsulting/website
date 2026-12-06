import { baWorkXpUrl } from '../content/baWorkXp';
import { legalEmail, privacyPath } from '../content/legal';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { getCountries, getCountryCallingCode, isSupportedCountry, type CountryCode } from 'libphonenumber-js';
import { Link } from 'react-router-dom';
import { professionalQuestions } from '../content/professionalQuestions';
import './professional-interest-form.css';

const countryNames = new Intl.DisplayNames(['en-GB'], { type: 'region' });
const phoneCountries = getCountries()
  .map(code => ({ code, name: countryNames.of(code) ?? code, callingCode: getCountryCallingCode(code) }))
  .sort((first, second) => first.name.localeCompare(second.name, 'en-GB'));
const steps = ['Contact details', 'Your BA experience', 'Readiness'];

export default function ProfessionalInterestForm({ status, onSubmit, privacyNoticeUrl, careerTransition = false }: {
  status: 'idle' | 'sending' | 'accepted' | 'error';
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  privacyNoticeUrl?: string;
  careerTransition?: boolean;
}) {
  const [step, setStep] = useState(0);
  const [phoneCountry, setPhoneCountry] = useState<CountryCode | ''>('');
  const heading = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);
  const last = step === steps.length - 1;

  useEffect(() => {
    if (moved.current) heading.current?.focus();
  }, [step, status]);

  function advance(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (privacyNoticeUrl) {
      const current = event.currentTarget.querySelector(':scope > fieldset:not([hidden])');
      const invalid = current?.querySelector<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>(':is(input, select, textarea):invalid');
      if (invalid && !invalid.reportValidity()) return;
    }
    if (!last) {
      moved.current = true;
      setStep(step + 1);
    } else if (privacyNoticeUrl) {
      onSubmit(event);
    }
  }

  return (
    <main className="interest-page pt-20">
      <div className="interest-page__layout creative-wrap">
        <header className="interest-page__intro">
          <p className="interest-page__brand">{careerTransition ? 'Career Transition · BA WorkXP' : 'BA WorkXP'}</p>
          <h1>Register your interest</h1>
          <p>Tell us whether you’re starting out, building on previous training or strengthening your workplace experience.</p>
          <Link to={baWorkXpUrl}>Discover BA WorkXP <ArrowRight size={17} aria-hidden="true" /></Link>
        </header>
        <div className="interest-card">
          {status === 'accepted' ? (
            <h2 ref={heading} tabIndex={-1} className="interest-card__title">Your enquiry has been received.</h2>
          ) : (
            <>
              <ol className="interest-steps" aria-label="Registration progress">
                {steps.map((label, index) => (
                  <li key={label} aria-current={step === index ? 'step' : undefined} data-complete={index < step}>
                    <span aria-hidden="true">{index < step ? <Check size={16} /> : index + 1}</span>
                    <span>{label}</span>
                  </li>
                ))}
              </ol>
              <form noValidate onSubmit={advance}>
                <h2 className="interest-card__title" ref={heading} tabIndex={-1}>{steps[step]}</h2>
                {!privacyNoticeUrl && <p>Online registration is currently unavailable. This form does not send your answers. To enquire, email <a className="font-semibold underline" href={`mailto:${legalEmail}`}>{legalEmail}</a>.</p>}
                <p>Read our <Link className="font-semibold underline" to={privacyPath}>Privacy Policy</Link> before sharing personal information.</p>
                <fieldset hidden={step !== 0} disabled={status === 'sending'} className="interest-fields">
                  <label>Full name<input name="name" autoComplete="name" maxLength={120} required /></label>
                  <label>Email address<input name="email" type="email" autoComplete="email" maxLength={254} required /></label>
                  <div className="interest-phone">
                    <label>Country or region for your phone number
                      <select name="phoneCountry" autoComplete="country" required value={phoneCountry} onChange={event => {
                        const code = event.target.value;
                        setPhoneCountry(isSupportedCountry(code) ? code : '');
                      }}>
                        <option value="" disabled>Select a country or region</option>
                        {phoneCountries.map(({ code, name, callingCode }) => <option key={code} value={code}>{name} (+{callingCode})</option>)}
                      </select>
                    </label>
                    <label>Phone number
                      <input name="phone" type="tel" autoComplete="tel-national" maxLength={40} required disabled={!phoneCountry}
                        placeholder={phoneCountry ? `+${getCountryCallingCode(phoneCountry)}` : 'Select your country first'} />
                    </label>
                  </div>
                </fieldset>
                {[1, 2].map(group => (
                  <fieldset key={group} hidden={step !== group} disabled={status === 'sending'} className="interest-fields">
                    {professionalQuestions.slice(group === 1 ? 0 : 3, group === 1 ? 3 : undefined).map(({ name, title, question, options }) => (
                      options ? (
                        <fieldset className="interest-question" key={name}>
                          <legend><strong>{title}</strong><span>{question}</span></legend>
                          <div className="interest-choices">
                            {options.map(option => (
                              <label key={option}><input name={name} required type="radio" value={option} /><span>{option}</span></label>
                            ))}
                          </div>
                        </fieldset>
                      ) : (
                        <label key={name}><strong>{title}</strong><span>{question}</span>
                          <textarea name={name} rows={4} maxLength={1000} required />
                        </label>
                      )
                    ))}
                    {group === 2 && privacyNoticeUrl && (
                      <div className="interest-consents">
                        <label><input type="checkbox" name="privacy" required /><span>I have read the <a href={privacyNoticeUrl}>privacy notice</a>.</span></label>
                        <label><input type="checkbox" name="marketing" /><span>Send me marketing updates by email.</span></label>
                      </div>
                    )}
                  </fieldset>
                ))}
                {status === 'error' && <p className="interest-error" role="alert">We couldn’t submit your enquiry. Check the required fields and try again.</p>}
                <div className="interest-actions">
                  {step > 0 && <button type="button" className="interest-back" disabled={status === 'sending'} onClick={() => {
                    moved.current = true;
                    setStep(step - 1);
                  }}><ArrowLeft size={16} aria-hidden="true" /> Back</button>}
                  {last && !privacyNoticeUrl
                    ? <a className="interest-next" href={`mailto:${legalEmail}?subject=BA%20WorkXP%20enquiry`}>Email your enquiry <ArrowRight size={17} aria-hidden="true" /></a>
                    : <button type="submit" className="interest-next" disabled={status === 'sending'}>
                        {last ? status === 'sending' ? 'Sending…' : 'Send enquiry' : 'Continue'}
                        <ArrowRight size={17} aria-hidden="true" />
                      </button>}
                </div>
                {status === 'sending' && <p role="status" className="sr-only">Sending your enquiry.</p>}
              </form>
            </>
          )}
        </div>
      </div>
    </main>
  );
}
