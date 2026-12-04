import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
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

export default function RouteEffects() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const title = titles.get(pathname.replace(/\/$/, '') || '/') ?? 'Page not found';
    document.title = `${title} | Tech Ascend Consulting`;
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
