import heroImage from '../assets/workplace/team-meeting.webp';
import smallHeroImage from '../assets/workplace/team-meeting-small.webp';
import FeatureBand from '../components/FeatureBand';
import ResultsBand from '../components/ResultsBand';
import ImpactIntro from '../components/ImpactIntro';
import TrustBand from '../components/TrustBand';
import PartnersBand from '../components/PartnersBand';
import FinalCtaStrip from '../components/FinalCtaStrip';
import BusinessOutcomes from '../components/BusinessOutcomes';
import HomeReviews from '../components/HomeReviews';
import HomePathways from '../components/HomePathways';
import { HomeAction, PhotoHero } from '../components/HomepageEditorial';
import { companyIntroduction } from '../content/homepage';

export default function Home() {
  return (
    <main id="main-content" className="bg-[#faf9f6] pt-20 text-[#20192b]">
      <PhotoHero image={heroImage} imageSet={`${smallHeroImage} 960w, ${heroImage} 1672w`}
        title={<>Connecting talent, technology <span className="text-[#CBEA00]">and business growth.</span></>}>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-200">{companyIntroduction[1]}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <HomeAction to="/professional-development">For Professionals</HomeAction>
          <HomeAction to="/services" tone="inverse">For Businesses</HomeAction>
        </div>
      </PhotoHero>
      <HomePathways />
      <FeatureBand />
      <BusinessOutcomes />
      <PartnersBand />
      <ImpactIntro />
      <ResultsBand />
      <TrustBand />
      <HomeReviews />
      <FinalCtaStrip />
    </main>
  );
}
