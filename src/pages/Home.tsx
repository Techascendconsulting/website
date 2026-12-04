import CorporateLogo from '../components/CorporateLogo';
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
import { HeroMotion } from '../components/CreativeMotion';

export default function Home() {

  return (
    <main id="main-content" className="creative-home">
      <header className="signal-hero">
        <div className="signal-hero__layout creative-wrap">
          <div className="signal-hero__copy relative">
            <CorporateLogo previewOnly />
            <span className="absolute -translate-y-full pb-1.5 text-sm font-bold leading-none text-cobalt">Talent. Consulting. Technology.</span>
            <h1>Building talent. <em>Accelerating business growth.</em></h1>
            <p>Tech Ascend is a talent development and business technology consultancy. We develop workplace-ready professionals and help businesses access specialist expertise, improve operational efficiency and deliver technology-enabled transformation.</p>
            <div className="signal-hero__actions">
              <HomeAction to="/services">Work with us</HomeAction>
              <HomeAction to="/professional-development" tone="outline">Explore our professional devropment</HomeAction>
            </div>
          </div>
          <HeroMotion />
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
