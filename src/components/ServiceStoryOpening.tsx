import { useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Images } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { ConsultingDetail } from '../content/consulting';
import AutomationRobot from './AutomationRobot';
import ScrumBoard from './ScrumBoard';
import ServiceVisual from './ServiceVisual';
import { serviceStories, type StorySlug } from '../content/serviceStories';
import './service-story-opening.css';

export default function ServiceStoryOpening({ slug, name, detail, enquiry }: {
  slug: StorySlug; name: string; detail: ConsultingDetail; enquiry: string;
}) {
  const { variant, photos, visualLabel } = serviceStories[slug];
  const [alternate, setAlternate] = useState(false);
  const orderedPhotos = alternate ? [photos[1], photos[0]] : photos;
  return (
    <>
      <section className="service-story-hero" data-story={variant} aria-labelledby="story-title">
        <div className="creative-wrap service-story-hero__layout">
          <div className="service-story-hero__copy">
            <h1 id="story-title">{name}</h1>
            <p className="service-story-hero__lead">{detail.headline}</p>
            <p>{detail.introduction}</p>
            <div className="service-story-hero__actions">
              <a href="#service-context">{visualLabel} <ArrowDownRight size={17} aria-hidden="true" /></a>
              <Link to={enquiry}>Make a business enquiry <ArrowUpRight size={17} aria-hidden="true" /></Link>
            </div>
          </div>
          <div className="service-story-hero__photos">
            {orderedPhotos.map(({ src, alt }, index) => (
              <figure key={`${src}-${index}`}>
                <img src={src} alt={alt} fetchPriority={index === 0 ? 'high' : 'auto'} />
              </figure>
            ))}
            <button type="button" className="service-story-hero__switch" aria-label="Switch lead photograph"
              onClick={() => setAlternate(!alternate)}><Images size={18} aria-hidden="true" /></button>
          </div>
        </div>
      </section>
      <section id="service-context" className="service-story-context" data-story={variant} aria-labelledby="story-context-title">
        <div className="creative-wrap">
          <header><h2 id="story-context-title">The business context</h2><p>{detail.context}</p></header>
          {variant === 'delivery' ? <ScrumBoard showPhoto={false} /> : variant === 'automation' ? <AutomationRobot /> : <ServiceVisual key={slug} slug={slug} />}
        </div>
      </section>
    </>
  );
}
