import analysisImage from '../assets/workplace/focused-analysis.webp';
import workshopImage from '../assets/workplace/process-workshop.webp';
import consultingImage from '../assets/workplace/consulting-meeting.webp';
import teamImage from '../assets/workplace/team-meeting.webp';
import React from 'react';
import { results } from '../content/homepage';

const images = [analysisImage, consultingImage, workshopImage, teamImage];
const ITEMS = results.map((result, index) => ({
  ...result,
  id: index + 1,
  image: images[index],
}));

const ResultsBand: React.FC = () => {
  const [activeId, setActiveId] = React.useState<number | null>(1);

  const activeItem = ITEMS.find((i) => i.id === activeId) || null;

  const handleToggle = (id: number) => {
    setActiveId((prev) => (prev === id ? null : id));
  };

  return (
    <section aria-labelledby="results-heading" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <h2 id="results-heading" className="text-4xl md:text-5xl font-semibold tracking-tight text-slate-900">
          Ways We Drive Results
        </h2>

        <div className="mt-10 grid gap-8 lg:grid-cols-2 lg:gap-12 items-start">
          {/* Left: Dynamic image tied to selection */}
          <figure className="order-1 lg:order-none relative w-full overflow-hidden rounded-2xl shadow-xl border border-slate-200 min-h-[260px]">
            {activeItem ? (
              <img
                src={activeItem.image}
                alt=""
                className="h-full w-full object-cover"
                loading="lazy"
                width={1200}
                height={675}
              />
            ) : (
              <div className="h-full w-full bg-slate-100 grid place-items-center text-slate-700 text-sm">
                Select a topic to preview
              </div>
            )}
          </figure>

          {/* Right: Numbered expandable items */}
          <div className="order-2 lg:order-none">
            {/* Top accent line above list */}
            <div className="relative">
              <div aria-hidden className="absolute -top-4 left-0 h-0.5 w-16 rounded" style={{ backgroundColor: '#CBEA00' }} />
            </div>

            <div className="divide-y divide-slate-200" role="list">
              {ITEMS.map((item, idx) => {
                const isOpen = activeId === item.id;
                const panelId = `result-panel-${item.id}`;
                const btnId = `result-trigger-${item.id}`;
                return (
                  <article key={item.id} role="listitem" className="py-2">
                    <h3>
                      <button
                        id={btnId}
                        type="button"
                        aria-controls={panelId}
                        aria-expanded={isOpen}
                        onClick={() => handleToggle(item.id)}
                        className="group w-full text-left rounded-xl -mx-2 px-2 py-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#CBEA00] transition-transform hover:-translate-y-0.5"
                      >
                        <span className="grid grid-cols-[auto,1fr] gap-4 items-start">
                          <span aria-hidden="true" className="pt-1 font-mono tabular-nums text-slate-500">{String(idx + 1).padStart(2, '0')}</span>
                          <span className="text-xl md:text-2xl font-semibold text-slate-900 group-hover:underline underline-offset-4">
                            {item.title}
                          </span>
                        </span>
                      </button>
                    </h3>
                    <div id={panelId} role="region" aria-labelledby={btnId} hidden={!isOpen} className="ml-8 max-w-prose space-y-4 pb-4 leading-relaxed text-slate-700">
                      {item.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ResultsBand;