# Tech Ascend corporate website launch audit

**Reviewed 4 December 2026.** Policies are approval drafts on the refinement branch. This review covers the repository build and read-only checks of the public hosts. Neither public host was changed.

## Decisions before publication

| Decision | Owner approval or evidence needed | When it blocks |
| --- | --- | --- |
| Final legal wording and effective date | Approve all three policies and record the publication date in `src/content/legal.ts`. That setting removes the draft label and includes the legal routes in the canonical sitemap. Confirm the business is using the verified Companies House entity and that admin@techascendconsulting.com is monitored. | Before launch |
| Corporate processing and service providers | Identify the mailbox and telephony providers and approved processors. Confirm the production hosting and support arrangements, processing locations and applicable transfer grounds or safeguards. Replace the provisional transfer text with those details and how to obtain the safeguards where applicable. Confirm actual access controls and lawful bases. Name a complaints owner and implement the ICO process, including acknowledging complaints within 30 days and communicating the outcome. | Before launch |
| Retention and marketing | Approve retention criteria or schedules for correspondence, enquiries, service records, security logs and any suppression list. Confirm deletion and applicable legal holds. Confirm any marketing channel, permission records and unsubscribe handling before marketing. | Core retention before launch. Marketing controls before activation. |
| Production origin and release | Choose the canonical HTTPS host and mount path. The pipeline builds GitHub Pages at `/website/` and supports `SITE_ORIGIN`. The apex currently serves a different site. Confirm cutover, redirects and ownership, then check canonical URLs, host-root robots, sitemap, headers and real hosting storage. | Before launch |
| Interim enquiries | Approve the supplied corporate email as the launch contact for each enquiry type and confirm internal routing and response ownership. Confirm the footer telephone and the separately supplied Contact Us mobile number serve their intended purposes. | Before promoting those contact channels |
| General contact form | If enabling it, confirm the relation between corporate enquiries and BA WorkXP support records, approve recipient access, Supabase region and retention, Resend and Turnstile arrangements and transfers. Review Turnstile's actual storage in that configuration and update both notices. Test delivery into the support inbox and admin queue, error and retry paths, and server-side abuse controls. | Before enabling the form. Direct email can serve as the interim route. |
| Business and professional forms | Approve provider and routing, notice version, field minimisation, campaign attribution and separate optional marketing. Test both lead journeys and failure handling. Business owner still needs to approve commercial commitments and any talent provision under the earlier service approval register. | Before taking live leads through either form or offering unapproved services |
| Assessment, recruitment and volunteer programme | Approve questions and scoring, data handling and retention before a real assessment. Approve vacancy and applicant handling before recruitment. Approve the volunteer operating model, suitability, confidentiality, data protection and participation terms before accepting projects. | Before activating these features |

