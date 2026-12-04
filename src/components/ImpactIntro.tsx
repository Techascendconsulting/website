import { baWorkXpCareers, baWorkXpExperience } from '../content/homepage';
import overviewImage from '../assets/ba-workxp/overview.webp';
import { EditorialComparison, HomeAction, Paragraphs, SectionHeading, SupportingDetail } from './HomepageEditorial';

export default function ImpactIntro() {
  return (
    <section id="ba-workxp" aria-labelledby="ba-workxp-heading" className="bg-[#211432] text-white">
      <div className="mx-auto grid max-w-7xl items-start gap-10 px-6 py-16 sm:py-24 lg:grid-cols-[5fr_6fr] lg:gap-14">
        <div>
          <SectionHeading id="ba-workxp-heading">BA WorkXP</SectionHeading>
          <h3 className="mt-4 text-xl font-bold tracking-tight text-lime-300 sm:text-2xl">Redefining How Business Analysis Professionals Gain Experience</h3>
          <p className="mt-4 max-w-xl leading-relaxed text-slate-200">{baWorkXpExperience[5]}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <HomeAction to="/ba-workxp">Discover BA WorkXP</HomeAction>
            <HomeAction to="/apply" tone="inverse">Register Your Interest</HomeAction>
          </div>
          <div className="mt-8 text-slate-200">
            <SupportingDetail title="The gap between training and practice">
              <Paragraphs items={[...baWorkXpExperience.slice(0, 5), ...baWorkXpExperience.slice(6)]} />
            </SupportingDetail>
          </div>
        </div>
        <div>
          <figure className="border border-purple-400/40 bg-white p-2">
            <img src={overviewImage} alt="Public BA WorkXP demonstration headed ‘See BA WorkXP in action’" width={1280} height={385} loading="lazy" className="h-auto w-full" />
          </figure>
          <div className="mt-5">
            <EditorialComparison items={[
              { label: 'Observe the role', description: 'Shadow an experienced business analyst.' },
              { label: 'Apply your knowledge', description: 'Undertake your own project work independently.' },
            ]} />
          </div>
          <div id="ba-workxp-experience" className="mt-7 max-w-2xl">
            <h3 className="text-xl font-bold sm:text-2xl">Building Careers Beyond the Interview</h3>
            <p className="mt-3 leading-relaxed text-slate-200">{baWorkXpCareers[0]}</p>
            <div className="mt-5 text-slate-200">
              <SupportingDetail title="How BA WorkXP supports career progression">
                <Paragraphs items={baWorkXpCareers.slice(1)} />
              </SupportingDetail>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
