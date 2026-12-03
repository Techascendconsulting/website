import heroImage from '../assets/workplace/team-meeting.webp';
import smallHeroImage from '../assets/workplace/team-meeting-small.webp';
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import FeatureBand from '../components/FeatureBand';
import ResultsBand from '../components/ResultsBand';
import ImpactIntro from '../components/ImpactIntro';
import TrustBand from '../components/TrustBand';
import PartnersBand from '../components/PartnersBand';
import FinalCtaStrip from '../components/FinalCtaStrip';

const Home = () => {
  return (
    <main id="main-content" className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <img
          src={heroImage}
          srcSet={`${smallHeroImage} 960w, ${heroImage} 1672w`}
          sizes="(max-width: 600px) 900px, 100vw"
          alt=""
          width={1672}
          height={941}
          fetchPriority="high"
          className="absolute inset-0 w-full h-full object-cover object-[48%_center]"
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-slate-900/70" />

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-12 text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold mb-6">
            <span className="bg-gradient-to-r from-white to-slate-200 bg-clip-text text-transparent">
              Developing professionals.
            </span>
            <br />
            <span className="bg-gradient-to-r from-purple-400 to-lime-400 bg-clip-text text-transparent">
              Delivering business change.
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-slate-200 mb-8 max-w-3xl mx-auto leading-relaxed">
            Tech Ascend Consulting helps people build practical workplace expertise and supports
            organisations through business and technology change.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/#professionals"
              className="inline-flex items-center justify-center bg-[#CBEA00] text-slate-950 px-8 py-4 rounded-xl font-semibold text-lg hover:brightness-95 hover:shadow-lg transition-all duration-300"
            >
              For Professionals
              <ArrowRight className="ml-2" size={20} />
            </Link>
            <Link
              to="/#businesses"
              className="inline-flex items-center justify-center border-2 border-lime-400 text-lime-300 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-lime-400 hover:text-slate-950 transition-all duration-300"
            >
              For Businesses
              <ArrowRight className="ml-2" size={20} />
            </Link>
          </div>
        </div>
      </section>

      <PartnersBand />
      <ImpactIntro />
      <ResultsBand />
      <FeatureBand />
      <TrustBand />
      <FinalCtaStrip />
    </main>
  );
};

export default Home;