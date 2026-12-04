import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { canonicalUrl, getPageMetadata } from '../content/pageMetadata';

export default function RouteEffects() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const meta = getPageMetadata(pathname);
    document.title = meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description);
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', meta.socialTitle);
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', meta.socialDescription);
    document.querySelector('meta[name="robots"]')?.setAttribute('content', meta.indexable ? 'index, follow' : 'noindex, follow');

    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    const socialUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (canonical?.href && meta.indexable) {
      const url = canonicalUrl(new URL(canonical.href).origin, import.meta.env.BASE_URL, pathname);
      canonical.href = url;
      socialUrl?.setAttribute('content', url);
    }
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
