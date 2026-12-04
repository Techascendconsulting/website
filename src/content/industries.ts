import servicesImage from '../assets/workplace/consulting-meeting.webp';
import publicImage from '../assets/workplace/team-meeting.webp';
import housingImage from '../assets/workplace/strategy-discussion.webp';
import retailImage from '../assets/workplace/process-workshop.webp';

export const industries = [
  {
    id: 'financial-services', name: 'Financial services', image: servicesImage,
    issue: 'Onboarding and servicing can involve repeated document requests, manual checks and decisions spread across several systems. The result can be longer turnaround times and inconsistent hand-offs.',
    application: 'Map the customer journey and the checks it depends on. Clarify which decisions require human review, which information must be captured once and what evidence operations need for exceptions.',
    measure: 'First-time completion, time to decision and exception handling effort.',
    services: ['business-analysis', 'ai-and-intelligent-automation'],
  },
  {
    id: 'housing', name: 'Housing and property', image: housingImage,
    issue: 'Repair enquiries move between residents, contact centres, contractors and housing officers. Missing information or unclear ownership can lead to repeat appointments and more inbound calls.',
    application: 'Review a sample of repairs from request to completion. Agree information needed for triage, define exception handling and use repeat visits to test where process changes would help.',
    measure: 'Repeat visits, incomplete requests and time to resolution.',
    services: ['business-process-improvement', 'business-transformation'],
  },
  {
    id: 'public-services', name: 'Public services', image: publicImage,
    issue: 'Residents may use digital, telephone and in-person routes for the same service. If the records and queues behind them are separate, staff spend time reconciling cases and residents repeat their requests.',
    application: 'Map the assisted and digital routes together, including accessibility needs and complex cases. Use that evidence to prioritise changes to case ownership, status updates and shared information.',
    measure: 'Repeat contact, time to first response and differences between channels.',
    services: ['digital-transformation', 'product-and-delivery-consulting'],
  },
  {
    id: 'retail-logistics', name: 'Retail and logistics', image: retailImage,
    issue: 'When order, stock and carrier data disagree, teams spend time investigating exceptions and customers see delivery promises that operations cannot always meet.',
    application: 'Define which system owns each event, identify common failure points and prioritise the integrations or workflow changes that matter most to the customer promise.',
    measure: 'Exception volumes, handling time and accuracy of order status.',
    services: ['digital-transformation', 'business-process-improvement'],
  },
];

export const industryLink = (id: string) => `/industries#${id}`;
