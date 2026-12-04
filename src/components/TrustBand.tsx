import discussionImage from '../assets/workplace/strategy-discussion.webp';
import React from 'react';
import { companyIntroduction } from '../content/homepage';

const TrustBand: React.FC = () => {
  return (
    <section id="our-approach" className="w-full bg-gradient-to-br from-purple-700 to-purple-800">
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16 items-stretch">
          {/* Left: Text content */}
          <div className="text-white">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
              Connecting Talent, Technology and Business Growth
            </h2>
            <div className="mt-5 space-y-5 text-purple-50">
              {companyIntroduction.map((paragraph) => (
                <p key={paragraph} className="text-base md:text-lg leading-relaxed">{paragraph}</p>
              ))}
            </div>
          </div>

          {/* Right: Image, matched height to left on desktop */}
          <figure className="relative overflow-hidden rounded-2xl shadow-xl border border-white/10 h-64 lg:h-auto">
            <img
              src={discussionImage}
              alt="Colleagues listening as a professional leads a workplace discussion"
              className="w-full h-full object-cover"
              loading="lazy"
              width={1200}
              height={675}
            />
          </figure>
        </div>
      </div>
    </section>
  );
};

export default TrustBand;