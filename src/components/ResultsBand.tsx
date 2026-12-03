import analysisImage from '../assets/workplace/focused-analysis.webp';
import workshopImage from '../assets/workplace/process-workshop.webp';
import consultingImage from '../assets/workplace/consulting-meeting.webp';
import React from 'react';

type ResultItem = {
  id: number;
  title: string;
  description: string;
  image: string;
};

const ITEMS: ResultItem[] = [
  {
    id: 1,
    title: 'Developing workplace capability',
    description:
      "Build the professional habits that help you work with stakeholders, make decisions and communicate clearly.",
    image: analysisImage,
  },
  {
    id: 2,
    title: 'Applying knowledge to practical challenges',
    description:
      "Use realistic workplace situations to connect what you know with what you would do when a problem is unclear or priorities change.",
    image: workshopImage,
  },
  {
    id: 3,
    title: 'Supporting business and technology change',
    description:
      "Clarify the business problem, agree what success looks like and help teams turn decisions into practical changes.",
    image: consultingImage,
  },
];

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
                    <div id={panelId} role="region" aria-labelledby={btnId} hidden={!isOpen}>
                      <p className="pb-4 ml-8 text-slate-600 max-w-prose">{item.description}</p>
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