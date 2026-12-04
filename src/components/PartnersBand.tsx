import professionalsImage from '../assets/workplace/strategy-discussion.webp';
import businessesImage from '../assets/workplace/consulting-meeting.webp';
import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

type Card = {
  id: string;
  title: string;
  description: string;
  image: string;
  ctaText: string;
  ctaHref: string;
};

const CARDS: Card[] = [
  {
    id: 'professionals',
    title: 'For Professionals',
    description: 'Build professional knowledge, practise workplace skills and plan your next career step. Whether you are starting out or building on training and experience, explore professional development through BA WorkXP.',
    image: professionalsImage,
    ctaText: 'Explore professional development',
    ctaHref: '/professional-development',
  },
  {
    id: 'businesses',
    title: 'For Businesses',
    description: 'Understand business challenges, improve operations and deliver technology-enabled change with support in business analysis, transformation, process improvement and project delivery.',
    image: businessesImage,
    ctaText: 'Explore consulting services',
    ctaHref: '/services',
  },
];

const PartnersBand: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
          }
        });
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.1 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} aria-labelledby="partners-heading" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <h2 id="partners-heading" className="text-4xl md:text-5xl font-semibold tracking-tight text-slate-900">
          How we can help
        </h2>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {CARDS.map((card, idx) => (
            <article
              key={card.id}
              id={card.id}
              className={[
                'group rounded-2xl bg-white shadow-lg ring-1 ring-slate-200 overflow-hidden transition-all duration-300',
                'hover:shadow-2xl hover:-translate-y-1',
                'opacity-0 translate-y-4',
                visible ? 'opacity-100 translate-y-0' : '',
              ].join(' ')}
              style={{ transitionDelay: visible ? `${idx * 80}ms` : '0ms' }}
            >
              <figure className="relative overflow-hidden">
                <img
                  src={card.image}
                  alt=""
                  className="w-full h-56 lg:h-72 object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  loading="lazy"
                  width={1200}
                  height={675}
                />
              </figure>

              <div className="p-6 lg:p-8">
                <h3 className="text-xl md:text-2xl font-bold text-slate-900">{card.title}</h3>
                <p className="mt-2 text-slate-600">
                  {card.description}
                </p>
                <div className="mt-4">
                  <Link
                    to={card.ctaHref}
                    className="inline-flex items-center gap-2 text-purple-800 font-semibold relative after:absolute after:left-0 after:-bottom-0.5 after:h-[2px] after:w-0 after:bg-current after:transition-all hover:after:w-full hover:text-purple-950"
                  >
                    <span>{card.ctaText}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PartnersBand;