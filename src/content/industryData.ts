export const industryData = [
  {
    id: 'banking', name: 'Banking',
    headline: 'Simplify account servicing and make exceptions easier to resolve.',
  },
  {
    id: 'pharmaceuticals', name: 'Pharmaceuticals',
    headline: 'Improve the flow of quality records and operational hand-offs.',
  },
  {
    id: 'hospitality', name: 'Hospitality',
    headline: 'Connect reservations, guest requests and front-of-house operations.',
  },
  {
    id: 'insurance', name: 'Insurance',
    headline: 'Clarify claims intake, evidence checks and review ownership.',
  },
  {
    id: 'professional-services', name: 'Professional services',
    headline: 'Make client onboarding and project resourcing easier to manage.',
  },
  {
    id: 'financial-services', name: 'Financial services',
    headline: 'Make onboarding clearer for customers and reviewers.',
  },
  {
    id: 'housing', name: 'Housing and property',
    headline: 'Make every repair hand-off count.',
  },
  {
    id: 'public-services', name: 'Public services',
    headline: 'Design services around how residents actually use them.',
  },
  {
    id: 'retail-logistics', name: 'Retail and e-commerce',
    headline: 'Keep the customer promise aligned with what operations can deliver.',
  },
  {
    id: 'logistics-and-distribution', name: 'Logistics and distribution',
    headline: 'Make delivery exceptions easier to resolve.',
  },
  {
    id: 'manufacturing', name: 'Manufacturing',
    headline: 'Make the causes of downtime visible.',
  },
  {
    id: 'healthcare', name: 'Healthcare',
    headline: 'Make administrative hand-offs clearer across care teams.',
  },
  {
    id: 'energy-and-utilities', name: 'Energy and utilities',
    headline: 'Connect field updates to the customer response.',
  },
  {
    id: 'education', name: 'Education',
    headline: 'Make student administration easier to navigate.',
  },
  {
    id: 'telecommunications', name: 'Telecommunications',
    headline: 'Keep orders, provisioning and support in step.',
  },
];

export const industryLink = (id: string) => `/industries#${id}`;

export const legacyIndustryIds = [
  'financial-services', 'housing', 'public-services', 'retail-logistics',
  'logistics-and-distribution', 'manufacturing', 'healthcare',
  'energy-and-utilities', 'education', 'telecommunications',
] as const;