[Companies House record](https://find-and-update.company-information.service.gov.uk/company/15404695) · [GOV.UK company disclosures](https://www.gov.uk/running-a-limited-company/signs-stationery-and-promotional-material) · [ICO privacy notice requirements](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/individual-rights/the-right-to-be-informed/what-privacy-information-should-we-provide/) · [ICO complaints guidance](https://ico.org.uk/for-organisations/how-to-deal-with-data-protection-complaints/what-do-we-do-when-we-receive-a-complaint/) · [CMA fair terms guidance](https://www.gov.uk/guidance/writing-a-fair-contract-for-customers) · [ICO direct marketing guidance](https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/guidance-on-direct-marketing-using-electronic-mail/)

## Data processing inventory

| Journey or system | Data and purpose | Status and recipients |
| --- | --- | --- |
| Page visits | Hosting receives technical request data such as IP, user agent and requested URL. Site assets and fonts are served with the build. | GitHub Pages deployment is configured. Final hostname, logging, access, retention and transfers require confirmation. |
| Direct contact | Email, telephone and WhatsApp transmit the sender's contact and message information through the visitor's chosen channel. | Links use admin@techascendconsulting.com, 07359 835250 and WhatsApp on Contact Us. Delivery to a monitored team was not tested. WhatsApp is external. |
| General contact | Name, email, subject and message plus request UUID and anti-abuse token. Supabase stores the submission and Resend forwards the message to support@baworkxp.com, with a reference for the BA WorkXP support workflow. | Implemented but disabled in the reviewed build. Frontend requires contact endpoint and site key. Backend also requires origin, secret and provider credentials. Turnstile verifies the token. |
| Professional and career transition | Full name, email, phone and country, employment status, BA challenge, previous training or certifications, financial readiness and decision readiness. If enabled, payload also includes context, attribution, notice version and separate optional marketing choice. | Preview holds answers in the page. Professional provider registry is empty. |
| Business and volunteer project | Name, work contacts, organisation, size, industry and enquiry categories. Talent details cover role, headcount, skills, duration, start date and work arrangement. Consulting asks about challenge, objectives, service, project status, timescale and indicative budget. Volunteer fields include support needed, duration, working arrangement and stakeholder availability. | Preview only. Business provider registry is empty. Volunteer acceptance additionally has a programme gate. |
| Skills Gap Assessment | Illustrative journey and example profile. Planned approved runner can handle free text and structured answers and return strengths, gaps, priorities and recommendations. Lead fields are proposed, including contact details, background, training, job search and goals. | No approved live questions, linked lead capture or live result submission in this build. |
| Careers | Vacancy search and filters use page memory. | Role profiles are closed. No application, CV upload or applicant tracking integration. |
| Campaign attribution | Landing path and allowlisted source, medium, campaign, content, term and ID UTM fields, capped at 150 characters per value. URL data can also appear in hosting requests. | Values held in app memory. Only an enabled enquiry provider could receive them. |
| External links and vendors | Trustpilot, WhatsApp, LinkedIn, Companies House and BA WorkXP are outbound links. | No active Trustpilot widget or Google reviews integration. GoHighLevel, Calendly, analytics, advertising and recruitment providers are not connected. |

## Cookie and browser technology inventory

| Technology | Provider | Purpose and duration | Consent assessment |
| --- | --- | --- | --- |
| HTTP cookies, local storage, session storage and IndexedDB | Corporate app | No application-created entries found. | No optional consent or preference controls in the reviewed build. |
| Form and filter state | Corporate app | Hold values and selections in the current document or app state. Reload clears them. | No persistent device storage or tracking identified. |
| URL campaign labels and deep-link history | Corporate app and browser | Read incoming URL values in memory for attribution preview and restore project-site deep links using browser history. No attribution transmission by an active enquiry provider. | Review PECR and UK GDPR before activating link-based tracking or provider transmission. |
| Ordinary asset delivery and browser caching | Hosting and browser | Cache rules depend on the final hosting response and browser. No app-configured duration. | Verify actual headers and storage on final host. |
| Turnstile | Cloudflare | Optional contact security integration gated behind configuration. No widget storage or duration observed in this version. | Obtain the provider and actual browser inventory and check the security exception before enabling. |
| Analytics, advertising, external embeds | None active | No first-party implementation for Google Analytics or Meta Pixel. No live third-party widget in the reviewed build. | Test new scripts before activation and implement prior consent where required. Provide accessible refusal and withdrawal if consent is used. |

The audit uses the ICO's April 2026 storage and access guidance, including the changes under the Data (Use and Access) Act 2025. [ICO storage and access guidance](https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/guidance-on-the-use-of-storage-and-access-technologies/)

## Technical verification and release scope

- In Chrome at 390 px, 33 indexable routes and six draft or preview routes loaded successfully with distinct page titles, three legal footer links and no horizontal overflow. The selected WCAG A/AA axe rules found no violations on those rendered pages. This is an automated check. Full manual assistive-technology validation is outstanding.
- The clean browser context observed zero cookies, zero local or session storage entries and zero third-party requests across those routes. A separate 320 px touch check also confirmed the three legal pages fit, the expected Trustpilot destination, no IndexedDB or Cache Storage entries and no POST requests during the disabled enquiry flows. These results apply to the local build.
- Legal contents links were keyboard-tested at desktop and mobile sizes. Both enquiry previews stopped without submitting, and general contact offered direct email while its fields remained disabled. Live mailbox receipt and any provider delivery remain unverified.

- Build, ESLint, TypeScript and whitespace checks passed. The production-dependency npm audit returned zero reported vulnerabilities. Vite reported a minified chunk above 500 kB. Review real production performance after the host is selected.
- Default deployment has a main-only build and deploy workflow. Read-only HTTPS checks returned 200 for GitHub Pages and for the apex. They returned different page titles. GitHub Pages supplied HSTS and the apex supplied an upgrade-insecure-requests policy. The apex robots file lists its existing site sitemaps. None of these observations verifies a production setup for the refinement build.
- With a reserved test origin, the build generated a canonical sitemap with 33 routes. It excludes the approval drafts and isolated previews. The default unconfigured build emits no canonical sitemap. Host-root robots rules must be set on the approved origin, since a project-subpath robots file cannot govern the host.
- The homepage source, hero, animations and section layouts are unchanged. Shared footer policy links appear on every page. The current contact flows are not activated by this work. No GitHub Pages or production deployment was triggered.
- Post-launch improvements include measured bundle and asset optimisation, additional search and social preview refinement, and any separately approved analytics or review enhancements. Expanding policy claims or activating third-party scripts requires updating the inventory and verifying the resulting behaviour.

## Review screenshots

| Page | Desktop | Mobile |
| --- | --- | --- |
| Privacy Policy | [Desktop](screenshots/privacy-policy-desktop.png) | [Mobile](screenshots/privacy-policy-mobile.png) |
| Cookie Policy | [Desktop](screenshots/cookie-policy-desktop.png) | [Mobile](screenshots/cookie-policy-mobile.png) |
| Terms and Conditions | [Desktop](screenshots/terms-and-conditions-desktop.png) | [Mobile](screenshots/terms-and-conditions-mobile.png) |
| Business enquiries | [Desktop](screenshots/business-enquiry-legal-desktop.png) | [Mobile](screenshots/business-enquiry-legal-mobile.png) |
| Professional enquiries | [Desktop](screenshots/professional-enquiry-legal-desktop.png) | [Mobile](screenshots/professional-enquiry-legal-mobile.png) |
| Contact Us | [Desktop](screenshots/contact-us-legal-desktop.png) | [Mobile](screenshots/contact-us-legal-mobile.png) |
