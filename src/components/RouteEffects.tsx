import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { consultingDetails } from '../content/consulting';
import { servicePath, services } from '../content/services';

const titles = new Map([
  ['/', 'Professional Development and Business Consulting'],
  ['/services', 'Business & Technology Consulting'],
  ['/industries', 'Industries'],
  ['/about', 'Our Company'],
  ['/professional-development', 'Professional Development'],
  ['/ba-workxp', 'BA WorkXP'],
  ['/apply', 'Register your interest'],
  ['/contact', 'Business enquiries'],
  ['/case-studies', 'Case studies'],
  ['/reviews', 'Reviews'],
  ['/insights', 'Insights'],
  ...services.map(({ slug, name }): [string, string] => [servicePath(slug), name]),
]);

const descriptions = new Map([
  ['/', 'Build practical business analysis skills with BA WorkXP or get consulting support for business and technology change.'],
  ['/services', 'Explore six consulting capabilities spanning business analysis, transformation, process improvement, digital, AI and delivery.'],
  ['/industries', 'Explore illustrative applications of business and technology consulting in financial services, housing, public services, retail and logistics.'],
  ['/about', 'Learn why Tech Ascend Consulting brings together professional development, talent and business and technology consulting.'],
  ['/professional-development', 'Build practical workplace capability through Tech Ascend Consulting’s professional development offering and BA WorkXP.'],
  ['/ba-workxp', 'Explore BA WorkXP, Tech Ascend’s workplace experience platform for developing practical business analysis capability.'],
  ['/apply', 'Explore the professional enquiry route for BA WorkXP and professional development.'],
  ['/contact', 'Explore the business enquiry route for consulting, delivery and technology-enabled change.'],
  ['/case-studies', 'Read approved examples of Tech Ascend Consulting engagements.'],
  ['/reviews', 'Explore verified feedback about Tech Ascend Consulting.'],
  ['/insights', 'Read approved perspectives on business consulting and professional development.'],
  ...services.map(({ slug }): [string, string] => [servicePath(slug), consultingDetails[slug].introduction]),
]);

export default function RouteEffects() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const route = pathname.replace(/\/$/, '') || '/';
    const title = titles.get(route) ?? 'Page not found';
    document.title = `${title} | Tech Ascend Consulting`;
    const description = descriptions.get(route) ?? 'Find the right Tech Ascend Consulting page.';
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', route === '/' ? 'Tech Ascend Consulting' : document.title);
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', route === '/'
      ? 'Professional development through BA WorkXP and consulting support for business and technology change.'
      : description);
  }, [pathname]);

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }

    try {
      document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView();
    } catch {
      // An invalid URL fragment has no page target.
    }
  }, [pathname, hash]);

  return null;
}
