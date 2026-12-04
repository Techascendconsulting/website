import { Link } from 'react-router-dom';
import { BaWorkXpIntroduction, BaWorkXpOutcomes } from './BaWorkXpContent';
import overviewImage from '../assets/ba-workxp/overview.webp';

export default function ImpactIntro() {
  return (
    <section id="ba-workxp" aria-labelledby="ba-workxp-heading" className="bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <figure className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50">
            <img src={overviewImage} alt="Public BA WorkXP demonstration page headed ‘See BA WorkXP in action’" width={1280} height={385} loading="lazy" className="h-auto w-full" />
          </figure>
          <div className="text-slate-700">
            <h2 id="ba-workxp-heading" className="text-3xl font-bold tracking-tight text-slate-950 md:text-4xl">BA WorkXP</h2>
            <BaWorkXpIntroduction />
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/ba-workxp" className="inline-flex items-center rounded-xl border border-purple-700 px-5 py-3 font-semibold text-purple-800 hover:bg-purple-50">
                Discover BA WorkXP
              </Link>
              <Link to="/apply" className="inline-flex items-center rounded-xl bg-[#CBEA00] px-5 py-3 font-semibold text-slate-950 hover:brightness-95">
                Register your interest
              </Link>
            </div>
          </div>
        </div>
        <div className="mt-12 border-t border-slate-200 pt-8">
          <BaWorkXpOutcomes id="ba-workxp-experience" headingLevel="h3" />
        </div>
      </div>
    </section>
  );
}
