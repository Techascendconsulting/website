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

The homepage and navigation are at the review checkpoint. The dedicated professional development, BA WorkXP, business consulting, industries, company and evidence pages still need their approved content pass. Existing URLs remain available. Some legacy pages still contain unverified claims, names, programme and cohort information, logos or results. This branch is for review and is not ready to deploy.

### Enquiry configuration

Set public HTTPS hosted form or funnel URLs in `.env.local` and restart Vite. The production build, when approved, will need the same public configuration.

- `VITE_PROFESSIONAL_ENQUIRY_URL` for professional registration of interest.
- `VITE_BUSINESS_ENQUIRY_URL` for business consulting enquiries.

The routes hand off to their configured provider, which owns validation, loading, submission confirmation and error handling. Unconfigured routes say online enquiries are unavailable and collect no information. Do not set CRM API keys or private credentials in Vite variables. Confirm GoHighLevel URLs, field mappings, privacy notices and marketing consent, provider handling of source and campaign data, and the booking flow before implementing attribution or analytics.

### Awaiting approval

- Original corporate photography and genuine BA WorkXP media.
- Official Trustpilot profile, approved testimonials and video, and published Insights content.
- Registered company details, contact information, leadership biographies and photography, social URLs, and approved legal pages.
- Verified evidence for clients, projects, professional or participant outcomes, and programme availability.
- Final production domain for canonical URLs, sitemap and organisation metadata.
