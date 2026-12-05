import { consultingDetails } from './consulting';
import { editorial, hasEditorialContent } from './editorial';
import { serviceNames, servicePath } from './serviceNames';

import { publishedRoles, rolePath } from './careers';
import { volunteerProgrammeName, volunteerProgrammePath } from './volunteerProgramme';

import { careerTransitionPath } from './careerTransition';
import { skillsAssessmentPath } from './skillsAssessment';

import { legalEffectiveDate, legalPages } from './legal';
import { reviewsPath, reviewsPreviewPath } from './reviews';

const assessmentPreviews = [skillsAssessmentPath + '/preview', skillsAssessmentPath + '/results-preview'];
const unlistedPreviews = [...assessmentPreviews, reviewsPreviewPath, ...(!legalEffectiveDate ? legalPages.map(([, path]) => path) : [])];
const titles = new Map([
  ...legalPages.map(([title, path]): [string, string] => [path, title]),
  ['/', 'Professional Development and Business Consulting'],
  ['/services', 'Business & Technology Consulting'],
  ['/industries', 'Industries'],
  ['/about', 'Our Company'],
  ['/careers', 'Careers'],
  [skillsAssessmentPath, 'Skills Gap Assessment'],
  [careerTransitionPath, 'Career Transition'],
  [assessmentPreviews[0], 'Skills Gap Assessment Journey Preview'],
  [assessmentPreviews[1], 'Skills Gap Assessment Results Preview'],
  ...publishedRoles.map(({ slug, title }): [string, string] => [rolePath(slug), title]),
  [volunteerProgrammePath, volunteerProgrammeName],
  ['/professional-development', 'Professional Development'],
  ['/ba-workxp', 'BA WorkXP'],
  ['/apply', 'Register your interest'],
  ['/contact', 'Business enquiries'],
  ['/contact-us', 'Contact Us'],
  ['/case-studies', 'Case studies'],
  [reviewsPath, 'Reviews and Student Experiences'],
  [reviewsPreviewPath, 'Homepage Reviews Preview'],
  ['/insights', 'Insights'],
  ...Object.entries(serviceNames).map(([slug, name]): [string, string] => [servicePath(slug), name]),
]);

const descriptions = new Map([
  ...legalPages.map(([, path, description]): [string, string] => [path, description]),
  [careerTransitionPath, 'Explore how your transferable skills and practical business analysis training can help you prepare for a career change.'],
  [skillsAssessmentPath, 'Explore the practical capabilities that can help you prepare for your first business analyst role.'],
  [assessmentPreviews[0], 'Preview the planned business analysis assessment journey.'],
  [assessmentPreviews[1], 'Preview the planned development profile and recommendations layout.'],
  [volunteerProgrammePath, 'Explore how a suitable business project could provide workplace experience for aspiring business analysts through BA WorkXP.'],
  ['/', 'Build practical business analysis skills with BA WorkXP or get consulting support for business and technology change.'],
  ['/services', 'Explore six consulting capabilities spanning business analysis, transformation, process improvement, digital, AI and delivery.'],
  ['/industries', 'Explore sectors where Tech Ascend can discuss business consulting, talent and technology-enabled change.'],
  ['/careers', 'Explore future career opportunities at Tech Ascend Consulting. Applications are currently closed.'],
  ...publishedRoles.map(({ slug, summary }): [string, string] => [rolePath(slug), summary]),
  ['/about', 'Learn why Tech Ascend Consulting brings together professional development, talent and business and technology consulting.'],
  ['/professional-development', 'Build practical workplace capability through Tech Ascend Consulting’s professional development offering and BA WorkXP.'],
  ['/ba-workxp', 'Explore BA WorkXP, Tech Ascend’s workplace experience platform for developing practical business analysis capability.'],
  ['/apply', 'Explore the professional enquiry route for BA WorkXP and professional development.'],
  ['/contact-us', 'Contact Tech Ascend Consulting for general enquiries and BA WorkXP support.'],
  ['/contact', 'Explore the business enquiry route for consulting, delivery and technology-enabled change.'],
  ['/case-studies', 'Read approved examples of Tech Ascend Consulting engagements.'],
  [reviewsPath, 'Explore public learner feedback about Tech Ascend and BA WorkXP and read the original accounts on Trustpilot.'],
  [reviewsPreviewPath, 'An isolated review of a proposed student experiences section.'],
  ['/insights', 'Read approved perspectives on business consulting and professional development.'],
  ...Object.keys(serviceNames).map((slug): [string, string] => [servicePath(slug), consultingDetails[slug].introduction]),
]);

const optional = new Map([
  ['/case-studies', editorial.caseStudies],
  ['/insights', editorial.insights],
]);

export function getPageMetadata(pathname: string) {
  const route = pathname.replace(/\/$/, '') || '/';
  const name = titles.get(route);
  const indexable = Boolean(name && !unlistedPreviews.includes(route) && (!optional.has(route) || hasEditorialContent(optional.get(route))));
  const title = `${name ?? 'Page not found'} | Tech Ascend Consulting`;
  const description = descriptions.get(route) ?? 'Find the right Tech Ascend Consulting page.';
  return {
    title,
    description,
    socialTitle: route === '/' ? 'Tech Ascend Consulting' : title,
    socialDescription: route === '/'
      ? 'Professional development through BA WorkXP and consulting support for business and technology change.'
      : description,
    indexable,
  };
}

export const publicRoutes = [...titles.keys()].filter((path) => getPageMetadata(path).indexable);

export const staticRoutes = [...publicRoutes, ...unlistedPreviews.filter((path) => path !== reviewsPreviewPath)];

export function canonicalUrl(origin: string, base: string, route: string) {
  const path = route.replace(/^\//, '').replace(/\/$/, '');
  return new URL(path ? `${base}${path}/` : base, origin).href;
}
