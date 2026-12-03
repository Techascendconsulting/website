import analysisImage from '../assets/workplace/focused-analysis.webp';
import React from 'react';
import { Link } from 'react-router-dom';

const ImpactIntro: React.FC = () => {
  return (
    <section id="ba-workxp" aria-labelledby="ba-workxp-heading" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16 items-center">
          {/* Left: Authentic image */}
          <figure className="order-1 lg:order-none relative w-full overflow-hidden rounded-2xl shadow-xl border border-slate-200">
            <img
              src={analysisImage}
              alt="Professional reviewing a process diagram on a laptop"
              className="h-full w-full object-cover"
              loading="lazy"
              width={1200}
              height={675}
            />
          </figure>

          {/* Right: Content */}
          <div className="order-2 lg:order-none">
            <h2 id="ba-workxp-heading" className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900">
              BA WorkXP
            </h2>
            <p className="mt-4 text-lg text-slate-700">
              BA WorkXP is Tech Ascend’s flagship professional development platform for business analysis.
              It bridges the gap between knowing the concepts and applying them confidently at work.
            </p>
            <div id="ba-workxp-experience" className="mt-6 space-y-4 text-slate-700">
              <h3 className="text-xl font-semibold text-slate-900">What you’ll practise</h3>
              <p>Observe how analysts work through realistic organisational challenges, then develop your own work alongside guided examples.</p>
              <p>Practise asking stakeholders better questions, weighing options and explaining your decisions so you can apply what you learn independently.</p>
            </div>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/#ba-workxp-experience" className="inline-flex items-center rounded-xl border border-purple-700 px-5 py-3 font-semibold text-purple-800 hover:bg-purple-50">
                Discover BA WorkXP
              </Link>
              <Link to="/apply" className="inline-flex items-center rounded-xl bg-[#CBEA00] px-5 py-3 font-semibold text-slate-950 hover:brightness-95">
                Register your interest
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ImpactIntro;