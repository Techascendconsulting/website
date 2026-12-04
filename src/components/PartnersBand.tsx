import professionalsImage from '../assets/workplace/strategy-discussion.webp';
import businessesImage from '../assets/workplace/consulting-meeting.webp';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { businesses, professionals } from '../content/homepage';

type Card = {
  id: string;
  title: string;
  lead: string;
  paragraphs: string[];
  image: string;
  ctaText: string;
  ctaHref: string;
};

const CARDS: Card[] = [
  {
    id: 'professionals',
    title: 'For Professionals',
    ...professionals,
    image: professionalsImage,
    ctaText: 'Explore Professional Development',
    ctaHref: '/professional-development',
  },
  {
    id: 'businesses',
    title: 'For Businesses',
    ...businesses,
    image: businessesImage,
    ctaText: 'Explore Business Solutions',
    ctaHref: '/services',
  },
];

export default function PartnersBand() {
  return (
    <section aria-labelledby="partners-heading" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <h2 id="partners-heading" className="text-4xl md:text-5xl font-semibold tracking-tight text-slate-900">
          How We Can Help
        </h2>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {CARDS.map((card) => (
            <article
              key={card.id}
              id={card.id}
              className="flex flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-slate-200"
            >
              <figure className="relative overflow-hidden">
                <img
                  src={card.image}
                  alt=""
                  className="w-full h-56 lg:h-72 object-cover"
                  loading="lazy"
                  width={1200}
                  height={675}
                />
              </figure>

              <div className="flex flex-1 flex-col p-6 lg:p-8">
                <h3 className="text-xl md:text-2xl font-bold text-slate-900">{card.title}</h3>
                <p className="mt-3 font-semibold leading-relaxed text-slate-950">{card.lead}</p>
                <div className="mt-4 space-y-4 leading-relaxed text-slate-700">
                  {card.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                </div>
                <div className="mt-auto pt-6">
                  <Link
                    to={card.ctaHref}
                    className="inline-flex items-center gap-2 text-purple-800 font-semibold relative after:absolute after:left-0 after:-bottom-0.5 after:h-[2px] after:w-0 after:bg-current after:transition-all hover:after:w-full hover:text-purple-950"
                  >
                    <span>{card.ctaText}</span>
                    <ArrowRight aria-hidden="true" className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}