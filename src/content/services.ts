import analysis from '../assets/workplace/focused-analysis.webp';
import transformation from '../assets/workplace/strategy-discussion.webp';
import process from '../assets/workplace/process-workshop.webp';
import technology from '../assets/workplace/team-meeting.webp';
import delivery from '../assets/workplace/consulting-meeting.webp';

export type EditorialSection = {
  heading: string;
  paragraphs?: string[];
  items?: string[];
  links?: { label: string; href: string }[];
};

export type EditorialContent = {
  introduction?: string;
  sections?: EditorialSection[];
  faqs?: { question: string; answer: string }[];
};

export const serviceTopics = {
  context: 'Business context',
  challenges: 'Challenges organisations face',
  impact: 'Why these challenges matter',
  support: 'How we can support organisations',
  capabilities: 'Our capabilities',
  approach: 'Our approach',
  deliverables: 'Potential deliverables',
  outcomes: 'Expected business outcomes',
  industries: 'Industry applications',
} as const;

type ServiceContent = Omit<EditorialContent, 'sections'> & {
  topics?: Partial<Record<keyof typeof serviceTopics, Omit<EditorialSection, 'heading'>>>;
};

type ServiceLayout = 'editorial' | 'feature' | 'split';

type ServiceDefinition = {
  slug: string;
  name: string;
  image: string;
  layout: ServiceLayout;
  related: string[];
  content?: ServiceContent;
};

export const services: ServiceDefinition[] = [
  { slug: 'business-analysis', name: 'Business Analysis', image: analysis, layout: 'split', related: ['business-process-improvement', 'product-and-delivery-consulting'] },
  { slug: 'business-transformation', name: 'Business Transformation', image: transformation, layout: 'feature', related: ['digital-transformation', 'product-and-delivery-consulting'] },
  { slug: 'business-process-improvement', name: 'Business Process Improvement', image: process, layout: 'editorial', related: ['business-analysis', 'ai-and-intelligent-automation'] },
  { slug: 'digital-transformation', name: 'Digital Transformation', image: technology, layout: 'split', related: ['business-transformation', 'ai-and-intelligent-automation'] },
  { slug: 'ai-and-intelligent-automation', name: 'AI and Intelligent Automation', image: analysis, layout: 'feature', related: ['business-process-improvement', 'digital-transformation'] },
  { slug: 'product-and-delivery-consulting', name: 'Product and Delivery Consulting', image: delivery, layout: 'editorial', related: ['business-analysis', 'business-transformation'] },
];

export const servicePath = (slug: string) => `/services/${slug}`;
