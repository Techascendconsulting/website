import { useSearchParams } from 'react-router-dom';
import { useState, type FormEvent } from 'react';
import { getCountryCallingCode, isSupportedCountry, parsePhoneNumberFromString } from 'libphonenumber-js';
import ProfessionalInterestForm from './ProfessionalInterestForm';
import { professionalQuestions } from '../content/professionalQuestions';
import { enquiryProviders, type EnquiryAttribution } from '../content/enquiries';

export default function EnquiryPage({ attribution }: { attribution: EnquiryAttribution }) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'accepted' | 'error'>('idle');
  const provider = enquiryProviders.professional;
  const [params] = useSearchParams();
  const careerTransition = params.get('context') === 'career-transition';

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!provider || status === 'sending' || status === 'accepted') return;
    const data = new FormData(event.currentTarget);
    const field = (name: string) => String(data.get(name) ?? '').trim();
    const selectedCountry = field('phoneCountry');
    const parsedPhone = isSupportedCountry(selectedCountry)
      ? parsePhoneNumberFromString(field('phone'), { defaultCountry: selectedCountry, extract: false })
      : undefined;
    const validPhone = parsedPhone?.isPossible() && isSupportedCountry(selectedCountry)
      && parsedPhone.countryCallingCode === getCountryCallingCode(selectedCountry);
    if (!field('name') || !field('email') || !data.has('privacy') || !validPhone || !parsedPhone ||
      professionalQuestions.some(({ name, options }) => options ? !options.includes(field(name)) : !field(name))) {
      setStatus('error');
      return;
    }
    setStatus('sending');
    try {
      const result = await provider.submit({
        journey: 'professional', ...(careerTransition && { context: 'career-transition' as const }), name: field('name'), email: field('email'), interest: 'ba-workxp',
        phoneCountry: selectedCountry, phone: parsedPhone.number,
        employmentStatus: field('employmentStatus'), biggestChallenge: field('biggestChallenge'),
        previousTraining: field('previousTraining'), financialReadiness: field('financialReadiness'),
        decisionReadiness: field('decisionReadiness'), marketingConsent: data.has('marketing'),
        privacyNoticeVersion: provider.privacyNoticeVersion, attribution,
      });
      setStatus(result.accepted === true ? 'accepted' : 'error');
    } catch {
      setStatus('error');
    }
  }

  return <ProfessionalInterestForm status={status} onSubmit={submit} privacyNoticeUrl={provider?.privacyNoticeUrl} careerTransition={careerTransition} />;
}
