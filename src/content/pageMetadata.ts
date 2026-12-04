import { consultingDetails } from './consulting';
import { editorial, hasEditorialContent } from './editorial';
import { serviceNames, servicePath } from './serviceNames';

import { industryData, industryLink } from './industryData';
import { volunteerProgrammeName, volunteerProgrammePath } from './volunteerProgramme';

const titles = new Map([
  ['/', 'Professional Development and Business Consulting'],
  ['/services', 'Business & Technology Consulting'],
  ['/industries', 'Industries'],
  ...industryData.map(({ id, name }): [string, string] => [industryLink(id), name]),
  ['/about', 'Our Company'],
  ['/careers', 'Careers'],
  [volunteerProgrammePath, volunteerProgrammeName],
  ['/professional-development', 'Professional Development'],
  ['/ba-workxp', 'BA WorkXP'],
  ['/apply', 'Register your interest'],
  ['/contact', 'Business enquiries'],
  ['/case-studies', 'Case studies'],
  ['/reviews', 'Reviews'],
  ['/insights', 'Insights'],
  ...Object.entries(serviceNames).map(([slug, name]): [string, string] => [servicePath(slug), name]),
]);

const descriptions = new Map([
  [volunteerProgrammePath, 'Explore how a suitable business project could provide workplace experience for aspiring business analysts through BA WorkXP.'],
  ['/', 'Build practical business analysis skills with BA WorkXP or get consulting support for business and technology change.'],
  ['/services', 'Explore six consulting capabilities spanning business analysis, transformation, process improvement, digital, AI and delivery.'],
  ['/industries', 'Explore ten illustrative applications of business and technology consulting across industries.'],
  ...industryData.map(({ id, headline }): [string, string] => [industryLink(id), headline]),
  ['/careers', 'Contact Tech Ascend Consulting about working with our team.'],
  ['/about', 'Learn why Tech Ascend Consulting brings together professional development, talent and business and technology consulting.'],
  ['/professional-development', 'Build practical workplace capability through Tech Ascend Consulting’s professional development offering and BA WorkXP.'],
  ['/ba-workxp', 'Explore BA WorkXP, Tech Ascend’s workplace experience platform for developing practical business analysis capability.'],
  ['/apply', 'Explore the professional enquiry route for BA WorkXP and professional development.'],
  ['/contact', 'Explore the business enquiry route for consulting, delivery and technology-enabled change.'],
  ['/case-studies', 'Read approved examples of Tech Ascend Consulting engagements.'],
  ['/reviews', 'Explore verified feedback about Tech Ascend Consulting.'],
  ['/insights', 'Read approved perspectives on business consulting and professional development.'],
  ...Object.keys(serviceNames).map((slug): [string, string] => [servicePath(slug), consultingDetails[slug].introduction]),
]);

const optional = new Map([
  ['/case-studies', editorial.caseStudies],
  ['/reviews', editorial.reviews],
  ['/insights', editorial.insights],
]);

export function getPageMetadata(pathname: string) {
  const route = pathname.replace(/\/$/, '') || '/';
  const name = titles.get(route);
  const indexable = Boolean(name && (!optional.has(route) || hasEditorialContent(optional.get(route))));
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

export function canonicalUrl(origin: string, base: string, route: string) {
  const path = route.replace(/^\//, '').replace(/\/$/, '');
  return new URL(path ? `${base}${path}/` : base, origin).href;
}
