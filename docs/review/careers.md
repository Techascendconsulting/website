# Careers portal review

The portal lists 13 future role profiles. Curated descriptions explain consulting work without inventing vacancies, employment terms, dates or client assignments. All applications are closed, and the site emits no JobPosting structured data for these profiles.

## Recruitment data

The published role records live in [src/content/careers.ts](../../src/content/careers.ts). The directory, detail pages and static metadata use the same published records. Future records can have a location, employment type and application destination. Publication and application status are separate. An unpublished role is excluded from both the directory and generated public routes. Applications remain disabled site-wide. Before opening recruitment, configure an approved application or ATS destination and review the role and privacy information. Updating these source records currently requires the normal website build and publication. There is no live editing interface.

The Career Transition link points to the audience section on Professional Development. Skills Gap Assessment points to the existing checklist. These offer development resources independently of recruitment.

## Design references

The search, discipline filters and results count were informed by the browsing patterns on [FDM Group](https://careers.fdmgroup.com/vacancies/vacancy-search-results.aspx), [Accenture](https://www.accenture.com/gb-en/careers/jobsearch), [Capgemini](https://careers.capgemini.com/), [HubSpot](https://www.hubspot.com/careers/jobs?gh_jid=7219072) and [AND Digital](https://www.and.digital/careers). The imagery is generated for illustration.

## Preview and screenshots

| Page | Local preview | Desktop | Mobile |
| --- | --- | --- | --- |
| Careers directory | [Preview](http://127.0.0.1:4394/website/careers/) | [Desktop](screenshots/careers-desktop.png) | [Mobile](screenshots/careers-mobile.png) |
| Business Analyst | [Preview](http://127.0.0.1:4394/website/careers/business-analyst/) | [Desktop](screenshots/career-business-analyst-desktop.png) | [Mobile](screenshots/career-business-analyst-mobile.png) |
| Senior Business Analyst | [Preview](http://127.0.0.1:4394/website/careers/senior-business-analyst/) | [Desktop](screenshots/career-senior-business-analyst-desktop.png) | [Mobile](screenshots/career-senior-business-analyst-mobile.png) |
| Business Process Analyst | [Preview](http://127.0.0.1:4394/website/careers/business-process-analyst/) | [Desktop](screenshots/career-business-process-analyst-desktop.png) | [Mobile](screenshots/career-business-process-analyst-mobile.png) |
| AI Business Analyst | [Preview](http://127.0.0.1:4394/website/careers/ai-business-analyst/) | [Desktop](screenshots/career-ai-business-analyst-desktop.png) | [Mobile](screenshots/career-ai-business-analyst-mobile.png) |
| Scrum Master | [Preview](http://127.0.0.1:4394/website/careers/scrum-master/) | [Desktop](screenshots/career-scrum-master-desktop.png) | [Mobile](screenshots/career-scrum-master-mobile.png) |
| Senior Scrum Master | [Preview](http://127.0.0.1:4394/website/careers/senior-scrum-master/) | [Desktop](screenshots/career-senior-scrum-master-desktop.png) | [Mobile](screenshots/career-senior-scrum-master-mobile.png) |
| Agile Transformation Lead | [Preview](http://127.0.0.1:4394/website/careers/agile-transformation-lead/) | [Desktop](screenshots/career-agile-transformation-lead-desktop.png) | [Mobile](screenshots/career-agile-transformation-lead-mobile.png) |
| Product Owner | [Preview](http://127.0.0.1:4394/website/careers/product-owner/) | [Desktop](screenshots/career-product-owner-desktop.png) | [Mobile](screenshots/career-product-owner-mobile.png) |
| Delivery Manager | [Preview](http://127.0.0.1:4394/website/careers/delivery-manager/) | [Desktop](screenshots/career-delivery-manager-desktop.png) | [Mobile](screenshots/career-delivery-manager-mobile.png) |
| Business Transformation Consultant | [Preview](http://127.0.0.1:4394/website/careers/business-transformation-consultant/) | [Desktop](screenshots/career-business-transformation-consultant-desktop.png) | [Mobile](screenshots/career-business-transformation-consultant-mobile.png) |
| Digital Transformation Consultant | [Preview](http://127.0.0.1:4394/website/careers/digital-transformation-consultant/) | [Desktop](screenshots/career-digital-transformation-consultant-desktop.png) | [Mobile](screenshots/career-digital-transformation-consultant-mobile.png) |
| Change Management Consultant | [Preview](http://127.0.0.1:4394/website/careers/change-management-consultant/) | [Desktop](screenshots/career-change-management-consultant-desktop.png) | [Mobile](screenshots/career-change-management-consultant-mobile.png) |
| AI and Automation Consultant | [Preview](http://127.0.0.1:4394/website/careers/ai-and-automation-consultant/) | [Desktop](screenshots/career-ai-and-automation-consultant-desktop.png) | [Mobile](screenshots/career-ai-and-automation-consultant-mobile.png) |
| Professional Development | [Preview](http://127.0.0.1:4394/website/professional-development/?concept=studio#career-transition) | [Desktop](screenshots/professional-development-studio-desktop.png) | [Mobile](screenshots/professional-development-studio-mobile.png) |
| Skills Gap Assessment | [Preview](http://127.0.0.1:4394/website/business-analysis-volunteer-programme/#assess-your-skills) | [Desktop](screenshots/volunteer-programme-desktop.png) | [Mobile](screenshots/volunteer-programme-mobile.png) |

[Desktop recording](recordings/careers-portal-desktop.mp4) · [Mobile recording](recordings/careers-portal-mobile.mp4)
