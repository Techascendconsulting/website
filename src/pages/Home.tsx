import { useSearchParams } from 'react-router-dom';
import FeatureBand from '../components/FeatureBand';
import ResultsBand from '../components/ResultsBand';
import ImpactIntro from '../components/ImpactIntro';
import TrustBand from '../components/TrustBand';
import PartnersBand from '../components/PartnersBand';
import FinalCtaStrip from '../components/FinalCtaStrip';
import BusinessOutcomes from '../components/BusinessOutcomes';
import HomeReviews from '../components/HomeReviews';
import HomePathways from '../components/HomePathways';
import { HomeAction } from '../components/HomepageEditorial';
import { MotionFilm } from '../components/CreativeMotion';
import { companyIntroduction } from '../content/homepage';

export default function Home() {
  const [params] = useSearchParams();
  const direction = params.get('concept');
  const concept = direction === 'fieldwork' || direction === 'systems' ? direction : 'signal';

  return (
    <main id="main-content" className="creative-home" data-concept={concept}>
      <header className="signal-hero">
        <div className="signal-hero__layout creative-wrap">
          <div className="signal-hero__copy">
            <h1>Connecting talent, technology <em>and business growth.</em></h1>
            <p>{companyIntroduction[1]}</p>
            <div className="signal-hero__actions">
              <HomeAction to="/services">For Businesses</HomeAction>
              <HomeAction to="/professional-development" tone="inverse">For Professionals</HomeAction>
            </div>
          </div>
          <MotionFilm />
        </div>
      </header>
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
