import { companyIntroduction } from '../content/homepage';
import { HomeAction, Paragraphs, SectionHeading, SupportingDetail } from './HomepageEditorial';

export default function TrustBand() {
  return (
    <section id="our-approach" aria-labelledby="company-approach" className="bg-white">
      <div className="mx-auto grid max-w-7xl gap-6 px-6 py-14 sm:py-20 lg:grid-cols-[2fr_3fr] lg:gap-16">
        <SectionHeading id="company-approach">Our approach</SectionHeading>
        <div className="text-slate-700">
          <p className="max-w-2xl text-lg leading-relaxed">{companyIntroduction[3]}</p>
          <p className="mt-4 max-w-2xl leading-relaxed">
            <strong>Talent development</strong> builds practical skills through training, workplace experience and expert guidance.
            {' '}With <strong>talent and specialist expertise</strong>, we help businesses identify and access the skills their teams need.
            {' '}Through <strong>business and technology consulting</strong>, we help organisations identify ways to reduce operating costs, improve productivity and put changes into practice.
          </p>
          <div className="mt-4 max-w-2xl">
            <SupportingDetail title="Why we bring talent and consulting together">
              <Paragraphs items={[companyIntroduction[0], companyIntroduction[2]]} />
            </SupportingDetail>
          </div>
          <div className="mt-3"><HomeAction to="/about" tone="text">About Tech Ascend</HomeAction></div>
        </div>
      </div>
    </section>
  );
}
