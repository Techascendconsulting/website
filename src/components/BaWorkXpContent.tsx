import { ArrowUpRight } from 'lucide-react';
import howItWorksImage from '../assets/ba-workxp/how-it-works.webp';
import audienceImage from '../assets/ba-workxp/who-its-for.webp';

const outcomes = [
  'Approach business analysis interviews with confidence, drawing on practical project experience rather than theoretical knowledge.',
  'Lead stakeholder meetings, ask relevant questions and confidently navigate challenging conversations.',
  'Independently investigate business problems, uncover business needs and evaluate potential solutions.',
  'Understand what to do at different stages of a project, why it matters and how to approach it without relying on predefined tasks.',
  'Produce and confidently explain business analysis deliverables, demonstrating the reasoning behind your decisions.',
  'Collaborate effectively with project managers, developers, product owners and other stakeholders.',
  'Navigate complex project situations, conflicting requirements and changing business priorities.',
  'Transition into a business analyst role with greater confidence in your ability to perform from day one.',
];

export function BaWorkXpIntroduction() {
  return (
    <div className="mt-4 max-w-3xl space-y-4 text-lg leading-relaxed">
      <p>BA WorkXP is Tech Ascend’s flagship workplace experience platform, designed to transform business analysis knowledge into practical workplace competence.</p>
      <p>Participants shadow an experienced business analyst throughout a realistic organisational project while independently carrying out their own business analysis activities, developing the competence and confidence required to perform effectively in the workplace.</p>
    </div>
  );
}

export function BaWorkXpOutcomes({ id, headingLevel = 'h2' }: { id: string; headingLevel?: 'h2' | 'h3' }) {
  const Heading = headingLevel;
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="max-w-4xl text-slate-700">
      <Heading id={`${id}-heading`} className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">What you'll be able to do</Heading>
      <ul className="mt-5 list-disc space-y-3 pl-6 leading-relaxed marker:text-purple-700">
        {outcomes.map((outcome) => <li key={outcome}>{outcome}</li>)}
      </ul>
      <p className="mt-6 border-l-4 border-purple-600 pl-4 font-medium leading-relaxed text-slate-950">Our goal is not simply to help you complete a project. It is to develop your ability to secure a business analyst role and perform competently once you get there.</p>
    </section>
  );
}

const publicPages = [
  { heading: 'How it works', url: 'https://www.baworkxp.com/how-it-works', image: howItWorksImage, height: 435 },
  { heading: 'Who it’s for', url: 'https://www.baworkxp.com/who-its-for', image: audienceImage, height: 420 },
];

export function BaWorkXpPublicPreviews() {
  return (
    <section className="bg-slate-50">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <h2 className="text-2xl font-bold sm:text-3xl">Explore BA WorkXP</h2>
        <ul className="mt-6 grid gap-6 md:grid-cols-2">
          {publicPages.map(({ heading, url, image, height }) => (
            <li key={url}>
              <a href={url} className="group block overflow-hidden rounded-xl border border-slate-200 bg-white">
                <img src={image} alt="" width={1280} height={height} loading="lazy" className="h-auto w-full" />
                <span className="flex items-center justify-between gap-3 border-t border-slate-200 px-5 py-4 font-semibold text-purple-800 group-hover:underline">
                  {heading}<ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
