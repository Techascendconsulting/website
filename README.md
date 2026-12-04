# Tech Ascend Consultancy Website

## Local Development
- Install: `npm ci`
- Develop: `npm run dev`
- Build: `npm run build`
- Preview: `npm run preview`

## Deployment (GitHub Pages)
This repo is configured to deploy to GitHub Pages via GitHub Actions.

- Base path is set to `/website/` in `vite.config.ts`
- Router `basename` uses `import.meta.env.BASE_URL`
- Workflow file: `.github/workflows/deploy.yml`

To deploy:
1. Ensure your default branch is `main`.
2. Push to `main` to trigger deployment.
3. In GitHub, go to Settings → Pages and set “Build and deployment” to “GitHub Actions”.

The site will be available at: `https://<your-org-or-user>.github.io/website/`

## Corporate website refinement

Run `npm ci` and `npm run dev`. Vite serves the app under `/website/` to match the repository's GitHub Pages base. Run `npm run build` followed by `npm run preview` to inspect the production bundle. The Pages fallback preserves the path, query and fragment on direct visits to client-side routes.

See the [content inventory](docs/review/content-inventory.md) for the approved route structure, legacy redirects, outstanding copy and evidence, and enquiry activation requirements.

The business and professional enquiry adapters in `src/content/enquiries.ts` are deliberately unconfigured. No information is collected on either enquiry route. The site remains on the development branch for review.

See the [commercial and launch-readiness review](docs/review/launch-readiness.md) for business approvals and launch conditions.

Set the GitHub Actions repository variable `SITE_ORIGIN` to the approved HTTPS origin (no path). For local output checks, set it on the build command. Once set, the build writes absolute canonical and social URLs and a sitemap for the configured `/website/` mount. Hosting at the domain root requires a separate base-path decision. The workflow rejects non-main deployment runs.
