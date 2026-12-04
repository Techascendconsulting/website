import { volunteerProgrammeSlug } from './volunteerProgramme';

export const businessCategories = [
  ['talent', 'Access specialist talent', 'Looking for business analysts, Scrum Masters, Product Owners or transformation specialists to support your team or project? Tell us about the skills and expertise your organisation needs.'],
  ['consulting', 'Discuss a consulting project', 'Have a business challenge, an operational inefficiency or a transformation initiative? Explore how our consulting capabilities can support your business objectives.'],
  ['delivery', 'Project delivery support', "Need additional expertise to support an existing project, address resource gaps or improve delivery performance? Let's discuss your requirements."],
  ['transformation', 'Business and digital transformation'],
  ['automation', 'AI and intelligent automation'],
  ['workforce', 'Workforce training and development', 'Looking to address skills gaps within your organisation and strengthen the capabilities of your existing employees? Explore how our talent development services could support your team.'],
  [volunteerProgrammeSlug, 'Business Analysis Volunteer Programme', 'Have a suitable business project that could benefit from additional business analysis support while providing practical workplace experience to developing talent?'],
  ['partnerships', 'Business partnerships'],
  ['other', 'Other business enquiries'],
] as const;

export type BusinessCategory = typeof businessCategories[number][0];
export const projectCategories = new Set<BusinessCategory>(['consulting', 'delivery', 'transformation', 'automation']);
export const serviceCategory: Partial<Record<string, BusinessCategory>> = {
  'business-transformation': 'transformation',
  'digital-transformation': 'transformation',
  'ai-and-intelligent-automation': 'automation',
  'product-and-delivery-consulting': 'delivery',
};

export type BusinessQuestion = {
  name: string;
  label: string;
  type?: 'email' | 'tel' | 'number' | 'date' | 'textarea';
  options?: readonly string[];
  optional?: boolean;
  autoComplete?: string;
};

const arrangements = ['Remote', 'Hybrid', 'Onsite', 'To be agreed'];

export const talentQuestions: BusinessQuestion[] = [
  { name: 'roles', label: 'Professional roles required' },
  { name: 'headcount', label: 'Number of professionals required', type: 'number' },
  { name: 'skills', label: 'Skills and experience requirements', type: 'textarea' },
  { name: 'engagement', label: 'Expected engagement duration' },
  { name: 'start', label: 'Preferred start date', type: 'date', optional: true },
  { name: 'working', label: 'Working arrangements', options: arrangements },
];

export const projectQuestions: BusinessQuestion[] = [
  { name: 'challenge', label: 'Business challenge', type: 'textarea' },
  { name: 'objectives', label: 'Project objectives', type: 'textarea' },
  { name: 'services', label: 'Consulting services required' },
  { name: 'projectStatus', label: 'Current project status', options: ['Exploring options', 'Planning', 'In delivery', 'Other'] },
  { name: 'timescales', label: 'Expected timescales' },
  { name: 'budget', label: 'Indicative budget', optional: true },
];

export const contactQuestions: BusinessQuestion[] = [
  { name: 'organisation', label: 'Company name', autoComplete: 'organization' },
  { name: 'industry', label: 'Industry' },
  { name: 'companySize', label: 'Company size', options: ['1–9', '10–49', '50–249', '250 or more'] },
  { name: 'name', label: 'Full name', autoComplete: 'name' },
  { name: 'email', label: 'Work email', type: 'email', autoComplete: 'email' },
  { name: 'phone', label: 'Contact phone number', type: 'tel', autoComplete: 'tel', optional: true },
];
