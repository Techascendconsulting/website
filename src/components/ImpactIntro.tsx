import { Link } from 'react-router-dom';
import { baWorkXpCareers, baWorkXpExperience } from '../content/homepage';
import overviewImage from '../assets/ba-workxp/overview.webp';

export default function ImpactIntro() {
  return (
    <section id="ba-workxp" aria-labelledby="ba-workxp-heading" className="bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-6">
        <h2 id="ba-workxp-heading" className="text-3xl font-bold tracking-tight text-slate-950 md:text-4xl">BA WorkXP</h2>
        <div className="mt-8 grid items-start gap-10 lg:grid-cols-[3fr_2fr] lg:gap-16">
          <div>
            <h3 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">Redefining How Business Analysis Professionals Gain Experience</h3>
            <div className="mt-5 space-y-4 leading-relaxed text-slate-700">
              {baWorkXpExperience.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
          </div>
          <figure className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50">
            <img src={overviewImage} alt="Public BA WorkXP demonstration page headed ‘See BA WorkXP in action’" width={1280} height={385} loading="lazy" className="h-auto w-full" />
          </figure>
        </div>
        <div id="ba-workxp-experience" className="mt-10 max-w-3xl border-t border-slate-200 pt-8">
          <h3 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">Building Careers Beyond the Interview</h3>
          <div className="mt-5 space-y-4 leading-relaxed text-slate-700">
            {baWorkXpCareers.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link to="/ba-workxp" className="inline-flex items-center rounded-xl border border-purple-700 px-5 py-3 font-semibold text-purple-800 hover:bg-purple-50">
              Discover BA WorkXP
            </Link>
            <Link to="/apply" className="inline-flex items-center rounded-xl bg-[#CBEA00] px-5 py-3 font-semibold text-slate-950 hover:brightness-95">
              Register Your Interest
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
