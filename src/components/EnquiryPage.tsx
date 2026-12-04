import { useState, type FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { EditorialHero } from './Editorial';
import { services } from '../content/services';
import { enquiryProviders, type Enquiry, type EnquiryAttribution, type EnquiryJourney } from '../content/enquiries';

export default function EnquiryPage({ journey, attribution }: { journey: EnquiryJourney; attribution: EnquiryAttribution }) {
  const [params] = useSearchParams();
  const [status, setStatus] = useState<'idle' | 'sending' | 'accepted' | 'error'>('idle');
  const business = journey === 'business';
  const provider = enquiryProviders[journey];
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
      interest: field('interest') || undefined,
      marketingConsent: data.has('marketing'),
      privacyNoticeVersion: provider.privacyNoticeVersion,
      attribution,
    };
    const enquiry: Enquiry = business
      ? { ...details, journey, organisation: field('organisation'), requirement: field('requirement') }
      : { ...details, journey };

    if (!details.name || !details.email || !data.has('privacy') || (enquiry.journey === 'business' && (!enquiry.organisation || !enquiry.requirement))) {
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
    <main className="min-h-[65vh] pt-20">
      <EditorialHero title={title} layout="editorial">
        {serviceInterest && business && <p className="mt-4 text-lg text-slate-700">{serviceInterest.name}</p>}
      </EditorialHero>
      <div className="mx-auto max-w-7xl px-6 py-10">
        {!provider ? (
          <p className="text-slate-700">Online enquiries are currently unavailable.</p>
        ) : status === 'accepted' ? (
          <p role="status">Your enquiry has been received.</p>
        ) : (
          <form onSubmit={submit} className="max-w-xl space-y-4">
            <fieldset disabled={status === 'sending'} className="space-y-4">
              <label className="block">Name<input name="name" autoComplete="name" maxLength={120} required className={inputClass} /></label>
              <label className="block">Email<input name="email" type="email" autoComplete="email" maxLength={254} required className={inputClass} /></label>
              {business && <label className="block">Organisation<input name="organisation" autoComplete="organization" maxLength={200} required className={inputClass} /></label>}
              <label className="block">Area of interest
                <select name="interest" defaultValue={business ? serviceInterest?.slug ?? '' : ''} className={inputClass}>
                  <option value="">Select if known</option>
                  {business
                    ? services.map(({ slug, name }) => <option key={slug} value={slug}>{name}</option>)
                    : <><option value="ba-workxp">BA WorkXP</option><option value="professional-development">Professional Development</option></>}
                </select>
              </label>
              {business && <label className="block">What would you like to discuss?<textarea name="requirement" rows={4} maxLength={1000} required className={inputClass} /></label>}
              <label className="flex items-start gap-2">
                <input type="checkbox" name="privacy" required className="mt-1" />
                <span>I have read the <a href={provider.privacyNoticeUrl} className="text-purple-800 underline">privacy notice</a>.</span>
              </label>
              <label className="flex items-start gap-2">
                <input type="checkbox" name="marketing" className="mt-1" />
                <span>Send me marketing updates by email.</span>
              </label>
              <button type="submit" className="rounded-xl bg-[#CBEA00] px-5 py-3 font-semibold disabled:opacity-60">{status === 'sending' ? 'Sending…' : 'Send enquiry'}</button>
            </fieldset>
            {status === 'sending' && <p role="status" className="sr-only">Sending your enquiry.</p>}
            {status === 'error' && <p role="alert">We couldn’t submit your enquiry. Check the required fields and try again.</p>}
          </form>
        )}
        <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3 font-semibold text-purple-800">
          <Link to={returnTo} className="underline underline-offset-4">{returnLabel}</Link>
          <Link to={business ? '/apply' : '/contact'} className="underline underline-offset-4">{business ? 'Professional enquiries' : 'Business enquiries'}</Link>
        </div>
      </div>
    </main>
  );
}
