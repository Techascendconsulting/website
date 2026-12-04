import { EditorialAction, EditorialBody, EditorialHero, EditorialLinks } from '../components/Editorial';
import { editorial, hasEditorialContent, programmes } from '../content/editorial';
import { BaWorkXpIntroduction, BaWorkXpOutcomes, BaWorkXpPublicPreviews } from '../components/BaWorkXpContent';
import discussion from '../assets/workplace/strategy-discussion.webp';
import team from '../assets/workplace/team-meeting.webp';
import workshop from '../assets/workplace/process-workshop.webp';

export function About() {
  const content = editorial.about;
  const evidenceLinks = [
    ...(hasEditorialContent(editorial.caseStudies) ? [{ label: 'Case studies', to: '/case-studies' }] : []),
    ...(hasEditorialContent(editorial.reviews) ? [{ label: 'Reviews', to: '/reviews' }] : []),
    ...(hasEditorialContent(editorial.insights) ? [{ label: 'Insights', to: '/insights' }] : []),
  ];

  return (
    <main className="pt-20">
      <EditorialHero title="About Tech Ascend Consulting" image={discussion}>
        <p className="mt-4 text-lg text-slate-200">{content?.introduction ?? 'Tech Ascend Consultancy Limited'}</p>
      </EditorialHero>
      <EditorialBody content={content} />
      <EditorialLinks heading="What we do" links={[
        { label: 'Business & Technology Consulting', to: '/services' },
        { label: 'Professional Development', to: '/professional-development' },
      ]} />
      <EditorialLinks heading="Company resources" links={evidenceLinks} />
    </main>
  );
}

export function Industries() {
  const content = editorial.industries;
  return (
    <main className="pt-20">
      <EditorialHero title="Industries" image={team} layout="feature" parent={{ label: 'Consulting services', to: '/services' }}>
        {content?.introduction && <p className="mt-4 max-w-2xl text-lg">{content.introduction}</p>}
        <EditorialAction to="/contact">Make a business enquiry</EditorialAction>
      </EditorialHero>
      <EditorialBody content={content} />
      <EditorialLinks heading="Related pages" links={[{ label: 'Business & Technology Consulting', to: '/services' }]} />
    </main>
  );
}

export function ProfessionalDevelopment() {
  const content = editorial.professionalDevelopment;
  return (
    <main className="pt-20">
      <EditorialHero title="Professional Development" image={workshop}>
        {content?.introduction && <p className="mt-4 text-lg text-slate-200">{content.introduction}</p>}
        <EditorialAction to="/apply">Register your interest</EditorialAction>
      </EditorialHero>
      <EditorialBody content={content} />
      <EditorialLinks heading="Workplace experience platforms" links={programmes} />
    </main>
  );
}

export function BaWorkXp() {
  const content = editorial.baWorkXp;
  return (
    <main className="pt-20">
      <EditorialHero title="BA WorkXP" layout="editorial" parent={{ label: 'Professional Development', to: '/professional-development' }}>
        <BaWorkXpIntroduction />
        <EditorialAction to="/apply">Register your interest</EditorialAction>
      </EditorialHero>
      <div className="mx-auto max-w-7xl px-6 py-12">
        <BaWorkXpOutcomes id="ba-workxp-capabilities" />
      </div>
      <BaWorkXpPublicPreviews />
      <EditorialBody content={content} />
      <EditorialLinks heading="Related pages" links={[{ label: 'Professional Development', to: '/professional-development' }]} />
    </main>
  );
}
