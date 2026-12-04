import { useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { approvedReviews } from '../content/reviews';
import { EditorialBody } from './Editorial';
import { SectionHeading } from './HomepageEditorial';
import { editorial, hasEditorialContent } from '../content/editorial';

export default function HomeReviews() {
  const [selected, setSelected] = useState(0);
  const { sources, testimonials, videos } = approvedReviews;
  const content = editorial.reviews;
  const testimonial = testimonials[selected];

  if (!sources.length && !testimonials.length && !videos.length && !hasEditorialContent(content)) return null;

  return (
    <section aria-labelledby="home-reviews" className="border-t border-purple-200 bg-white">
      <div className="mx-auto max-w-7xl space-y-8 px-6 py-16">
        <SectionHeading id="home-reviews">Reviews and testimonials</SectionHeading>
        {content?.introduction && <p className="max-w-2xl">{content.introduction}</p>}
        {sources.length > 0 && (
          <ul className="space-y-3">
            {sources.map(({ name, url, rating, checkedOn }) => (
              <li key={name} className="border-b border-purple-100 pb-3">
                <a href={url} className="inline-flex items-center gap-2 font-semibold text-purple-800 underline">
                  Read our reviews on {name}<ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                {rating && checkedOn && <p className="mt-1 text-sm text-slate-700">{rating} · Checked <time dateTime={checkedOn}>{checkedOn}</time></p>}
              </li>
            ))}
          </ul>
        )}
        {testimonial && (
          <div aria-label="Testimonials" className="max-w-3xl border-l-4 border-purple-600 pl-5">
            <figure aria-live="polite">
              <blockquote className="text-xl leading-relaxed">“{testimonial.quote}”</blockquote>
              <figcaption className="mt-3 text-slate-700">{testimonial.attribution} · {testimonial.context}</figcaption>
            </figure>
            {testimonials.length > 1 && (
              <div className="mt-4 flex items-center gap-3">
                <button type="button" aria-label="Previous testimonial" className="rounded-sm border border-purple-200 p-2" onClick={() => setSelected((index) => (index + testimonials.length - 1) % testimonials.length)}><ArrowLeft className="h-4 w-4" aria-hidden="true" /></button>
                <span>{selected + 1} of {testimonials.length}</span>
                <button type="button" aria-label="Next testimonial" className="rounded-sm border border-purple-200 p-2" onClick={() => setSelected((index) => (index + 1) % testimonials.length)}><ArrowRight className="h-4 w-4" aria-hidden="true" /></button>
              </div>
            )}
          </div>
        )}
        {videos.map(({ title, src, captionsSrc, transcriptUrl }) => (
          <figure key={src} className="max-w-3xl">
            <figcaption className="mb-3 text-xl font-semibold">{title}</figcaption>
            <video controls preload="none" className="aspect-video w-full bg-slate-950" aria-label={title}>
              <source src={src} />
              <track kind="captions" src={captionsSrc} srcLang="en" label="English" default />
            </video>
            <a href={transcriptUrl} className="mt-3 inline-block text-purple-800 underline">Read the transcript</a>
          </figure>
        ))}
      </div>
      <EditorialBody content={content} />
    </section>
  );
}
