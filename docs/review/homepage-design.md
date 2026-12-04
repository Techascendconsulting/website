# Homepage editorial design

## Reference review

- FDM and QA give people and organisations separate paths into their offers. Tech Ascend keeps the two audience choices visible in the hero and expands them through a photography-led section for each audience. [FDM Group](https://www.fdmgroup.com/) · [QA](https://www.qa.com/)
- Accenture, Capgemini and AND Digital separate capabilities from other content so visitors can quickly move into the relevant subject. The Tech Ascend homepage uses a short service index with a scope line and a direct link for each capability. [Accenture](https://www.accenture.com/en) · [Capgemini UK](https://www.capgemini.com/gb-en/) · [AND Digital](https://www.and.digital/)
- Sparta Global gives talent, sectors and evidence distinct destinations. The BJSS address now leads to CGI UK, whose service navigation similarly distinguishes services from themes. Tech Ascend keeps the consulting index, product showcase and evidence blocks separate. [Sparta Global](https://www.spartaglobal.com/) · [BJSS address](https://www.bjss.com/) · [CGI UK](https://www.cgi.com/uk/en-gb)

## Where the approved copy appears

| Section | Immediate message | Commercial value | Supporting detail |
| --- | --- | --- | --- |
| Hero | Talent, technology and business growth | Two audience actions and the approved company proposition | Remaining introduction sits in Our approach. |
| How We Can Help | One prominent image-led section per audience | Approved lead, first paragraph and direct link | Remaining paragraphs expand beneath each pathway. The final business paragraph leads the outcomes section. |
| Business outcomes | The outcomes the offer is designed to support | Six scannable benefit labels | Supporting detail appears in the audience pathways and results. |
| BA WorkXP | Flagship workplace experience platform | Approved platform introduction, public demo preview, a side-by-side view of observation and independent practice and two actions | Both approved homepage sections remain, with longer passages on demand. The dedicated BA WorkXP page retains its previously supplied copy. |
| Ways We Drive Results | All four topic labels visible | One selected topic pairs imagery with its full approved explanation | Vertical tabs support arrow keys, Home and End. |
| Consulting expertise | Six named services | Short scope lines and direct links | Dedicated service pages hold future approved service detail. |
| Our approach | Why access to talent and expertise matters | Company principle from the approved introduction | Remaining rationale expands in place. |
| Reviews and testimonials | Independent evidence when supplied | Official review links, attributed testimonials and captioned videos | No section renders without evidence. Supply content in `src/content/reviews.ts` after verification and publication approval. |
| Final conversion | Two audience actions | Direct business enquiry and professional development links | The existing enquiry journeys and provider gates are used. |

## Reusable components

`HomepageEditorial` supplies the photographic hero, section heading, text blocks, disclosures and action styles. The audience panel uses alternating layouts. `EditorialTabs` pairs numbered topic navigation with structured panels. The tab component supports both orientations. The homepage also has dedicated outcome, product, service navigation, evidence and conversion components. The earlier related-content and enquiry components remain available. The product showcase uses a reusable comparison block to distinguish observation from independent practice.

## Consultancy-first refinement

The previous homepage established the two audiences but the consulting index began about 3,900 CSS pixels down at 1440 px and 5,700 down at 390 px. The 30-second scan now goes from the photographic hero to three direct capability links and immediately to six service cards. The lead image card promotes AI and Intelligent Automation. Every card is a direct link with a visible description and a keyboard focus indicator.

The business outcomes section groups the six existing benefits in three pairs. The two audience pathways now lead with paragraphs that explain what Tech Ascend actually provides. Their previous opening paragraphs and other approved explanations remain in the disclosures. The company approach leads with the approved explanation of how workforce capability meets business demand. BA WorkXP includes a comparison of shadowing and independent work, plus links and genuine previews of its public pages. The previews do not depict authenticated learner screens. The results tabs and both final conversion routes remain in place.

This pass revisited FDM’s separation of careers and client offers, AND Digital’s prominent capability discovery, and Capgemini and Accenture’s direct service and discipline links. The homepage uses those navigation principles with Tech Ascend’s existing assets and wording. [FDM Group](https://www.fdmgroup.com/) · [AND Digital](https://www.and.digital/) · [Capgemini UK](https://www.capgemini.com/gb-en/) · [Accenture](https://www.accenture.com/en)
