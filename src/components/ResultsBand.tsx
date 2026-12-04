import analysisImage from '../assets/workplace/focused-analysis.webp';
import workshopImage from '../assets/workplace/process-workshop.webp';
import consultingImage from '../assets/workplace/consulting-meeting.webp';
import teamImage from '../assets/workplace/team-meeting.webp';
import { results } from '../content/homepage';
import EditorialTabs from './EditorialTabs';
import { Paragraphs, SectionHeading } from './HomepageEditorial';

const images = [analysisImage, consultingImage, workshopImage, teamImage];

const topics = results.map(({ title, paragraphs }, index) => ({
  label: title,
  content: (
    <div className="bg-white ring-1 ring-neutral-blue">
      <img src={images[index]} alt="" width={1200} height={675} loading="lazy" className="aspect-[2/1] w-full object-cover" />
      <div className="p-5 text-slate-700 sm:p-8">
        <h3 className="mb-4 text-xl font-bold leading-tight text-[#111C33] sm:text-2xl">{title}</h3>
        <Paragraphs items={paragraphs} />
      </div>
    </div>
  ),
}));

export default function ResultsBand() {
  return (
    <section aria-labelledby="results-heading" className="mx-auto max-w-7xl px-6 py-16 sm:py-24">
      <SectionHeading id="results-heading">Ways We Drive Results</SectionHeading>
      <div className="mt-8 sm:mt-10">
        <EditorialTabs items={topics} labelledBy="results-heading" />
      </div>
    </section>
  );
}
