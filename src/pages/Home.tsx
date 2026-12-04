import ProfessionalDevelopmentExperience from '../components/ProfessionalDevelopmentExperience';
import FeatureBand from '../components/FeatureBand';
import ResultsBand from '../components/ResultsBand';
import ImpactIntro from '../components/ImpactIntro';
import TrustBand from '../components/TrustBand';
import PartnersBand from '../components/PartnersBand';
import FinalCtaStrip from '../components/FinalCtaStrip';
import BusinessOutcomes from '../components/BusinessOutcomes';
import HomeReviews from '../components/HomeReviews';
import HomePathways from '../components/HomePathways';

export default function Home() {

  return (
    <main id="main-content" className="creative-home">
      <ProfessionalDevelopmentExperience corporate />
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
