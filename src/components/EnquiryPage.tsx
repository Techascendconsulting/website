import { useState, type FormEvent } from 'react';
import { getCountries, getCountryCallingCode, isSupportedCountry, parsePhoneNumberFromString, type CountryCode } from 'libphonenumber-js';
import { Link, useSearchParams } from 'react-router-dom';
import { EditorialHero } from './Editorial';
import { Breadcrumbs } from './InteriorEditorial';
import { industries } from '../content/industries';
import { creativeAssets } from '../content/creativeAssets';
import { services } from '../content/services';
import { enquiryProviders, type Enquiry, type EnquiryAttribution, type EnquiryJourney } from '../content/enquiries';

const countryNames = new Intl.DisplayNames(['en-GB'], { type: 'region' });
const phoneCountries = getCountries()
  .map(code => ({ code, name: countryNames.of(code) ?? code, callingCode: getCountryCallingCode(code) }))
  .sort((first, second) => first.name.localeCompare(second.name, 'en-GB'));

const professionalQuestions = [
  { name: 'employmentStatus', title: 'Employment status', question: 'Are you currently working (employed, self-employed or contracting)?', options: ['Yes', 'No'] },
  { name: 'biggestChallenge', title: 'Biggest BA challenge', question: 'What is the biggest challenge holding you back in your Business Analyst journey?' },
  { name: 'previousTraining', title: 'Previous BA training', question: 'Have you completed any previous Business Analyst training or certifications?', options: ['Yes', 'No'] },
  { name: 'financialReadiness', title: 'Financial readiness', question: 'BA WorkXP is a premium, personalised career development programme, not free training or a low-cost course. If we confirm during your consultation that BA WorkXP is right for you, are you financially ready to invest now?', options: ['Yes', 'No', 'Not sure'] },
  { name: 'decisionReadiness', title: 'Decision readiness', question: 'If we establish during your consultation that BA WorkXP addresses your challenges and is the right fit for your career goals, are you ready to make a decision and take action to enrol?', options: ['Yes', 'No', 'Not sure'] },
];

