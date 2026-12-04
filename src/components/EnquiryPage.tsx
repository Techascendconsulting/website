import { useState, type FormEvent } from 'react';
import { getCountryCallingCode, isSupportedCountry, parsePhoneNumberFromString } from 'libphonenumber-js';
import { Link, useSearchParams } from 'react-router-dom';
import { EditorialHero } from './Editorial';
import { Breadcrumbs } from './InteriorEditorial';
import ProfessionalInterestForm from './ProfessionalInterestForm';
import { professionalQuestions } from '../content/professionalQuestions';
import { industries } from '../content/industries';
import { creativeAssets } from '../content/creativeAssets';
import { services } from '../content/services';
import { enquiryProviders, type Enquiry, type EnquiryAttribution, type EnquiryJourney } from '../content/enquiries';

import { projectFields, volunteerProgrammeName, volunteerProgrammeSlug, type VolunteerProject } from '../content/volunteerProgramme';

// Requires independent business-owner approval even if the general business provider goes live.
const volunteerIntakeApproved: boolean = false;

export default function EnquiryPage({ journey, attribution }: { journey: EnquiryJourney; attribution: EnquiryAttribution }) {
  const [params] = useSearchParams();
  const [status, setStatus] = useState<'idle' | 'sending' | 'accepted' | 'error'>('idle');
  const business = journey === 'business';
  const volunteer = business && params.get('interest') === volunteerProgrammeSlug;
  const provider = volunteer && !volunteerIntakeApproved ? undefined : enquiryProviders[journey];
  const sector = business ? industries.find(({ id }) => id === params.get('industry')) : undefined;
  const serviceInterest = services.find(({ slug }) => slug === params.get('service'));
  const inputClass = 'block w-full rounded-lg border border-slate-400 px-3 py-2 text-slate-950';

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!provider || status === 'sending' || status === 'accepted') return;
    const data = new FormData(event.currentTarget);
    const field = (name: string) => String(data.get(name) ?? '').trim();
    const volunteerProject = volunteer
      ? Object.fromEntries(projectFields.map(({ name }) => [name, field(name)])) as VolunteerProject
      : undefined;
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
      ? { ...details, journey, organisation: field('organisation'), requirement: field('requirement'), industry: volunteerProject?.industry ?? sector?.id, ...(volunteerProject && { volunteerProject }) }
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
      ? !enquiry.organisation || !enquiry.requirement || Boolean(volunteerProject && projectFields.some(({ name, options }) =>
        !volunteerProject[name] || (options.length > 0 && !options.some((option) => option === volunteerProject[name]))
      ))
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

  if (!business) {
    return (
      <ProfessionalInterestForm status={status} onSubmit={submit} privacyNoticeUrl={provider?.privacyNoticeUrl} />
    );
  }

  return (
    <main className="min-h-[65vh] pt-20" data-practice="business-enquiries">
      <Breadcrumbs current="Business enquiries" />
      {volunteer ? <EditorialHero title={volunteerProgrammeName} image={creativeAssets.operations}>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-slate-700">Business project enquiries. Review the questions we would ask to understand your project and whether it could provide suitable workplace experience.</p>
      </EditorialHero> : <EditorialHero title="Business enquiries" image={creativeAssets.operations}>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-slate-700">
          Tell us what you want to improve, where delivery is getting stuck or which capability your team needs.
        </p>
        <p className="mt-3 max-w-2xl leading-relaxed text-slate-700">
          If you need specialist expertise for a project or a temporary capacity gap, tell us which skills you need and when the work is due.
        </p>
        {(serviceInterest || sector) && (
          <p className="mt-4 font-semibold text-cobalt">{[serviceInterest?.name, sector?.name].filter(Boolean).join(' · ')}</p>
        )}
      </EditorialHero>}
      <div className="mx-auto max-w-7xl px-6 py-10">
        {volunteer && !provider && <p id="volunteer-intake-status" className="mb-6 max-w-xl border-l-4 border-cobalt bg-[#F3F6FA] p-5 font-semibold">Programme enquiries are closed pending approval of the operating arrangements. The questions below are a preview.</p>}
        {!provider && !volunteer ? (
          <div className="max-w-xl border-l-4 border-cobalt bg-[#F3F6FA] p-5">
            <p className="font-semibold text-slate-900">Online enquiries are currently unavailable.</p>
            <p className="mt-2 leading-relaxed text-slate-700">
              You can still review the services and industry examples to identify the support that fits your requirements.
            </p>
          </div>
        ) : null}
        {status === 'accepted' ? (
          <p role="status">Your enquiry has been received.</p>
        ) : (provider || volunteer) && (
          <form onSubmit={submit} aria-describedby={volunteer && !provider ? "volunteer-intake-status" : undefined} className="max-w-xl space-y-4">
            <fieldset disabled={!provider || status === 'sending'} className="space-y-4">
              <label className="block">Name<input name="name" autoComplete="name" maxLength={120} required className={inputClass} /></label>
              <label className="block">Email<input name="email" type="email" autoComplete="email" maxLength={254} required className={inputClass} /></label>
              <label className="block">{volunteer ? 'Company name' : 'Organisation'}<input name="organisation" autoComplete="organization" maxLength={200} required className={inputClass} /></label>
              <label className="block">Area of interest
                <select name="interest" defaultValue={volunteer ? volunteerProgrammeSlug : serviceInterest?.slug ?? ''} className={inputClass}>
                  {volunteer ? <option value={volunteerProgrammeSlug}>{volunteerProgrammeName}</option> : <>
                    <option value="">Select if known</option>
                    {services.map(({ slug, name }) => <option key={slug} value={slug}>{name}</option>)}
                  </>}
                </select>
              </label>
              <label className="block">{volunteer ? 'Business challenge or project description' : 'What would you like to discuss?'}<textarea name="requirement" rows={4} maxLength={1000} required className={inputClass} /></label>
              {volunteer && projectFields.map(({ name, label, options }) => (
                <label key={name} className="block">{label}
                  {options.length ? <select name={name} className={inputClass} required>
                    <option value="">Select an option</option>
                    {options.map((option) => <option key={option}>{option}</option>)}
                  </select> : <input name={name} type={name === 'phone' ? 'tel' : 'text'} autoComplete={name === 'phone' ? 'tel' : undefined} maxLength={250} className={inputClass} required />}
                </label>
              ))}
              {provider && <>
              <label className="flex items-start gap-2">
                <input type="checkbox" name="privacy" required className="mt-1" />
                <span>I have read the <a href={provider.privacyNoticeUrl} className="text-cobalt underline">privacy notice</a>.</span>
              </label>
              <label className="flex items-start gap-2">
                <input type="checkbox" name="marketing" className="mt-1" />
                <span>Send me marketing updates by email.</span>
              </label>
              <button type="submit" className="rounded-xl bg-[#2457E6] px-5 py-3 font-semibold disabled:opacity-60">{status === 'sending' ? 'Sending…' : 'Send enquiry'}</button>
              </>}
            </fieldset>
            {status === 'sending' && <p role="status" className="sr-only">Sending your enquiry.</p>}
            {status === 'error' && <p role="alert">We couldn’t submit your enquiry. Check the required fields and try again.</p>}
          </form>
        )}
        <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3 font-semibold text-cobalt">
          <Link to="/services" className="underline underline-offset-4">Explore consulting services</Link>
          <Link to="/industries" className="underline underline-offset-4">Explore industries</Link>
          <Link to="/apply" className="underline underline-offset-4">Professional enquiries</Link>
        </div>
      </div>
    </main>
  );
}
