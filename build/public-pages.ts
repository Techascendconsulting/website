import { execFileSync } from 'node:child_process';
import type { Plugin } from 'vite';
import { legacyRoutes } from '../src/content/legacyRoutes';
import { legacyIndustryIds } from '../src/content/industryData';
import { canonicalUrl, getPageMetadata, publicRoutes, staticRoutes } from '../src/content/pageMetadata';

function escapeMarkup(value: string) {
  return value.replace(/[&<>"']/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[character] ?? character);
}

function publicOrigin(value: string | undefined) {
  if (!value) return undefined;

  const url = new URL(value);
  if (url.protocol !== 'https:' || url.username || url.password || url.pathname !== '/' || url.search || url.hash) {
    throw new Error('SITE_ORIGIN must be an HTTPS origin without a path, query or fragment.');
  }

  return url.origin;
}

function buildRevision() {
  try {
    const git = (...args: string[]) => execFileSync('git', args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
    return { commit: git('rev-parse', 'HEAD'), clean: git('status', '--porcelain').length === 0 };
  } catch {
    return undefined;
  }
}

export function publicPages({ base, origin: configuredOrigin }: { base: string; origin?: string }): Plugin {
  const origin = publicOrigin(configuredOrigin);

  return {
    name: 'tech-ascend-public-pages',
    apply: 'build',
    generateBundle: {
      order: 'post',
      handler(_options, bundle) {
        const index = bundle['index.html'];
        if (index?.type !== 'asset' || typeof index.source !== 'string') {
          throw new Error('Expected Vite to generate index.html before route HTML.');
        }

        const template = index.source;
        const imageAsset = Object.values(bundle).find((asset) =>
          asset.type === 'asset' && /\/team-meeting-small-[^/]+\.webp$/.test(asset.fileName),
        );

        for (const route of staticRoutes) {
          const page = getPageMetadata(route);
          const url = origin && page.indexable ? escapeMarkup(canonicalUrl(origin, base, route)) : undefined;
          const image = origin && imageAsset ? escapeMarkup(new URL(base + imageAsset.fileName, origin).href) : undefined;
          const extra = [
            url && `<link rel="canonical" href="${url}" />`,
            url && `<meta property="og:url" content="${url}" />`,
            image && `<meta property="og:image" content="${image}" />`,
            image && '<meta property="og:image:alt" content="Professionals collaborating around a meeting table" />',
            `<meta name="twitter:card" content="${image ? 'summary_large_image' : 'summary'}" />`,
          ].filter(Boolean).join('\n    ');
          const html = template
            .replace(/<meta name="robots" content="[^"]*"/, () => `<meta name="robots" content="${page.indexable ? 'index, follow' : 'noindex, follow'}"`)
            .replace(/<title>[^<]*<\/title>/, () => `<title>${escapeMarkup(page.title)}</title>`)
            .replace(/<meta name="description" content="[^"]*"/, () => `<meta name="description" content="${escapeMarkup(page.description)}"`)
            .replace(/<meta property="og:title" content="[^"]*"/, () => `<meta property="og:title" content="${escapeMarkup(page.socialTitle)}"`)
            .replace(/<meta property="og:description" content="[^"]*"/, () => `<meta property="og:description" content="${escapeMarkup(page.socialDescription)}"`)
            .replace('</head>', () => `    ${extra}\n  </head>`);

          if (route === '/') index.source = html;
          else this.emitFile({ type: 'asset', fileName: `${route.slice(1)}/index.html`, source: html });
        }

        const preservedRoutes = legacyRoutes.filter(([, to]) => publicRoutes.includes(to));
        for (const [from, to] of preservedRoutes) {
          const target = escapeMarkup(`${base}${to.slice(1)}/`);
          this.emitFile({
            type: 'asset',
            fileName: `${from.slice(1)}/index.html`,
            source: `<!doctype html><html lang="en-GB"><meta charset="utf-8"><title>Page moved | Tech Ascend Consulting</title><meta name="robots" content="noindex,follow"><link rel="canonical" href="${escapeMarkup(origin ? canonicalUrl(origin, base, to) : target)}"><script>location.replace(${JSON.stringify(target)} + location.search + location.hash)</script><noscript><meta http-equiv="refresh" content="0; url=${target}"></noscript><a href="${target}">Continue to Tech Ascend Consulting</a></html>`,
          });
        }

        const revision = buildRevision();
        if (revision) {
          this.emitFile({ type: 'asset', fileName: 'build-info.json', source: JSON.stringify(revision) + '\n' });
        }

        for (const id of legacyIndustryIds) {
          const target = escapeMarkup(`${base}industries/#${id}`);
          const canonical = escapeMarkup(origin ? canonicalUrl(origin, base, '/industries') : `${base}industries/`);
          this.emitFile({
            type: 'asset',
            fileName: `industries/${id}/index.html`,
            source: `<!doctype html><html lang="en"><meta charset="utf-8"><title>Industries</title><meta name="robots" content="noindex,follow"><link rel="canonical" href="${canonical}"><meta http-equiv="refresh" content="0; url=${target}"><a href="${target}">Continue to Industries</a></html>`,
          });
        }

        if (origin) {
          const entries = publicRoutes.map((route) => `  <url><loc>${escapeMarkup(canonicalUrl(origin, base, route))}</loc></url>`).join('\n');
          this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n` });
          if (base === '/') {
            this.emitFile({ type: 'asset', fileName: 'robots.txt', source: `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n` });
          }
        }
      },
    },
  };
}