export default function EnquiryPage({ journey, attribution }: { journey: EnquiryJourney; attribution: EnquiryAttribution }) {
  const [params] = useSearchParams();
  const [status, setStatus] = useState<'idle' | 'sending' | 'accepted' | 'error'>('idle');
  const [phoneCountry, setPhoneCountry] = useState<CountryCode | ''>('');
  const business = journey === 'business';
  const provider = enquiryProviders[journey];
  const sector = business ? industries.find(({ id }) => id === params.get('industry')) : undefined;
  const professionalInterest = params.get('interest') === 'ba-workxp' ? 'ba-workxp' : undefined;
  const serviceInterest = services.find(({ slug }) => slug === params.get('service'));
  const title = business ? 'Business enquiries' : 'Register your interest';
  const returnTo = business ? '/services' : '/professional-development';
  const returnLabel = business ? 'Explore consulting services' : 'Explore professional development';
  const inputClass = 'block w-full rounded-lg border border-slate-400 px-3 py-2 text-slate-950';

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!provider || status === 'sending' || status === 'accepted') return;
    const data = new FormData(event.currentTarget);
    const field = (name: string) => String(data.get(name) ?? '').trim();
    const details = {
      name: field('name'),
      email: field('email'),
      interest: business ? field('interest') || undefined : 'ba-workxp',
      marketingConsent: data.has('marketing'),
      privacyNoticeVersion: provider.privacyNoticeVersion,
      attribution,
    };
    const selectedCountry = field('phoneCountry');
    const parsedPhone = !business && isSupportedCountry(selectedCountry)
      ? parsePhoneNumberFromString(field('phone'), { defaultCountry: selectedCountry, extract: false })
      : undefined;
    const validPhone = parsedPhone?.isPossible() && isSupportedCountry(selectedCountry)
      && parsedPhone.countryCallingCode === getCountryCallingCode(selectedCountry);
    const enquiry: Enquiry = business
      ? { ...details, journey, organisation: field('organisation'), requirement: field('requirement'), industry: sector?.id }
      : {
        ...details,
        journey,
        phoneCountry: selectedCountry,
        phone: validPhone && parsedPhone ? parsedPhone.number : '',
        employmentStatus: field('employmentStatus'),
        biggestChallenge: field('biggestChallenge'),
        previousTraining: field('previousTraining'),
        financialReadiness: field('financialReadiness'),
        decisionReadiness: field('decisionReadiness'),
      };

    const missingAnswer = enquiry.journey === 'business'
      ? !enquiry.organisation || !enquiry.requirement
      : !enquiry.phone || professionalQuestions.some(({ name, options }) => (
        options ? !options.includes(field(name)) : !field(name)
      ));

    if (!details.name || !details.email || !data.has('privacy') || missingAnswer) {
      setStatus('error');
      return;
    }

    setStatus('sending');
    try {
      const result = await provider.submit(enquiry);
      setStatus(result.accepted === true ? 'accepted' : 'error');
    } catch {
      setStatus('error');
    }
  }

  return (
    <main className="min-h-[65vh] pt-20" data-practice={business ? 'business-enquiries' : 'professional-enquiries'}>
      <Breadcrumbs current={title} />
      <EditorialHero title={title} image={business ? creativeAssets.operations : creativeAssets.analyst}>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-slate-700">
          {business
            ? 'Tell us what you want to improve, where delivery is getting stuck or which capability your team needs.'
            : 'Tell us whether you’re starting out, building on previous training or strengthening your workplace experience.'}
        </p>
        {business && (
          <p className="mt-3 max-w-2xl leading-relaxed text-slate-700">
            If you need specialist expertise for a project or a temporary capacity gap, tell us which skills you need and when the work is due.
          </p>
        )}
        {business && (serviceInterest || sector) && (
          <p className="mt-4 font-semibold text-cobalt">{[serviceInterest?.name, sector?.name].filter(Boolean).join(' · ')}</p>
        )}
        {!business && professionalInterest && <p className="mt-4 font-semibold text-cobalt">BA WorkXP</p>}
      </EditorialHero>
      <div className="mx-auto max-w-7xl px-6 py-10">
        {!provider ? (
          <div className="max-w-xl border-l-4 border-cobalt bg-[#F3F6FA] p-5">
            <p className="font-semibold text-slate-900">Online enquiries are currently unavailable.</p>
            <p className="mt-2 leading-relaxed text-slate-700">
              {business ? 'You can still review the services and industry examples to identify the support that fits your requirements.' : 'You can still explore Professional Development and the public BA WorkXP product previews.'}
            </p>
          </div>
        ) : null}
        {status === 'accepted' ? (
          <p role="status">Your enquiry has been received.</p>
        ) : (!business || provider) && (
          <form onSubmit={submit} className={`max-w-xl space-y-4${provider ? '' : ' mt-6'}`}>
            <fieldset disabled={!provider || status === 'sending'} className="space-y-4">
              <label className="block">{business ? 'Name' : 'Full name'}<input name="name" autoComplete="name" maxLength={120} required className={inputClass} /></label>
              <label className="block">{business ? 'Email' : 'Email address'}<input name="email" type="email" autoComplete="email" maxLength={254} required className={inputClass} /></label>
              {business ? (
                <>
                  <label className="block">Organisation<input name="organisation" autoComplete="organization" maxLength={200} required className={inputClass} /></label>
                  <label className="block">Area of interest
                    <select name="interest" defaultValue={serviceInterest?.slug ?? ''} className={inputClass}>
                      <option value="">Select if known</option>
                      {services.map(({ slug, name }) => <option key={slug} value={slug}>{name}</option>)}
                    </select>
                  </label>
                  <label className="block">What would you like to discuss?<textarea name="requirement" rows={4} maxLength={1000} required className={inputClass} /></label>
                </>
              ) : (
                <>
                  <label className="block">Country or region for your phone number
                    <select name="phoneCountry" autoComplete="country" required value={phoneCountry} className={inputClass}
                      onChange={event => {
                        const code = event.target.value;
                        setPhoneCountry(isSupportedCountry(code) ? code : '');
                      }}>
                      <option value="" disabled>Select a country or region</option>
                      {phoneCountries.map(({ code, name, callingCode }) => <option key={code} value={code}>{name} (+{callingCode})</option>)}
                    </select>
                  </label>
                  <label className="block">Phone number
                    <input name="phone" type="tel" autoComplete="tel-national" maxLength={40} required disabled={!phoneCountry}
                      placeholder={phoneCountry ? `+${getCountryCallingCode(phoneCountry)}` : undefined} className={inputClass} />
                  </label>
                  {professionalQuestions.map(({ name, title, question, options }) => (
                    <label key={name} className="block space-y-1">
                      <span className="block font-semibold">{title}</span>
                      <span className="block">{question}</span>
                      {options ? (
                        <select name={name} defaultValue="" required className={inputClass}>
                          <option value="" disabled>Select an answer</option>
                          {options.map(option => <option key={option}>{option}</option>)}
                        </select>
                      ) : <textarea name={name} rows={4} maxLength={1000} required className={inputClass} />}
                    </label>
                  ))}
                </>
              )}
              {provider && (
                <>
                  <label className="flex items-start gap-2">
                    <input type="checkbox" name="privacy" required className="mt-1" />
                    <span>I have read the <a href={provider.privacyNoticeUrl} className="text-cobalt underline">privacy notice</a>.</span>
                  </label>
                  <label className="flex items-start gap-2">
                    <input type="checkbox" name="marketing" className="mt-1" />
                    <span>Send me marketing updates by email.</span>
                  </label>
                </>
              )}
              <button type="submit" className="rounded-xl bg-[#2457E6] px-5 py-3 font-semibold disabled:opacity-60">{status === 'sending' ? 'Sending…' : 'Send enquiry'}</button>
            </fieldset>
            {status === 'sending' && <p role="status" className="sr-only">Sending your enquiry.</p>}
            {status === 'error' && <p role="alert">We couldn’t submit your enquiry. Check the required fields and try again.</p>}
          </form>
        )}
        <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3 font-semibold text-cobalt">
          <Link to={returnTo} className="underline underline-offset-4">{returnLabel}</Link>
          <Link to={business ? '/industries' : '/ba-workxp'} className="underline underline-offset-4">{business ? 'Explore industries' : 'Discover BA WorkXP'}</Link>
          <Link to={business ? '/apply' : '/contact'} className="underline underline-offset-4">{business ? 'Professional enquiries' : 'Business enquiries'}</Link>
        </div>
      </div>
    </main>
  );
}
