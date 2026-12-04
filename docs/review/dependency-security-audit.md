# Dependency security audit and Hostinger deployment check

**Date:** 4 December 2026. **Baseline:** `797c81e` on `codex/corporate-website-refinement`.

## Before and after

| Audit | Packages reported | Critical | High | Moderate | Low | Total findings |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Hostinger scan supplied by owner | 314 | 0 | 6 | 14 | 3 | 23 |
| Full npm audit before | 325 | 0 | 2 | 11 | 2 | 15 |
| Production-only npm audit before | 22 production entries | 0 | 0 | 0 | 0 | 0 |
| Full npm audit after | 302 | 0 | 0 | 0 | 0 | 0 |
| Production-only npm audit after | 22 production entries | 0 | 0 | 0 | 0 | 0 |

Full package counts are npm audit dependency totals. Production counts are npm's production dependency metadata, which it reports alongside full lockfile totals even when development dependencies are omitted. Severity in the table below is the aggregate severity npm assigns to each affected package. Propagated entries can describe a vulnerable child and do not imply independent advisories in every parent.

## Vulnerable packages and remediation

All 15 entries were development-only. The complete locked production dependency records, including their versions and integrity hashes, match the baseline. The application is a static browser build. Vite and lint tooling run in the build environment, where their advisories still matter.

| Package | Relationship | Before severity | Remediation |
| --- | --- | --- | --- |
| `vite` | Direct | High | 5.4.21 → 7.3.8. Reviewed migration and held the existing browser targets. |
| `brace-expansion` | Transitive | High | Updated affected 1.1.11 instance to 1.1.22. The updated TypeScript lint chain uses its own compatible 5.1.2. |
| `esbuild` | Transitive | Moderate | 0.21.5 → 0.28.2 through Vite. |
| `@vitejs/plugin-react` | Direct | Moderate | 4.3.2 → 4.7.0, retaining the plugin major and matching Vite 7. |
| `typescript-eslint` | Direct | Moderate | 8.8.1 → 8.74.0, resolving the affected minimatch dependency chain. |
| `@typescript-eslint/eslint-plugin` | Transitive | Moderate | Updated with typescript-eslint to 8.74.0. |
| `@typescript-eslint/parser` | Transitive | Moderate | Updated with typescript-eslint to 8.74.0. |
| `@typescript-eslint/type-utils` | Transitive | Moderate | Updated with typescript-eslint to 8.74.0. |
| `@typescript-eslint/typescript-estree` | Transitive | Moderate | Updated with typescript-eslint to 8.74.0. |
| `@typescript-eslint/utils` | Transitive | Moderate | Updated with typescript-eslint to 8.74.0. |
| `minimatch` | Transitive | Moderate | Removed the glob-chain copy. The TypeScript lint chain resolves 11.0.10. The separate lint-tool copy at 3.1.5 was outside the affected minimatch ranges. |
| `glob` | Transitive | Moderate | Removed from the lockfile when Sucrase moved to tinyglobby. |
| `sucrase` | Transitive | Moderate | 3.35.0 → 3.35.1, replacing the affected glob chain. |
| `eslint` | Direct | Low | 9.12.0 → 9.39.5 with matching `@eslint/js`, upgrading plugin-kit without a lint configuration migration. |
| `@eslint/plugin-kit` | Transitive | Low | Updated to 0.4.1 through ESLint. |

Selected primary advisories: [Vite](https://github.com/advisories/GHSA-698v-4r3x-3vcv), [esbuild](https://github.com/advisories/GHSA-67mh-4wv8-2f99), [brace-expansion](https://github.com/advisories/GHSA-q2hr-2g5m-vwhr), [minimatch](https://github.com/advisories/GHSA-c859-jr93-m5j4), [glob](https://github.com/advisories/GHSA-3g3m-2fjr-6pw4), [ESLint plugin-kit](https://github.com/advisories/GHSA-xffm-g5w8-qvg7).

Vite 7 is the smallest line tested that resolves both the Vite and esbuild findings. The npm suggested automated major upgrade to Vite 8 was not used. No forced fix or overrides were applied. The declared packages still have application or tooling callers. No direct package was removed. [Vite 7 migration and runtime requirements](https://v7.vite.dev/guide/migration.html)

## Hostinger discrepancy and root build

The temporary site returned HTTP 200 at the domain root. Its HTML referenced `/website/assets/` and both initial resource requests returned 404. Identical filenames were available under `/assets/`. Their JavaScript and CSS SHA-256 checksums matched the branch's previous local build exactly. This corroborates the deployed browser bundle. It does not identify the exact lockfile, installed dependency inventory or advisory data used by the scanner.

The Hostinger and npm severity distributions therefore remain unreconciled at the package level. Hostinger scans the deployed application. npm audited the refinement branch lockfile and used npm registry advisory data. Scan timing, optional or platform-specific packages and advisory counting or severity rules could explain differences. No individual Hostinger package rows or scan configuration were available to verify those hypotheses. For a conclusive comparison, rescan a deployment of this revision and compare each reported advisory ID, resolved package version and dependency path. [Hostinger dependency monitoring](https://www.hostinger.com/support/how-to-deploy-a-nodejs-website-in-hostinger/)

For this temporary root-domain deployment, choose Node.js **22.13.0 or later within 22.x**, npm, build command `npm run build`, and output directory `dist`. The full tooling tree requires Node 22.13.0 even though Vite itself accepts 22.12.0. Set **`SITE_BASE=/`** as a build environment variable. The default build still uses `/website/` for GitHub Pages. Leave the temporary host without an approved production `SITE_ORIGIN`. No Hostinger settings, deployed files or domain mappings were changed during this review.

## Regression evidence

- A clean lockfile install, production builds for the project path and domain root, both explicit TypeScript project checks and ESLint passed under Node.js **22.23.5** and npm **11.13.0**. npm reported zero findings in both the full and production-only audits.
- The browser checks cover the 33 public routes plus six draft or isolated preview routes. They compare page titles, headings and dimensions to the previous build, decode images and capture resource errors at 1440 px desktop and 390 px mobile. The Hostinger root build also passed all 39 route loads and mobile touch navigation. No video was rendered on the tested public routes. The approved testimonial-video dataset is empty, so live video playback cannot be verified from this build.
- The homepage source, design tokens, content, layout and animation definitions are byte-for-byte unchanged in Git. Full-page browser captures matched dimensions at both widths. A small number of rendered pixels differed after the toolchain change, with no material layout shift in the comparison. Browser checks also cover the desktop dropdown, animated photo pause and resume, careers filtering and closed status, and disabled business, professional and contact submissions. The configured contact handler separately passed a mocked verification, storage and mail flow, including rejection of disallowed origins and missing tokens. No enquiry POST from the browser or live message was sent.

## Remaining risks

- npm reports no outstanding known dependency findings in the audited graph. npm audit does not cover the Node.js binary, hosting platform, external services or unpublished advisories. Keep the selected Node.js 22 patch current within Hostinger's release cadence.
- ESLint 9.39.5 is reported as unsupported upstream. The current audit is clear. Plan a separate compatibility review of a supported ESLint major and its existing plugins.
- The temporary site's observed asset path issue remains live until Hostinger builds and deploys this commit using the root setting. Run the Hostinger scan again on the deployed revision to verify the host-side result.
- Live contact delivery, provider credentials and service availability remain outside the verified local preview. The existing integration safeguards and source were preserved.
