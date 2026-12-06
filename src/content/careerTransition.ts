import { baWorkXpUrl } from './baWorkXp';
export const careerTransitionPath = '/career-transition';
export const careerTransitionEnquiry = '/apply?interest=ba-workxp&context=career-transition';

export const backgrounds = [
  ['Healthcare', 'Coordinating across care teams', 'Compare what patients, clinicians and administrators need from a referral, then identify where missing information delays an appointment.'],
  ['Banking and finance', 'Assessing evidence and controls', 'Trace why applications come back incomplete and separate checks required for risk or compliance from information collected for convenience.'],
  ['Customer service', 'Spotting recurring customer problems', 'Group repeat calls by reason, investigate why people have to contact the service twice and discuss ways to prevent avoidable follow-up.'],
  ['Administration', 'Handling hand-offs and records', 'Map how requests move between inboxes, find where information is entered twice and agree which team owns the record.'],
  ['Education', 'Adapting communication to different audiences', 'Compare how learners, teaching staff and administrators experience enrolment and turn their different needs into requirements for a clearer service.'],
  ['Retail', 'Connecting customer needs and operations', 'Investigate why an online order is promised before stock is confirmed, and explain the impact to service and fulfilment teams.'],
  ['Operations', 'Understanding how work flows', 'Use work samples to distinguish time spent handling a request from time spent waiting for approval.'],
  ['Project management', 'Clarifying decisions and dependencies', 'Turn a disputed change request into testable outcomes and explain its impact on scope and delivery dependencies.'],
  ['Human resources', 'Balancing employee needs and policy', 'Map onboarding with new starters and managers, then distinguish policy requirements from local workarounds.'],
  ['Other professional backgrounds', 'Using evidence from your own work', 'Choose an example where you investigated an issue, listened to people affected and helped agree a change. Identify which decisions you influenced and what evidence you used.'],
] as const;

export const supportStages = [
  ['Understand your starting point', 'Identify your existing experience, transferable skills, professional strengths and career objectives.', '#transferable-skills', 'Explore transferable skills'],
  ['Identify your skills gaps', 'Understand the difference between your current capabilities and what employers expect from a business analyst.', '/skills-gap-assessment', 'Explore the Skills Gap Assessment'],
  ['Develop your professional capabilities', 'Receive practical business analysis training and expert guidance through BA WorkXP.', '/professional-development', 'Explore Professional Development'],
  ['Experience the workplace before getting the job', 'Gain structured exposure to realistic organisational projects, stakeholder interactions, business challenges and business analysis responsibilities.', baWorkXpUrl, 'Explore the BA WorkXP experience'],
  ['Apply your skills', 'Explore potential opportunities to contribute to genuine organisational projects through our Business Analysis Volunteer Programme, subject to eligibility, availability and approved participation arrangements.', '/business-analysis-volunteer-programme', 'Explore the Volunteer Programme'],
  ['Prepare for your next career', 'Develop the practical understanding and confidence to pursue business analyst opportunities, communicate your capabilities during interviews and prepare for workplace responsibilities.', careerTransitionEnquiry, 'Register your interest in training'],
] as const;

export const pathways = [
  ['I am considering a career change', 'Start with evidence from your previous work. Identify a problem you helped investigate, who you worked with and what improved. Then explore which business analysis capabilities you want to develop.', '#transferable-skills', 'Explore your transferable skills'],
  ['I have already completed BA training', 'Identify where you need practice applying the techniques you learned. Use those priorities to decide whether structured workplace experience would help.', '/skills-gap-assessment', 'Identify your skills gaps'],
  ['I am applying for BA jobs but struggling to secure one', 'Look for gaps between the work employers describe and the examples you can explain. Reflect on whether you can show what you investigated, why you made a decision and how you worked with others.', '/skills-gap-assessment', 'Explore the Skills Gap Assessment'],
  ['I am concerned about performing the BA role', 'Explore how practical training, structured workplace experience and expert guidance can help you make decisions and carry out analysis with greater independence.', baWorkXpUrl, 'Discover BA WorkXP'],
] as const;
