# Tech Ascend creative exploration

Baseline: `1635698` on `codex/corporate-website-refinement`. The work is isolated on `codex/website-creative-exploration`. No production deployment was triggered.

## Concepts

Each link opens a working variant of the homepage with the navigation, original animated media, consulting capability selector and public BA WorkXP preview frame.

| Direction | Local preview | Render | Design decision |
| --- | --- | --- | --- |
| Signal | [Preview](http://127.0.0.1:4391/website/?concept=signal) | [Full page](concepts/signal.png) | Selected. Deep violet, oversized display type and an arched moving photo crop keep consulting central and lime actions conspicuous. |
| Fieldwork | [Preview](http://127.0.0.1:4391/website/?concept=fieldwork) | [Full page](concepts/fieldwork.png) | Warm neutral, photo first, editorial typography and lavender capability panel. More editorial than technology-led. |
| Systems | [Preview](http://127.0.0.1:4391/website/?concept=systems) | [Full page](concepts/systems.png) | Deep green and mint with a full-stage motion background. Useful as an accent direction for applied technology pages. |

[Before and after desktop](concepts/before-after-desktop.jpg) · [Before and after mobile](concepts/before-after-mobile.jpg)

## Visual reference review

Reviewed in Chrome using rendered homepage, scrolled and secondary-page captures where available. Navigation hover was also exercised where a matching public menu was available.

| Reference | Observed pattern and how it informed the work |
| --- | --- |
| [Framer](https://www.framer.com/) and [Framer Academy](https://www.framer.com/academy/lessons/scroll-animations) | The homepage uses staged product imagery against a quiet dark field. The scroll lesson ties effects to sections. In Tech Ascend, animation runs at section entry and product state changes, while reading order and scroll remain native. |
| [Stripe](https://stripe.com/) | Layers a strong visual field behind an asymmetric headline, with a dense but structured capability menu. We gave the moving media its own frame and placed service summaries in a dedicated menu. |
| [Linear](https://linear.app/) | Uses restrained dark framing and a focused product view. This informed the BA WorkXP preview frame and the separation between explanatory material and controls. |
| [Intercom](https://www.intercom.com/), [Notion](https://www.notion.com/), [monday.com](https://www.monday.com/) | Product frames carry the proof of how a tool is presented. Tech Ascend uses authentic captures of public BA WorkXP pages and offers visitor-controlled switching. |
| [HubSpot](https://www.hubspot.com/), [Webflow](https://webflow.com/), [Asana](https://www.asana.com/) | Clear actions, short headers, contrasting editorial bands and layered product imagery informed the flow from proposition to capability exploration and conversion. |
| [AND Digital](https://www.and.digital/), [FDM](https://www.fdmgroup.com/), [Thoughtworks](https://www.thoughtworks.com/) | Human imagery, strong brand contrast and separate routes to consulting informed the original imagery, audience pathways and early capability index. |
| [Accenture](https://www.accenture.com/) | The scrolled homepage showed an image-led editorial grid with technology treatments. We used contrasting treatments in service-specific diagrams. The initial render and secondary route were incomplete in the capture. |
| [Globant](https://www.globant.com/), [Manychat](https://manychat.com/) | Attempted visual review. Globant’s content remained incomplete in the captured views. Manychat returned HTTP 403 in the review browser. Neither was used as a visual reference for claims about rendered behaviour. |

## System and motion

- Brand anchors are the existing lime-yellow `#CBEA00`, deep purple `#28153F` and purple focus `#7C3AED`. Ink `#130F20` and warm paper `#FAF8F2` support long reading sections. Lavender `#EEE8F7` is used for secondary panels. Deep green `#103B34`, teal `#08746B` and mint `#D7F4E5` distinguish selected technology treatments. Keep lime for emphasis and action, not general body copy.
- Space Grotesk Variable provides editorial headings and Manrope Variable provides body/UI. Both are self-hosted under the SIL Open Font Licence. Existing approved logo treatment and commercial copy are retained.
- Four original generated photographs cover consulting leadership, an operations workshop, focused analysis and a development team at a Scrum board. The hero video is an editorial reel created from those photographs using virtual camera moves and crossfades. It has no audio, starts when in view, pauses offscreen, and has a visible pause control. Under reduced motion it remains a poster and does not load the reel.
- Entrances stagger headline, text and actions. Sections enter once through an intersection observer; industry stories shift laterally. Capability images and preview frames crossfade; supporting details use native expansion with animated sizing where supported. Dropdowns animate on opening and retain click, focus and Escape behaviour.
- The three-step diagrams offer click/keyboard-controlled examples. The Product and Delivery Consulting page includes an original Scrum-team photograph and a board that advances one sample story from To do through Done and can reset. These visuals are illustrative, not depictions of actual engagements.
- BA WorkXP switches between public overview, How it works and Who it’s for captures. There is no authenticated learner UI or proprietary demonstration in the build.

## Page improvements

| Page | Creative treatment |
| --- | --- |
| Home | Moving arched portrait, asymmetrical hero, capability selector, alternating new audience photography, BA WorkXP browser frame and staggered opening. |
| Consulting overview | Original workshop photography, display typography and a stronger route into the service directory. |
| Business Analysis | Independent analyst photograph and a selectable relationship between needs, requirements and acceptance. |
| Business Transformation | Photographic masthead and a vertical Today → Transition → Target state visual. |
| Business Process Improvement | Workflow visual contrasting fragmented and simplified routes with a measurement step. |
| Digital Transformation | Mint masthead and a service, connected systems and operational readiness visual. |
| AI and Intelligent Automation | Deep green workflow highlighting intake, automation and a named human review step. |
| Product and Delivery Consulting | Original Scrum-team photo and an interactive sprint board illustration. |
| Professional Development | Original concentrated-work photography and editorial typography with the existing professional conversion action. |
| BA WorkXP | Purple product masthead and a switchable browser frame for genuine public previews, preserving the approved programme copy. |
| About | New workshop photography integrated with the existing company introduction and audience offers. |
| Industries | New photo mix, alternating compositions and lateral entrances. Practical examples and enquiry context remain. |
| Business Enquiries | Mint split-screen with new operations photography, with service and industry context preserved. |
| Professional Enquiries | Lavender split-screen with the original generated analyst portrait, with BA WorkXP context preserved. |

## Review and release

[Screenshots of every page](screenshots/) · [Desktop walkthrough](recordings/desktop.mp4) · [Mobile walkthrough](recordings/mobile.mp4)

Local browser testing uses the built site, including the motion poster for reduced-motion users, service interactions, menu keyboard states, working internal links and the gated enquiry journeys. Check the final host separately for video delivery, indexing and share previews. Verified reviews, approved authenticated product imagery and enquiry provider configuration are still outstanding. The approved baseline remains available on the previous refinement branch.

### Full-page screenshots

| Page and local preview | Desktop | Mobile |
| --- | --- | --- |
| [Homepage](http://127.0.0.1:4391/website/) | [Desktop](screenshots/home-desktop.png) | [Mobile](screenshots/home-mobile.png) |
| [Consulting overview](http://127.0.0.1:4391/website/services/) | [Desktop](screenshots/consulting-desktop.png) | [Mobile](screenshots/consulting-mobile.png) |
| [Business Analysis](http://127.0.0.1:4391/website/services/business-analysis/) | [Desktop](screenshots/business-analysis-desktop.png) | [Mobile](screenshots/business-analysis-mobile.png) |
| [Business Transformation](http://127.0.0.1:4391/website/services/business-transformation/) | [Desktop](screenshots/business-transformation-desktop.png) | [Mobile](screenshots/business-transformation-mobile.png) |
| [Business Process Improvement](http://127.0.0.1:4391/website/services/business-process-improvement/) | [Desktop](screenshots/business-process-improvement-desktop.png) | [Mobile](screenshots/business-process-improvement-mobile.png) |
| [Digital Transformation](http://127.0.0.1:4391/website/services/digital-transformation/) | [Desktop](screenshots/digital-transformation-desktop.png) | [Mobile](screenshots/digital-transformation-mobile.png) |
| [AI and Intelligent Automation](http://127.0.0.1:4391/website/services/ai-and-intelligent-automation/) | [Desktop](screenshots/ai-and-intelligent-automation-desktop.png) | [Mobile](screenshots/ai-and-intelligent-automation-mobile.png) |
| [Product and Delivery Consulting](http://127.0.0.1:4391/website/services/product-and-delivery-consulting/) | [Desktop](screenshots/product-and-delivery-consulting-desktop.png) | [Mobile](screenshots/product-and-delivery-consulting-mobile.png) |
| [Professional Development](http://127.0.0.1:4391/website/professional-development/) | [Desktop](screenshots/professional-development-desktop.png) | [Mobile](screenshots/professional-development-mobile.png) |
| [BA WorkXP](http://127.0.0.1:4391/website/ba-workxp/) | [Desktop](screenshots/ba-workxp-desktop.png) | [Mobile](screenshots/ba-workxp-mobile.png) |
| [About](http://127.0.0.1:4391/website/about/) | [Desktop](screenshots/about-desktop.png) | [Mobile](screenshots/about-mobile.png) |
| [Industries](http://127.0.0.1:4391/website/industries/) | [Desktop](screenshots/industries-desktop.png) | [Mobile](screenshots/industries-mobile.png) |
| [Business Enquiries](http://127.0.0.1:4391/website/contact/) | [Desktop](screenshots/business-enquiry-desktop.png) | [Mobile](screenshots/business-enquiry-mobile.png) |
| [Professional Enquiries](http://127.0.0.1:4391/website/apply/) | [Desktop](screenshots/professional-enquiry-desktop.png) | [Mobile](screenshots/professional-enquiry-mobile.png) |

### Verification results

Build, ESLint and TypeScript passed. Chrome checked all 14 public pages and the not-found page at 320, 390, 768 and 1440 px. The checks covered image loads and horizontal overflow, the menu and Escape behaviour, the hero pause control, the reduced-motion poster, service workflow controls, board advancement and reset, public product previews, and enquiry routing. An independent mobile scan found zero axe-core WCAG A/AA violations on the 14 public pages and confirmed unique static page titles. That automated scan does not replace manual assistive-technology testing on the release host.

The measured homepage transfer was about 985 kB with motion enabled in the local browser. The short hero reel accounts for about 730 kB of that and does not load in reduced-motion mode. The test saw no third-party requests or browser storage. The approved homepage and service text, enquiry configuration, metadata source, and deployment workflow match the baseline.
