import { baWorkXpUrl } from '../content/baWorkXp';
import CreativeProduct from './CreativeProduct';
import { baWorkXpCareers, baWorkXpExperience } from '../content/homepage';
import { EditorialComparison, HomeAction, Paragraphs, SectionHeading, SupportingDetail } from './HomepageEditorial';

export default function ImpactIntro() {
  return (
    <section id="ba-workxp" aria-labelledby="ba-workxp-heading" className="creative-product-band home-workxp-band text-white">
      <div className="mx-auto grid max-w-7xl items-start gap-10 px-6 py-16 sm:py-24 lg:grid-cols-[5fr_6fr] lg:gap-14">
        <div>
          <SectionHeading id="ba-workxp-heading">BA WorkXP</SectionHeading>
          <h3 className="mt-4 text-xl font-bold tracking-tight text-ice sm:text-2xl">Redefining How Business Analysis Professionals Gain Experience</h3>
          <p className="mt-4 max-w-xl leading-relaxed text-slate-200">{baWorkXpExperience[5]}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <HomeAction to={baWorkXpUrl}>Discover BA WorkXP</HomeAction>
            <HomeAction to="/apply" tone="inverse">Register Your Interest</HomeAction>
          </div>
          <div className="mt-8 text-slate-200">
            <SupportingDetail title="The gap between training and practice">
              <Paragraphs items={[...baWorkXpExperience.slice(0, 5), ...baWorkXpExperience.slice(6)]} />
            </SupportingDetail>
          </div>
        </div>
        <div>
          <CreativeProduct />
          <div className="mt-5">
            <EditorialComparison items={[
              { label: 'Observe the role', description: 'Shadow an experienced business analyst.' },
              { label: 'Apply your knowledge', description: 'Undertake your own project work independently.' },
            ]} />
          </div>
          <div id="ba-workxp-experience" className="mt-7 max-w-2xl">
            <h3 className="text-xl font-bold sm:text-2xl">Building Careers Beyond the Interview</h3>
            <p className="mt-3 leading-relaxed text-slate-200">{baWorkXpCareers[2]}</p>
            <div className="mt-5 text-slate-200">
              <SupportingDetail title="How BA WorkXP supports career progression">
                <Paragraphs items={baWorkXpCareers.filter((_, index) => index !== 2)} />
              </SupportingDetail>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
