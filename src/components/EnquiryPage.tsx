import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

type EnquiryPageProps = {
  title: string;
  description: string;
  providerUrl?: string;
  returnTo: string;
  returnLabel: string;
};

function getProviderUrl(configuredUrl?: string) {
  if (!configuredUrl) return undefined;
  try {
    const url = new URL(configuredUrl);
    return url.protocol === 'https:' && !url.username && !url.password ? url.href : undefined;
  } catch {
    return undefined;
  }
}

export default function EnquiryPage({ title, description, providerUrl, returnTo, returnLabel }: EnquiryPageProps) {
  const destination = getProviderUrl(providerUrl);

  return (
    <main className="min-h-[65vh] bg-[#0F172A] pt-36 pb-20 text-white">
      <div className="mx-auto max-w-7xl px-6">
        <h1 className="text-4xl md:text-6xl font-bold">{title}</h1>
        <p className="mt-5 max-w-2xl text-lg text-slate-200">{description}</p>
        {destination ? (
          <a href={destination} className="mt-8 inline-flex items-center gap-2 rounded-xl bg-[#CBEA00] px-6 py-3 font-semibold text-slate-950 hover:brightness-95">
            Continue to enquiry form <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        ) : (
          <p className="mt-8 text-slate-200">Online enquiries are currently unavailable.</p>
        )}
        <Link to={returnTo} className="mt-6 block w-fit underline underline-offset-4 text-lime-300">{returnLabel}</Link>
      </div>
    </main>
  );
}
