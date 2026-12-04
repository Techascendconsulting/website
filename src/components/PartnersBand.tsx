import professionalsImage from '../assets/workplace/focused-analysis.webp';
import businessesImage from '../assets/workplace/process-workshop.webp';
import { businesses, professionals } from '../content/homepage';
import { HomeAction, Paragraphs, SectionHeading, SupportingDetail } from './HomepageEditorial';

const audiences = [
  { id: 'professionals', title: 'For Professionals', copy: professionals, image: professionalsImage, benefitIndex: 3, to: '/professional-development', action: 'Explore Professional Development' },
  { id: 'businesses', title: 'For Businesses', copy: businesses, image: businessesImage, benefitIndex: 3, to: '/services', action: 'Explore Business Solutions' },
];

export default function PartnersBand() {
  return (
    <section aria-labelledby="partners-heading" className="mx-auto max-w-7xl px-6 py-16 sm:py-24">
      <SectionHeading id="partners-heading">How We Can Help</SectionHeading>
      <div className="mt-9 space-y-12 sm:mt-12 sm:space-y-16">
        {audiences.map(({ id, title, copy, image, benefitIndex, to, action }, index) => (
          <article key={id} id={id} className="grid items-start gap-6 border-t border-slate-300 pt-7 lg:grid-cols-2 lg:gap-12">
            <div className={index === 1 ? 'lg:order-2' : ''}>
              <img src={image} alt="" width={1200} height={675} loading="lazy" className="aspect-[16/10] w-full object-cover" />
            </div>
            <div>
              <p className="text-sm font-bold uppercase tracking-wider text-purple-800">{title}</p>
              <h3 className="mt-3 max-w-xl text-2xl font-bold leading-tight tracking-tight sm:text-3xl">{copy.lead}</h3>
              <p className="mt-4 max-w-2xl leading-relaxed text-slate-700">{copy.paragraphs[benefitIndex]}</p>
              <div className="mt-4"><HomeAction to={to} tone="text">{action}</HomeAction></div>
              <div className="mt-3 text-slate-700">
                <SupportingDetail title={index === 0 ? 'How we develop workplace capability' : 'How we support growing businesses'}>
                  <Paragraphs items={copy.paragraphs.filter((_, paragraphIndex) =>
                    paragraphIndex !== benefitIndex && (id !== 'businesses' || paragraphIndex !== copy.paragraphs.length - 1)
                  )} />
                </SupportingDetail>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
