# Tech Ascend website content inventory

The interior pages now contain draft copy for review. See [Interior pages review](interior-pages.md) for the specific service commitments and evidence to approve. The table below remains the content and evidence checklist. Headings and route labels are structural. The new pages contain the approved names and ownership statement. The homepage uses the latest supplied company introduction, audience sections, BA WorkXP overview and results topics. The dedicated BA WorkXP page retains the previously supplied introduction, eight outcomes and closing paragraph. Optional editorial content renders only when supplied. Illustrative workplace photography is already available and is separate from proof of work or participant experience.

Paths below are logical routes. The GitHub Pages base path is `/website/`.

## Shared requirements

| Surface | Content to supply or approve |
| --- | --- |
| Navigation and footer | Final group and link names, legal company name, registered number and address, approved social links, privacy and legal destinations. |
| Page metadata | Approved page titles and descriptions, share images and alt text, production domain for canonical links. |
| Evidence | Source, ownership, date, publication permission and proof for every public claim. Identify company engagements, leadership's previous work and BA WorkXP learning material separately. |
| Media | File or URL, caption, alt text, usage permissions and whether illustrative or factual. Real programme media requires a review for proprietary or personal information. |

## Page and section checklist

| Route | Sections and content required |
| --- | --- |
| `/` | Hero positioning and two CTAs. Professional and business overview bands. BA WorkXP introduction and ownership. Results accordion topics and explanations. Consulting catalogue intro. Company approach band. Final enquiry CTAs. The hero and final CTA retain their prior copy. |
| `/services` | Consulting introduction and audience. Six services and their positioning. Engagement overview and service boundaries. How the disciplines work together. Industry links. Business enquiry CTA. |
| `/services/business-analysis` | Complete the service template below. Specify discovery, requirements management, stakeholder decisions, traceability and acceptance criteria as applicable. |
| `/services/business-transformation` | Complete the service template. Specify operating model, governance, change readiness, stakeholder adoption and benefits ownership as applicable. |
| `/services/business-process-improvement` | Complete the service template. Specify how the team diagnoses manual effort, hand-offs and exceptions, and how a client could measure change. |
| `/services/digital-transformation` | Complete the service template. Include systems implementation and integration. Confirm scope for vendor selection, interfaces, data migration, testing and cutover. |
| `/services/ai-and-intelligent-automation` | Complete the service template. Define current advisory and implementation scope, opportunity assessment, data readiness, exception handling, governance and human oversight. |
| `/services/product-and-delivery-consulting` | Complete the service template. Define product discovery, prioritisation, delivery coordination, change readiness and handover responsibilities. |
| `/industries` | Introduction. Per-sector challenge, relevant regulation or operational constraints, example application, related service links and validated sector evidence where available. Business enquiry CTA. |
| `/professional-development` | Capability introduction and workplace competence gap. Pathways for new, previously trained and practising professionals. Approved programme catalogue entries with availability. Practical development and support. Reviews if approved. Enquiry CTA. |
| `/ba-workxp` | Product ownership and purpose. Who it supports and suitability. What participants can expect, capabilities, support and boundaries. The introduction and eight outcomes use the supplied copy. Current images are cropped previews of the public BA WorkXP demonstration, How it works and Who it’s for pages. Authenticated product imagery requires separate approval. Verified reviews. FAQs and enquiry CTA. Exclude internal sequences, methodology and project structure. |
| `/about` | Company introduction and legal identity. Purpose, vision and values. Consulting and professional development relationship. Company experience. Leadership profiles and individually attributed past experience. Evidence links. |
| `/case-studies` | Intro and approved entries. Each needs challenge, scope, Tech Ascend's role, work undertaken, outcome, measurement basis, client disclosure approval and related service. Held from navigation until content is supplied. |
| `/reviews` | Approved Trustpilot and Google profile URLs and disclosure. Participant and client feedback grouped separately with genuine attribution, source and permissions. Held from navigation until content is supplied. |
| `/insights` | Approved article title, short summary, byline and date, body or approved source link, related service and media details. Held from navigation until content is supplied. |
| `/contact` | Business enquiry title and intro, business fields and labels, valid service options, privacy notice, optional marketing consent, submission states and follow-up wording. |
| `/apply` | Professional enquiry title and intro, minimal fields and programme interest, privacy notice, optional marketing consent, submission states and follow-up wording. |
| Unknown URL | Page-not-found heading and homepage link. |
| Future privacy/legal pages and campaign funnels | Approved policies and version identifiers. Separate campaign briefs, qualification, sales media and booking destinations when commissioned. |

## Service page template

Supply one set per service. Suggested prompts are for the copy owner and are not public copy.

1. **Introduction and business context.** Name the audience, the trigger for engagement and the boundary of the offering.
2. **Challenges.** Describe two to four specific symptoms that a decision-maker would recognise.
3. **Why it matters.** Explain consequences for customers, operating costs, controls, delivery, people or investment decisions.
4. **How we support organisations.** Identify when to engage, what Tech Ascend owns and what requires the client's team or a partner.
5. **Capabilities.** List the concrete skills or workstreams that can be resourced.
6. **Approach.** Describe discovery, options, decisions and implementation support where applicable.
7. **Potential deliverables.** Name example work products and how the client would use them.
8. **Expected outcomes.** Identify intended improvements and possible measurement methods. Avoid guarantees and unverified results.
9. **Related services and industry applications.** Confirm related links and supply relevant sector-specific applications. The service pages already cross-link and link to the Industries hub.
10. **FAQs and enquiry.** Provide approved answers on fit, scope, expectations and typical inputs. Each existing enquiry link carries the service interest.

Service names and routes live in `src/content/services.ts`. Detailed service copy lives in `src/content/consulting.ts` and sector examples in `src/content/industries.ts`. Other editorial sections and programme links live in `src/content/editorial.ts`. Enter only approved text and evidence there.

## Route compatibility

- `/consulting` → `/services`
- `/careers`, `/training-pathway` and `/talent-development` → `/professional-development`
- `/work-experience` → `/ba-workxp`
- `/resources` → `/insights` and `/success-stories` → `/reviews`. These destinations currently fall back to `/about`, as do direct visits to the unpublished evidence routes.
- Legacy redirects preserve URL query parameters.

## Enquiry approval and integration checklist

`src/content/enquiries.ts` defines a provider-neutral submission contract and independent professional and business adapter slots. The initial landing path and allowlisted campaign parameters are kept in memory. A business enquiry opened from a service page carries a validated service interest. The forms are gated until an adapter and its privacy notice are configured. No live provider, tracking storage, campaign booking or user data collection is enabled.

Before activation, supply approved notices and consent wording, both pipeline and field mappings, attribution retention and handling, success/failure expectations and the backend or hosted provider boundary. Validate and rate-limit submissions server-side when using a backend. Test the provider acknowledgment before enabling the form. Keep detailed qualification, campaign video, follow-ups and appointment booking in the separate campaign/provider journey.
