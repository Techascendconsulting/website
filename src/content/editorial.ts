import { baWorkXpUrl } from './baWorkXp';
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

export const programmes = [{ label: 'BA WorkXP', to: baWorkXpUrl }];

type PageKey = 'consulting' | 'about' | 'industries' | 'professionalDevelopment' | 'baWorkXp' | 'caseStudies' | 'reviews' | 'insights';

export const editorial: Partial<Record<PageKey, EditorialContent>> = {};

export function hasEditorialContent(content?: EditorialContent) {
  return Boolean(
    content?.introduction?.trim()
    || content?.sections?.some((section) => section.paragraphs?.some((item) => item.trim()) || section.items?.some((item) => item.trim()) || section.links?.some(({ label, href }) => label.trim() && href.startsWith('https://')))
    || content?.faqs?.some(({ question, answer }) => question.trim() && answer.trim()),
  );
}
